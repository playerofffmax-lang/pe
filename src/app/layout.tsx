import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import 'leaflet/dist/leaflet.css';

const inter = Inter({ subsets: ['latin'] });

export const viewport: Viewport = {
    themeColor: '#ffffff',
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
};

export const metadata: Metadata = {
    metadataBase: new URL('https://leakdata.org'), // Fallback base URL
    title: 'Track Mobile Number Location | LeakData.org',
    description: 'Find current location of any Indian mobile number. Check if your personal data, phone number, or email has been compromised in a data leak. Free, fast, and secure.',
    keywords: ['Track Mobile Number', 'Mobile Number Tracker', 'Leak Data Checker', 'Call Bomber', 'Check data breach', 'Phone number location', 'Email leak checker'],

    icons: {
        icon: [
            { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
            { url: '/favicon.svg', type: 'image/svg+xml' },
            { url: '/favicon.ico' },
        ],
        shortcut: '/favicon.ico',
        apple: [
            { url: '/apple-touch-icon.png', sizes: '180x180' },
        ],
    },
    manifest: '/site.webmanifest',

    openGraph: {
        title: 'LeakData.org - Free Mobile Number Tracker & Breach Checker',
        description: 'Track any Indian mobile number location and check for data leaks instantly. Protect your privacy with LeakData.org.',
        url: 'https://leakdata.org',
        siteName: 'LeakData.org',
        images: [
            {
                url: '/yt-size-img.jpg',
                width: 1280,
                height: 720,
                alt: 'LeakData.org Mobile Tracker',
            },
        ],
        locale: 'en_US',
        type: 'website',
    },

    twitter: {
        card: 'summary_large_image',
        title: 'LeakData.org - Mobile Tracker & Breach Checker',
        description: 'Track Indian mobile number locations and check for data breaches. Simple, fast, and free.',
        images: ['/yt-size-img.jpg'],
    },

    appleWebApp: {
        title: 'LeakData',
        statusBarStyle: 'default',
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <head>
                {/* Preconnect to Map Tile Servers for Performance */}
                <link rel="preconnect" href="https://a.tile.openstreetmap.org" />
                <link rel="preconnect" href="https://b.tile.openstreetmap.org" />
                <link rel="preconnect" href="https://c.tile.openstreetmap.org" />

                {/* Manual favicon links as requested, though metadata handles most */}
                <link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
                <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
                <link rel="shortcut icon" href="/favicon.ico" />
                <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
                <meta name="apple-mobile-web-app-title" content="LeakData" />
                <link rel="manifest" href="/site.webmanifest" />
            </head>
            <body className={inter.className}>
                {children}

                {/* Google Analytics */}
                <Script
                    src="https://www.googletagmanager.com/gtag/js?id=G-071CLQ0DJV"
                    strategy="afterInteractive"
                />
                <Script id="google-analytics" strategy="afterInteractive">
                    {`
                        window.dataLayer = window.dataLayer || [];
                        function gtag(){dataLayer.push(arguments);}
                        gtag('js', new Date());

                        gtag('config', 'G-071CLQ0DJV');
                    `}
                </Script>
            </body>
        </html>
    );
}
