import LegalPageLayout from '../components/LegalPageLayout';
import { useSEO } from '../hooks/useSEO';
import { seoData } from '../utils/seo';

export default function TermsOfService() {
  // Set SEO meta tags for terms of service page
  useSEO(seoData.terms);

  return (
    <LegalPageLayout title="Terms of Service">
      <div className="space-y-6 text-gray-700 leading-relaxed">
        <p className="text-lg font-semibold text-gray-900">
          Legal Agreement Between You and ProxyEarth.org
        </p>

        <p>
          By accessing or using ProxyEarth.org (the "Service"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the Service.
        </p>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Acceptance of Terms</h2>
          <p>
            By using ProxyEarth.org, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service, along with our Privacy Policy and Disclaimer. These terms constitute a legally binding agreement between you and ProxyEarth.org.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Service Description</h2>
          <p>
            ProxyEarth.org provides an educational platform that allows users to search publicly available leaked databases to understand the extent of data breaches. The Service is intended solely for educational awareness and informational purposes to promote cybersecurity vigilance.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Prohibited Uses</h2>
          <p className="font-semibold text-gray-900">
            You explicitly agree NOT to use this Service for any illegal, malicious, harassing, or fraudulent activities.
          </p>
          <p className="mt-4">Prohibited activities include, but are not limited to:</p>
          <ul className="list-disc ml-8 mt-4 space-y-2">
            <li>Using the information obtained to harass, threaten, stalk, or harm any individual</li>
            <li>Committing fraud, identity theft, or any form of financial crime</li>
            <li>Violating any local, state, national, or international laws or regulations</li>
            <li>Engaging in unauthorized surveillance or monitoring of individuals</li>
            <li>Attempting to gain unauthorized access to any systems or networks</li>
            <li>Using the Service to discriminate against or harm any individual or group</li>
            <li>Reselling, redistributing, or commercializing data obtained from the Service</li>
            <li>Using automated tools, bots, or scripts to abuse or overload the Service</li>
            <li>Interfering with or disrupting the Service or servers</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. User Responsibilities</h2>
          <p>
            As a user of this Service, you agree to:
          </p>
          <ul className="list-disc ml-8 mt-4 space-y-2">
            <li>Use the Service only for legitimate educational and awareness purposes</li>
            <li>Respect the privacy and rights of others</li>
            <li>Not misuse or misrepresent information obtained from the Service</li>
            <li>Comply with all applicable laws and regulations</li>
            <li>Take responsibility for your actions and how you use the information provided</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">5. Limitation of Liability</h2>
          <p>
            ProxyEarth.org and its operators shall not be liable for any direct, indirect, incidental, consequential, special, or punitive damages resulting from:
          </p>
          <ul className="list-disc ml-8 mt-4 space-y-2">
            <li>Your use or inability to use the Service</li>
            <li>Any inaccuracy, incompleteness, or unreliability of information provided</li>
            <li>Any reliance on information obtained through the Service</li>
            <li>Any misuse of the Service by you or third parties</li>
            <li>Any unauthorized access to or alteration of your transmissions or data</li>
            <li>Any interruption or cessation of the Service</li>
          </ul>
          <p className="mt-4">
            You acknowledge that you use the Service at your own risk. The Service is provided "as is" without warranties of any kind, either express or implied.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">6. No Warranty</h2>
          <p>
            ProxyEarth.org makes no guarantees regarding:
          </p>
          <ul className="list-disc ml-8 mt-4 space-y-2">
            <li>The accuracy, completeness, or reliability of any information</li>
            <li>The availability or uninterrupted operation of the Service</li>
            <li>The fitness of the Service for any particular purpose</li>
            <li>That the Service will be error-free or secure</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">7. Indemnification</h2>
          <p>
            You agree to indemnify, defend, and hold harmless ProxyEarth.org and its operators from any claims, damages, losses, liabilities, and expenses (including legal fees) arising from:
          </p>
          <ul className="list-disc ml-8 mt-4 space-y-2">
            <li>Your use or misuse of the Service</li>
            <li>Your violation of these Terms of Service</li>
            <li>Your violation of any rights of another person or entity</li>
            <li>Your violation of any applicable laws or regulations</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">8. Termination</h2>
          <p>
            We reserve the right to terminate or suspend access to the Service immediately, without prior notice or liability, for any reason, including if you breach these Terms of Service.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">9. Changes to Terms</h2>
          <p>
            We reserve the right to modify or replace these Terms of Service at any time. Changes will be effective immediately upon posting to this page. Your continued use of the Service after any changes constitutes acceptance of the new terms.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">10. Governing Law</h2>
          <p>
            These Terms of Service shall be governed by and construed in accordance with applicable laws, without regard to conflict of law provisions.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">11. Educational Purpose</h2>
          <p>
            By using this Service, you acknowledge and agree that ProxyEarth.org is intended purely for educational and awareness purposes. The platform aims to demonstrate the importance of cybersecurity and data protection. Any misuse contradicts our mission and violates these terms.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">12. Contact Information</h2>
          <p>
            If you have any questions about these Terms of Service, please contact us through our About Us page or Data Removal Request section.
          </p>
        </section>

        <p className="text-sm text-gray-600 mt-8 pt-6 border-t border-gray-200">
          Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>
    </LegalPageLayout>
  );
}
