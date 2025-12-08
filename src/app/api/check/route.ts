import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export const runtime = 'edge';

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const mobile = searchParams.get('mobile');
    const email = searchParams.get('email');

    // --- SECURITY CHECK START ---
    const { verifyTurnstileToken, isAllowedDomain } = await import('@/lib/security');

    if (!isAllowedDomain(request)) {
        return NextResponse.json({ error: "Access Denied: Domain not allowed" }, { status: 403 });
    }

    const token = request.headers.get('cf-turnstile-response');
    if (!token) {
        return NextResponse.json({ error: "Access Denied: Missing CAPTCHA token" }, { status: 403 });
    }

    // Get IP for Turnstile (optional but good practice)
    const ip = request.headers.get('cf-connecting-ip') || request.headers.get('x-forwarded-for');
    const isValidToken = await verifyTurnstileToken(token, ip || undefined);

    if (!isValidToken) {
        return NextResponse.json({ error: "Access Denied: Invalid CAPTCHA" }, { status: 403 });
    }
    // --- SECURITY CHECK END ---

    const baseUrl = process.env.API_BASE_URL;

    if (!baseUrl) {
        console.error("API_BASE_URL is not defined");
        return NextResponse.json({ error: "Configuration Error" }, { status: 500 });
    }

    const url = new URL(baseUrl);

    if (mobile) {
        url.searchParams.append('mobile', mobile);
    }
    if (email) {
        url.searchParams.append('email', email);
    }

    try {
        // --- PRIVACY CHECK START ---
        // Check if value is hidden in our internal DB
        try {
            const { getDb } = await import('@/lib/db'); // Dynamic import to avoid errors if env is missing during build (though we fixed that logic, this is safer for edge maybe)
            // Or just top level import if verified. Top level is fine.
            // Let's use getDb from top level.

            const pool = getDb();
            // Just assume table exists or ignore error if it doesn't (first run might fail if hide API never called, but that's fine, it means no hidden data)
            // Actually, if table doesn't exist, query throws. We should handle that gracefully.

            const queryValue = mobile || email;
            if (queryValue) {
                const result = await pool.query(`SELECT 1 FROM hidden_targets WHERE value = $1`, [queryValue]);
                if (result.rowCount && result.rowCount > 0) {
                    return NextResponse.json({
                        status: false,
                        message: "No data found." // Simulate no result
                    });
                }
            }
        } catch (dbError) {
            // If DB error (e.g. connection fail, table missing), just log and PROCEED. 
            // We don't want to break the app if the blocklist DB is down.
            console.warn("Privacy Check Skipped due to DB error:", dbError);
        }
        // --- PRIVACY CHECK END ---

        const response = await fetch(url.toString(), {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'User-Agent': 'Mozilla/5.0 (compatible; LeakDataChecker/1.0)',
            },
        });

        if (!response.ok) {
            return NextResponse.json({ error: `External API error: ${response.status}` }, { status: response.status });
        }

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error("Proxy Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
