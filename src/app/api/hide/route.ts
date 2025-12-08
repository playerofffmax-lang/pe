import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export const runtime = 'edge';

export async function POST(request: NextRequest) {
    try {
        const { value, type } = await request.json();

        if (!value || !type) {
            return NextResponse.json({ error: "Missing value or type" }, { status: 400 });
        }

        const pool = getDb();

        // Ensure table exists
        await pool.query(`
            CREATE TABLE IF NOT EXISTS hidden_targets (
                id SERIAL PRIMARY KEY,
                value VARCHAR(255) UNIQUE NOT NULL,
                type VARCHAR(50),
                created_at TIMESTAMP DEFAULT NOW()
            );
        `);

        // Insert
        await pool.query(
            `INSERT INTO hidden_targets (value, type) VALUES ($1, $2) ON CONFLICT (value) DO NOTHING`,
            [value, type]
        );

        // Close pool? In serverless usually we rely on it closing or being reused. 
        // With 'edge', we might need to be careful. 
        // But @neondatabase/serverless handles WebSocket connections.

        // Wait, for edge runtime, we should usually avoid creating table on every request, but for this specific "low traffic" feature it's robust.

        return NextResponse.json({ success: true, message: "Data received. It will be hidden from search results." });

    } catch (error) {
        console.error("Hide Data Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
