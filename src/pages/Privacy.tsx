
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Privacy = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <div className="pt-20 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
            <p className="text-gray-600 mb-8">Effective Date: July 21, 2025</p>
            <p className="text-gray-600 mb-8">Company: Vyona One Technologies Pvt Ltd (doing business as TalentCure)</p>
            
            <div className="prose max-w-none">
              <p className="mb-6">
                TalentCure values your privacy. This Privacy Policy outlines what we collect, how we use it, and your rights as a user of our healthcare recruitment platform.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">1. Information We Collect</h2>
              <p className="mb-4">We collect two types of data:</p>
              
              <h3 className="text-xl font-semibold mt-6 mb-3">Personal Information</h3>
              <ul className="list-disc pl-6 mb-4">
                <li>Name, email address, phone number, company name, job title</li>
                <li>Login credentials</li>
                <li>Communication history (e.g. support tickets, demo requests)</li>
                <li>Billing and payment info if you subscribe to a paid plan</li>
              </ul>

              <h3 className="text-xl font-semibold mt-6 mb-3">Usage & Technical Data</h3>
              <ul className="list-disc pl-6 mb-4">
                <li>IP address, device type, browser</li>
                <li>Actions taken in the product, time spent, pages visited</li>
                <li>Cookies and analytics data from tools we integrate with</li>
              </ul>

              <h2 className="text-2xl font-bold mt-8 mb-4">2. How We Use It</h2>
              <p className="mb-4">We use this data to:</p>
              <ul className="list-disc pl-6 mb-4">
                <li>Provide and maintain our SaaS platform</li>
                <li>Support users and respond to inquiries</li>
                <li>Improve performance and user experience</li>
                <li>Send product updates, service messages, or marketing emails (opt-in only)</li>
                <li>Enforce our terms and maintain platform integrity</li>
              </ul>

              <h2 className="text-2xl font-bold mt-8 mb-4">3. HIPAA-Friendly Infrastructure</h2>
              <p className="mb-4">
                TalentCure is designed for the healthcare industry. While we're not a HIPAA-covered entity, our infrastructure and data practices are HIPAA-friendly—built with healthcare-grade privacy, access controls, and audit-readiness.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">4. Cookies & Tracking</h2>
              <p className="mb-4">We use cookies to:</p>
              <ul className="list-disc pl-6 mb-4">
                <li>Keep users logged in</li>
                <li>Understand how features are used</li>
                <li>Improve onboarding, support, and marketing effectiveness</li>
              </ul>
              <p className="mb-4">You can manage or block cookies in your browser settings.</p>

              <h2 className="text-2xl font-bold mt-8 mb-4">5. Data Sharing</h2>
              <p className="mb-4">We do not sell your personal information.</p>
              <p className="mb-4">We share it only with:</p>
              <ul className="list-disc pl-6 mb-4">
                <li>Service providers that help us operate (hosting, analytics, email, CRM, payment gateways)</li>
                <li>Legal authorities if required by law or to protect our rights</li>
                <li>A successor entity in the event of a merger or acquisition</li>
              </ul>
              <p className="mb-4">All vendors are contractually bound to protect your data.</p>

              <h2 className="text-2xl font-bold mt-8 mb-4">6. Data Security</h2>
              <p className="mb-4">We take data security seriously. We use:</p>
              <ul className="list-disc pl-6 mb-4">
                <li>Encryption in transit and at rest</li>
                <li>Access control and monitoring</li>
                <li>Firewalls, secure cloud infrastructure, and regular audits</li>
              </ul>
              <p className="mb-4">No system is perfect, but we take responsible steps to minimize risk.</p>

              <h2 className="text-2xl font-bold mt-8 mb-4">7. Data Retention</h2>
              <p className="mb-4">We retain your data only as long as necessary to:</p>
              <ul className="list-disc pl-6 mb-4">
                <li>Provide services and support</li>
                <li>Comply with legal or regulatory requirements</li>
                <li>Resolve disputes and maintain business records</li>
              </ul>
              <p className="mb-4">Once no longer needed, we delete or anonymize your data.</p>

              <h2 className="text-2xl font-bold mt-8 mb-4">8. Your Rights</h2>
              <p className="mb-4">You have the right to:</p>
              <ul className="list-disc pl-6 mb-4">
                <li>Access the personal data we hold</li>
                <li>Correct inaccurate information</li>
                <li>Request deletion of your account or data</li>
                <li>Opt out of marketing emails anytime</li>
              </ul>
              <p className="mb-4">Contact us at privacy@talentcure.com to make any requests.</p>

              <h2 className="text-2xl font-bold mt-8 mb-4">9. Children's Privacy</h2>
              <p className="mb-4">
                TalentCure is not intended for individuals under 18 years of age. We do not knowingly collect data from minors.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">10. Changes to This Policy</h2>
              <p className="mb-4">
                We may update this policy as our platform evolves. When we do, we'll update the date above and notify users if the changes are significant.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">11. Contact Us</h2>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p><strong>Vyona One Technologies Pvt Ltd</strong></p>
                <p>8 The Green, Ste A</p>
                <p>Dover, DE 19901</p>
                <p>Email: privacy@talentcure.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Privacy;
