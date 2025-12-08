import LegalPageLayout from '../components/LegalPageLayout';
import { Shield, Eye, Mail, Heart, AlertTriangle, Users } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { seoData } from '../utils/seo';

export default function AboutUs() {
  // Set SEO meta tags for about us page
  useSEO(seoData.about);

  return (
    <LegalPageLayout title="About Us">
      <div className="space-y-6 text-gray-700 leading-relaxed">
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Our Mission</h2>
          <div className="flex gap-4 items-start p-6 bg-blue-50 rounded-lg border border-blue-200">
            <Shield className="w-8 h-8 text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <p className="text-lg font-semibold text-gray-900 mb-2">
                Raising Awareness About Data Security
              </p>
              <p>
                ProxyEarth.org was created with a single, critical mission: to raise awareness about the very real threat of data breaches and promote cybersecurity vigilance among individuals and organizations.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Why We Exist</h2>
          <p>
            In today's digital age, data breaches have become alarmingly common. Personal information from millions of individuals is leaked, sold, and distributed across the internet with little to no consequence. Many people remain unaware that their personal data may already be exposed in publicly available databases.
          </p>
          <p className="mt-4">
            ProxyEarth.org exists to:
          </p>
          <div className="mt-6 space-y-4">
            <div className="flex gap-4 items-start">
              <Eye className="w-6 h-6 text-indigo-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900">Increase Visibility</h3>
                <p className="text-sm">
                  Make individuals aware of how easily their personal information can be accessed when proper security measures are not in place.
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900">Demonstrate Risk</h3>
                <p className="text-sm">
                  Provide a tangible demonstration of the consequences of data breaches, encouraging better security practices.
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <Users className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900">Empower Users</h3>
                <p className="text-sm">
                  Give individuals the tools to check if their information has been compromised and take action to protect themselves.
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <Heart className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900">Promote Cybersecurity</h3>
                <p className="text-sm">
                  Encourage organizations and individuals to adopt stronger security measures to prevent future breaches.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Our Values</h2>
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-2">Transparency</h3>
              <p className="text-sm">
                We are open about our data sources, methods, and limitations. We clearly state that our data comes from publicly available leaked databases.
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-2">Ethical Operation</h3>
              <p className="text-sm">
                We operate with strict ethical guidelines. We do not collect, steal, or forcefully obtain data. We provide removal options for affected individuals.
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-2">Educational Focus</h3>
              <p className="text-sm">
                Our sole purpose is education and awareness, not exploitation. We prohibit the use of our platform for malicious purposes.
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-2">Privacy Respect</h3>
              <p className="text-sm">
                We do not store your search queries or track your activities. Your privacy is paramount when using our service.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">What We Are NOT</h2>
          <div className="bg-red-50 border border-red-300 rounded-lg p-6">
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-red-600 font-bold">✗</span>
                <span>We are NOT data thieves or hackers who steal information</span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-600 font-bold">✗</span>
                <span>We do NOT create or cause data breaches</span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-600 font-bold">✗</span>
                <span>We do NOT sell or distribute personal information</span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-600 font-bold">✗</span>
                <span>We are NOT responsible for the original data breaches</span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-600 font-bold">✗</span>
                <span>We do NOT support or condone malicious use of our platform</span>
              </li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Our Commitment to You</h2>
          <p>
            We are committed to operating ProxyEarth.org responsibly and ethically. We understand the sensitive nature of the information displayed on our platform, and we take our responsibility seriously. We provide clear removal processes, maintain transparency about our operations, and strictly prohibit malicious use of our service.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Contact Us</h2>
          <div className="flex gap-4 items-start p-6 bg-gray-100 rounded-lg border border-gray-300">
            <Mail className="w-6 h-6 text-gray-700 flex-shrink-0 mt-1" />
            <div>
              <p className="mb-4">
                We welcome your questions, concerns, feedback, and legal notices. Please reach out to us at:
              </p>
              <p className="font-semibold text-blue-600 mb-4">
                <a href="mailto:contact@proxyearth.org" className="hover:underline">contact@proxyearth.org</a>
              </p>
              <p className="text-sm text-gray-600">
                For data removal requests, please use the subject line "Data Removal Request" or visit our <a href="/data-removal" className="text-blue-600 hover:underline">Data Removal Request</a> page.
              </p>
              <p className="text-sm text-gray-600 mt-2">
                For general inquiries, feedback, or concerns, use the subject line "General Inquiry".
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="font-bold text-gray-900 mb-3">A Message to Our Users</h3>
            <p className="text-sm italic">
              "We believe that awareness is the first step toward protection. By understanding the reality of data breaches and their consequences, we can all work together to create a safer digital environment. Thank you for using ProxyEarth.org responsibly and helping us promote cybersecurity awareness."
            </p>
          </div>
        </section>

        <p className="text-sm text-gray-600 mt-8 pt-6 border-t border-gray-200">
          Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>
    </LegalPageLayout>
  );
}
