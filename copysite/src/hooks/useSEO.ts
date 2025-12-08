import { useEffect } from 'react';
import { SEOData, updateMetaTags } from '../utils/seo';

/**
 * Custom hook to manage SEO meta tags for each page
 * @param seoData - SEO configuration object with title, description, etc.
 */
export function useSEO(seoData: SEOData) {
    useEffect(() => {
        // Store original title for cleanup
        const originalTitle = document.title;

        // Update meta tags when component mounts
        updateMetaTags(seoData);

        // Cleanup: restore original title when component unmounts
        return () => {
            document.title = originalTitle;
        };
    }, [seoData]);
}
