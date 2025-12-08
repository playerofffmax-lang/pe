import LegalPageLayout from '../components/LegalPageLayout';
import { useSEO } from '../hooks/useSEO';
import { seoData } from '../utils/seo';

export default function Disclaimer() {
  // Set SEO meta tags for disclaimer page
  useSEO(seoData.disclaimer);

  return (
    <LegalPageLayout title="Disclaimer">
      <div className="space-y-6 text-gray-700 leading-relaxed">
        <p className="text-lg font-semibold text-gray-900">
          Important Notice - Please Read Carefully
        </p>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Data Source</h2>
          <p>
            All data displayed on ProxyEarth.org is sourced exclusively from publicly available or previously leaked third-party databases. We do not collect, steal, or forcefully obtain any data illegally. The information presented on this platform originates from data breaches and leaks that have already occurred and are available in the public domain.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Purpose and Intent</h2>
          <p>
            ProxyEarth.org was created solely for educational awareness and informational purposes. Our mission is to help users understand the gravity of data breaches and encourage them to remain vigilant about their personal information security. This platform serves as an educational tool to demonstrate how easily personal data can be exposed when security measures are inadequate.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">No Guarantee of Accuracy</h2>
          <p>
            We explicitly state that ProxyEarth.org does not guarantee the 100% accuracy, completeness, or reliability of the displayed information. The data is derived from potentially outdated, corrupted, or incomplete leaked datasets. Information may be inaccurate, outdated, or incomplete due to the nature of leaked databases.
          </p>
          <p className="mt-4">
            Users should not rely on this information for any critical decisions or actions. The data should be viewed as illustrative of data breach risks rather than definitive personal records.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Limitation of Liability</h2>
          <p>
            ProxyEarth.org and its operators shall not be held liable for any direct, indirect, incidental, consequential, or special damages arising from the use or inability to use this service, including but not limited to:
          </p>
          <ul className="list-disc ml-8 mt-4 space-y-2">
            <li>Reliance on information provided by the service</li>
            <li>Unauthorized access to or alteration of your transmissions or data</li>
            <li>Any other matter relating to the service</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Prohibited Uses</h2>
          <p>
            This service must not be used for any illegal, malicious, harassing, or fraudulent purposes. Users are prohibited from using the displayed information to:
          </p>
          <ul className="list-disc ml-8 mt-4 space-y-2">
            <li>Harass, threaten, or harm any individual</li>
            <li>Commit fraud or identity theft</li>
            <li>Violate any applicable laws or regulations</li>
            <li>Engage in any form of stalking or surveillance</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Educational Purpose Only</h2>
          <p>
            By using this service, you acknowledge that ProxyEarth.org is intended purely for educational and awareness purposes. The platform aims to demonstrate the importance of cybersecurity and data protection practices. Any misuse of this information or platform contradicts our stated mission and will not be tolerated.
          </p>
        </section>

        <p className="text-sm text-gray-600 mt-8 pt-6 border-t border-gray-200">
          Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>
    </LegalPageLayout>
  );
}
