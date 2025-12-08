// SEO configuration and metadata for all pages
export interface SEOData {
    title: string;
    description: string;
    keywords?: string;
    ogTitle?: string;
    ogDescription?: string;
    ogImage?: string;
    canonical?: string;
}

// Base URL for the site
const BASE_URL = 'https://proxyearth.org';

// SEO data for each route
export const seoData: Record<string, SEOData> = {
    home: {
        title: 'India Number Tracker | Free Mobile Location Finder',
        description: 'Track mobile numbers in India. Find live location, operator details & owner info instantly. Free number tracker.',
        keywords: 'number tracker, india number tracker, mobile number tracker, number details tracker, number information finder, live location tracker app, phone number tracker india, mobile location finder, track phone number india, find mobile location india, free number tracker, indian mobile tracker, proxy earth',
        ogTitle: 'India Number Tracker | Free Mobile Location Finder',
        ogDescription: 'Track mobile numbers in India. Find live location, operator details & owner info instantly. Free number tracker.',
        ogImage: `${BASE_URL}/web-app-manifest-512x512.png`,
        canonical: BASE_URL,
    },
    disclaimer: {
        title: 'Disclaimer - Proxy Earth | Mobile Number Tracker',
        description: 'Read the disclaimer and terms of use for Proxy Earth mobile number tracking service. Understand the limitations and proper usage of our free India number tracker.',
        keywords: 'disclaimer, terms of use, proxy earth disclaimer, number tracker terms, mobile tracker disclaimer',
        ogTitle: 'Disclaimer - Proxy Earth',
        ogDescription: 'Important disclaimer and terms of use for Proxy Earth mobile number tracking service.',
        ogImage: `${BASE_URL}/web-app-manifest-512x512.png`,
        canonical: `${BASE_URL}/disclaimer`,
    },
    privacy: {
        title: 'Privacy Policy - Proxy Earth | Mobile Number Tracker',
        description: 'Our commitment to your privacy. Learn how Proxy Earth handles and protects your data when using our mobile number tracking service.',
        keywords: 'privacy policy, data protection, proxy earth privacy, user privacy, data security',
        ogTitle: 'Privacy Policy - Proxy Earth',
        ogDescription: 'Learn how Proxy Earth protects your privacy and handles your data securely.',
        ogImage: `${BASE_URL}/web-app-manifest-512x512.png`,
        canonical: `${BASE_URL}/privacy-policy`,
    },
    terms: {
        title: 'Terms of Service - Proxy Earth | Mobile Number Tracker',
        description: 'Terms and conditions for using Proxy Earth mobile number tracking service. Review our service agreement and user responsibilities.',
        keywords: 'terms of service, user agreement, proxy earth terms, service conditions, usage terms',
        ogTitle: 'Terms of Service - Proxy Earth',
        ogDescription: 'Terms and conditions governing the use of Proxy Earth mobile number tracker.',
        ogImage: `${BASE_URL}/web-app-manifest-512x512.png`,
        canonical: `${BASE_URL}/terms-of-service`,
    },
    dataRemoval: {
        title: 'Data Removal Request - Proxy Earth | Remove Your Information',
        description: 'Request removal of your mobile number information from Proxy Earth database. Submit a data removal request to protect your privacy.',
        keywords: 'data removal, remove information, delete data, privacy request, remove mobile number, gdpr request',
        ogTitle: 'Data Removal Request - Proxy Earth',
        ogDescription: 'Submit a request to remove your information from Proxy Earth database.',
        ogImage: `${BASE_URL}/web-app-manifest-512x512.png`,
        canonical: `${BASE_URL}/data-removal`,
    },
    about: {
        title: 'About Us - Proxy Earth | Free Mobile Number Tracker',
        description: 'Learn about Proxy Earth, India\'s leading free mobile number tracking service. Discover our mission to provide accurate location tracking and number information.',
        keywords: 'about proxy earth, about us, mobile tracker team, number tracker service, company info',
        ogTitle: 'About Proxy Earth - Mobile Number Tracker',
        ogDescription: 'Learn about Proxy Earth and our mission to provide free mobile number tracking in India.',
        ogImage: `${BASE_URL}/web-app-manifest-512x512.png`,
        canonical: `${BASE_URL}/about`,
    },
    sitemap: {
        title: 'Sitemap - Proxy Earth | All Pages',
        description: 'Browse all pages available on Proxy Earth mobile number tracking service. Quick navigation to all features and information pages.',
        keywords: 'sitemap, site navigation, all pages, proxy earth pages',
        ogTitle: 'Sitemap - Proxy Earth',
        ogDescription: 'Complete sitemap of all pages on Proxy Earth.',
        ogImage: `${BASE_URL}/web-app-manifest-512x512.png`,
        canonical: `${BASE_URL}/sitemap`,
    },
};

// Helper function to update document meta tags
export function updateMetaTags(data: SEOData): void {
    // Update title
    document.title = data.title;

    // Update or create meta tags
    const metaTags = [
        { name: 'description', content: data.description },
        { name: 'keywords', content: data.keywords || '' },
        { property: 'og:title', content: data.ogTitle || data.title },
        { property: 'og:description', content: data.ogDescription || data.description },
        { property: 'og:image', content: data.ogImage || '' },
        { property: 'og:url', content: data.canonical || '' },
        { property: 'twitter:title', content: data.ogTitle || data.title },
        { property: 'twitter:description', content: data.ogDescription || data.description },
        { property: 'twitter:image', content: data.ogImage || '' },
    ];

    metaTags.forEach(({ name, property, content }) => {
        const selector = name ? `meta[name="${name}"]` : `meta[property="${property}"]`;
        let element = document.querySelector(selector);

        if (!element) {
            element = document.createElement('meta');
            if (name) {
                element.setAttribute('name', name);
            } else if (property) {
                element.setAttribute('property', property);
            }
            document.head.appendChild(element);
        }

        element.setAttribute('content', content);
    });

    // Update canonical link
    if (data.canonical) {
        let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
        if (!canonical) {
            canonical = document.createElement('link');
            canonical.rel = 'canonical';
            document.head.appendChild(canonical);
        }
        canonical.href = data.canonical;
    }
}
