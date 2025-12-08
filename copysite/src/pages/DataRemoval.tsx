import LegalPageLayout from '../components/LegalPageLayout';
import { Mail, ShieldCheck, Clock, CheckCircle } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { seoData } from '../utils/seo';

export default function DataRemoval() {
  // Set SEO meta tags for data removal page
  useSEO(seoData.dataRemoval);

  return (
    <LegalPageLayout title="Data Removal Request">
      <div className="space-y-6 text-gray-700 leading-relaxed">
        <p className="text-lg font-semibold text-gray-900">
          Take Control of Your Information
        </p>

        <p>
          At ProxyEarth.org, we understand your concern about personal information appearing in our database. While the data originates from publicly available leaked databases, we offer a process to hide or remove your mobile number from our searchable records.
        </p>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">How to Request Data Removal</h2>
          <p>
            If you find your mobile number or Aadhaar-linked information in our database and wish to have it removed or hidden from search results, please follow these steps:
          </p>

          <div className="mt-6 space-y-6">
            <div className="flex gap-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex-shrink-0">
                <Mail className="w-6 h-6 text-blue-600 mt-1" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Step 1: Send an Email Request</h3>
                <p>
                  Contact us at: <a href="mailto:contact@proxyearth.org" className="text-blue-600 hover:underline font-semibold">contact@proxyearth.org</a>
                </p>
                <p className="mt-2 text-sm">
                  Please use the subject line: "Data Removal Request"
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex-shrink-0">
                <ShieldCheck className="w-6 h-6 text-green-600 mt-1" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Step 2: Provide Verification Details</h3>
                <p className="mb-2">In your email, please include:</p>
                <ul className="list-disc ml-6 space-y-1 text-sm">
                  <li>The mobile number you want removed</li>
                  <li>Any associated Aadhaar number (if applicable)</li>
                  <li>Proof of ownership (screenshot of the number from your phone settings or a recent bill)</li>
                  <li>Your preferred contact email for confirmation</li>
                </ul>
              </div>
            </div>

            <div className="flex gap-4 p-4 bg-purple-50 rounded-lg border border-purple-200">
              <div className="flex-shrink-0">
                <Clock className="w-6 h-6 text-purple-600 mt-1" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Step 3: Wait for Processing</h3>
                <p>
                  Our team will review your request within 7-10 business days. We may contact you if additional verification is needed.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-4 bg-amber-50 rounded-lg border border-amber-200">
              <div className="flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-amber-600 mt-1" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Step 4: Confirmation</h3>
                <p>
                  Once processed, you will receive a confirmation email, and your information will be hidden from our search results.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Important Information</h2>
          <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-4">
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-yellow-600 font-bold">•</span>
                <span><strong>Verification Required:</strong> To prevent abuse, we require proof of ownership before processing removal requests.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-yellow-600 font-bold">•</span>
                <span><strong>Source Data:</strong> Removing data from our platform does not remove it from the original leaked database sources or other platforms that may have the same data.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-yellow-600 font-bold">•</span>
                <span><strong>Processing Time:</strong> Please allow 7-10 business days for your request to be processed.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-yellow-600 font-bold">•</span>
                <span><strong>No Guarantee:</strong> While we will hide your information from our search results, we cannot guarantee complete removal from all cached or archived versions.</span>
              </li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Alternative Contact Method</h2>
          <p>
            If email is not convenient, you may also submit your request through our contact form on the About Us page. However, email requests to <a href="mailto:contact@proxyearth.org" className="text-blue-600 hover:underline font-semibold">contact@proxyearth.org</a> are processed faster.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Protecting Your Data</h2>
          <p>
            While we can remove your information from our platform, we strongly encourage you to:
          </p>
          <ul className="list-disc ml-8 mt-4 space-y-2">
            <li>Change passwords on accounts associated with the leaked data</li>
            <li>Enable two-factor authentication wherever possible</li>
            <li>Monitor your accounts for suspicious activity</li>
            <li>Be cautious of phishing attempts that may use your leaked information</li>
            <li>Consider requesting credit monitoring if financial information was exposed</li>
          </ul>
        </section>

        <section className="mt-8 p-6 bg-gray-100 rounded-lg border border-gray-300">
          <h3 className="font-bold text-gray-900 mb-2">Contact Information</h3>
          <p className="mb-2">For data removal requests and related inquiries:</p>
          <p className="font-semibold text-blue-600">
            Email: <a href="mailto:contact@proxyearth.org" className="hover:underline">contact@proxyearth.org</a>
          </p>
          <p className="text-sm text-gray-600 mt-2">
            Subject Line: "Data Removal Request"
          </p>
        </section>

        <p className="text-sm text-gray-600 mt-8 pt-6 border-t border-gray-200">
          Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>
    </LegalPageLayout>
  );
}
