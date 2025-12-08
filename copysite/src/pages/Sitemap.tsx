import LegalPageLayout from '../components/LegalPageLayout';
import { Home, FileText, Shield, Lock, Trash2, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { seoData } from '../utils/seo';

export default function Sitemap() {
    // Set SEO meta tags for sitemap page
    useSEO(seoData.sitemap);

    const pages = [
        {
            title: 'Home',
            path: '/',
            description: 'Track mobile numbers in India - find live location, operator details, and owner information',
            icon: Home,
            color: 'text-blue-600',
            bgColor: 'bg-blue-50',
            borderColor: 'border-blue-200',
        },
        {
            title: 'About Us',
            path: '/about',
            description: 'Learn about our mission to raise awareness about data security and cybersecurity',
            icon: Info,
            color: 'text-indigo-600',
            bgColor: 'bg-indigo-50',
            borderColor: 'border-indigo-200',
        },
        {
            title: 'Disclaimer',
            path: '/disclaimer',
            description: 'Important notice about data sources, accuracy, and limitations of our service',
            icon: FileText,
            color: 'text-amber-600',
            bgColor: 'bg-amber-50',
            borderColor: 'border-amber-200',
        },
        {
            title: 'Privacy Policy',
            path: '/privacy-policy',
            description: 'How we handle and protect your data when using our number tracking service',
            icon: Shield,
            color: 'text-green-600',
            bgColor: 'bg-green-50',
            borderColor: 'border-green-200',
        },
        {
            title: 'Terms of Service',
            path: '/terms-of-service',
            description: 'Legal agreement and usage terms for accessing Proxy Earth services',
            icon: Lock,
            color: 'text-purple-600',
            bgColor: 'bg-purple-50',
            borderColor: 'border-purple-200',
        },
        {
            title: 'Data Removal Request',
            path: '/data-removal',
            description: 'Submit a request to remove your mobile number information from our database',
            icon: Trash2,
            color: 'text-red-600',
            bgColor: 'bg-red-50',
            borderColor: 'border-red-200',
        },
    ];

    return (
        <LegalPageLayout title="Sitemap">
            <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed">
                    Browse all pages available on Proxy Earth. Click on any page below to navigate directly.
                </p>

                <div className="grid gap-4 md:grid-cols-2">
                    {pages.map((page) => {
                        const Icon = page.icon;
                        return (
                            <Link
                                key={page.path}
                                to={page.path}
                                className={`block p-5 rounded-lg border ${page.borderColor} ${page.bgColor} hover:shadow-md transition-shadow duration-200`}
                            >
                                <div className="flex items-start gap-4">
                                    <div className="flex-shrink-0">
                                        <Icon className={`w-6 h-6 ${page.color}`} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className={`text-lg font-semibold ${page.color} mb-2`}>
                                            {page.title}
                                        </h3>
                                        <p className="text-sm text-gray-600 leading-relaxed">
                                            {page.description}
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>

                <div className="mt-8 p-6 bg-gray-100 rounded-lg border border-gray-300">
                    <h3 className="font-bold text-gray-900 mb-2">Quick Links</h3>
                    <ul className="space-y-2">
                        {pages.map((page) => (
                            <li key={page.path}>
                                <Link to={page.path} className="text-blue-600 hover:underline">
                                    {page.title}
                                </Link>
                                {' - '}
                                <span className="text-sm text-gray-600">{page.description}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <p className="text-sm text-gray-600 mt-8 pt-6 border-t border-gray-200">
                    Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
            </div>
        </LegalPageLayout>
    );
}
