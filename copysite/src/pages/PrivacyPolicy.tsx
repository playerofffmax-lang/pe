import LegalPageLayout from '../components/LegalPageLayout';
import { useSEO } from '../hooks/useSEO';
import { seoData } from '../utils/seo';

export default function PrivacyPolicy() {
  // Set SEO meta tags for privacy policy page
  useSEO(seoData.privacy);

  return (
    <LegalPageLayout title="Privacy Policy">
      <div className="space-y-6 text-gray-700 leading-relaxed">
        <p className="text-lg font-semibold text-gray-900">
          Your Privacy Matters to Us
        </p>

        <p>
          At ProxyEarth.org, we are committed to protecting your privacy and being transparent about our data practices. This Privacy Policy explains how we handle information when you use our service.
        </p>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Search Input Data Collection</h2>
          <p className="font-semibold text-gray-900">
            We do NOT permanently collect or store the mobile numbers you enter into our search box.
          </p>
          <p className="mt-4">
            When you enter a mobile number or Aadhaar number for search purposes, this information is used strictly for a one-time search query against our database of publicly available leaked data. The search input is:
          </p>
          <ul className="list-disc ml-8 mt-4 space-y-2">
            <li>Processed in real-time for the search operation</li>
            <li>Not stored in our databases</li>
            <li>Not linked to your identity</li>
            <li>Not shared with third parties</li>
            <li>Not used for any purpose other than executing your search query</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">User Privacy Commitment</h2>
          <p>
            We respect your privacy and are committed to ensuring that your personal information remains confidential. Your search queries are anonymous, and we do not track or monitor individual user activities beyond standard website analytics.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Non-Personal Data Collection</h2>
          <p>
            Like most websites, we may collect standard non-personal information for website performance and security purposes, including:
          </p>
          <ul className="list-disc ml-8 mt-4 space-y-2">
            <li>IP addresses (for security and abuse prevention)</li>
            <li>Browser type and version</li>
            <li>Device information</li>
            <li>Pages visited and time spent on the website</li>
            <li>Referring website addresses</li>
          </ul>
          <p className="mt-4">
            This information is collected through standard web server logs and is used solely to improve website performance, prevent abuse, and analyze usage patterns. This data is not linked to any personally identifiable information.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Cookies and Tracking</h2>
          <p>
            Our website may use essential cookies necessary for the website to function properly. We do not use cookies for tracking or advertising purposes. You can disable cookies in your browser settings, though this may affect website functionality.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Data Security</h2>
          <p>
            We implement reasonable security measures to protect the information processed through our service. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Third-Party Links</h2>
          <p>
            Our website may contain links to third-party websites. We are not responsible for the privacy practices of these external sites. We encourage you to read their privacy policies before providing any information.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Data Retention</h2>
          <p>
            As stated, we do not store your search queries. Non-personal analytical data may be retained for a reasonable period to improve service quality and security monitoring.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Changes to This Privacy Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date. We encourage you to review this Privacy Policy periodically.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Contact Us</h2>
          <p>
            If you have any questions or concerns about this Privacy Policy or our privacy practices, please contact us through our Data Removal Request page or About Us section.
          </p>
        </section>

        <p className="text-sm text-gray-600 mt-8 pt-6 border-t border-gray-200">
          Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>
    </LegalPageLayout>
  );
}
