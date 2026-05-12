
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Terms = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <div className="pt-20 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
            <p className="text-gray-600 mb-8">Last updated: January 1, 2025</p>
            
            <div className="prose max-w-none">
              <h2 className="text-2xl font-bold mt-8 mb-4">Agreement to Terms</h2>
              <p className="mb-4">
                By accessing and using Talent Cure's healthcare recruitment platform ("Service"), you agree to be 
                bound by these Terms of Service ("Terms"). If you disagree with any part of these terms, you may 
                not access the Service.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Description of Service</h2>
              <p className="mb-4">
                Talent Cure provides a comprehensive Applicant Tracking System (ATS) specifically designed for 
                healthcare recruitment in the United States. Our services include:
              </p>
              <ul className="list-disc pl-6 mb-4">
                <li>AI-powered resume parsing and candidate matching</li>
                <li>Healthcare compliance management</li>
                <li>Interview scheduling and tracking</li>
                <li>Credential verification assistance</li>
                <li>Recruitment analytics and reporting</li>
              </ul>

              <h2 className="text-2xl font-bold mt-8 mb-4">User Accounts</h2>
              <h3 className="text-xl font-semibold mt-6 mb-3">Registration</h3>
              <p className="mb-4">
                To use certain features of our Service, you must register for an account. You agree to provide 
                accurate, current, and complete information during registration and to update such information 
                to keep it accurate, current, and complete.
              </p>
              
              <h3 className="text-xl font-semibold mt-6 mb-3">Account Security</h3>
              <p className="mb-4">
                You are responsible for safeguarding the password and all activities that occur under your account. 
                You must notify us immediately of any unauthorized use of your account.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Healthcare Industry Compliance</h2>
              <h3 className="text-xl font-semibold mt-6 mb-3">Professional Standards</h3>
              <p className="mb-4">
                Users must comply with all applicable healthcare industry regulations, including but not limited to:
              </p>
              <ul className="list-disc pl-6 mb-4">
                <li>State healthcare licensing requirements</li>
                <li>Federal employment laws and regulations</li>
                <li>Data protection requirements</li>
                <li>Anti-discrimination laws</li>
                <li>Professional conduct standards</li>
              </ul>

              <h3 className="text-xl font-semibold mt-6 mb-3">Credential Verification</h3>
              <p className="mb-4">
                While we provide tools to assist with credential verification, users are responsible for ensuring 
                the accuracy and validity of all professional credentials, licenses, and certifications.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Acceptable Use</h2>
              <p className="mb-4">You agree not to:</p>
              <ul className="list-disc pl-6 mb-4">
                <li>Use the Service for any unlawful purpose</li>
                <li>Submit false or misleading information</li>
                <li>Violate any healthcare industry regulations</li>
                <li>Interfere with or disrupt the Service</li>
                <li>Access another user's account without permission</li>
                <li>Transmit viruses or malicious code</li>
                <li>Engage in discriminatory practices</li>
              </ul>

              <h2 className="text-2xl font-bold mt-8 mb-4">Content and Data</h2>
              <h3 className="text-xl font-semibold mt-6 mb-3">User Content</h3>
              <p className="mb-4">
                You retain ownership of content you submit to the Service, including resumes, job postings, 
                and communications. By submitting content, you grant us a license to use, modify, and 
                distribute such content as necessary to provide the Service.
              </p>

              <h3 className="text-xl font-semibold mt-6 mb-3">Data Privacy</h3>
              <p className="mb-4">
                Our collection and use of personal information is governed by our Privacy Policy. We are 
                committed to protecting sensitive healthcare information in compliance with applicable laws.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Payment Terms</h2>
              <h3 className="text-xl font-semibold mt-6 mb-3">Subscription Fees</h3>
              <p className="mb-4">
                Access to certain features requires payment of subscription fees. Fees are billed in advance 
                and are non-refundable except as expressly stated in these Terms.
              </p>

              <h3 className="text-xl font-semibold mt-6 mb-3">Fee Changes</h3>
              <p className="mb-4">
                We reserve the right to change our fees with 30 days' notice. Continued use of the Service 
                after fee changes constitutes acceptance of the new fees.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Service Availability</h2>
              <p className="mb-4">
                We strive to maintain high service availability but do not guarantee uninterrupted access. 
                We may suspend or modify the Service for maintenance, updates, or other operational reasons.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Disclaimers</h2>
              <p className="mb-4">
                The Service is provided "as is" without warranties of any kind. We disclaim all warranties, 
                express or implied, including but not limited to merchantability, fitness for a particular 
                purpose, and non-infringement.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Limitation of Liability</h2>
              <p className="mb-4">
                To the maximum extent permitted by law, Talent Cure shall not be liable for any indirect, 
                incidental, special, or consequential damages arising from your use of the Service.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Indemnification</h2>
              <p className="mb-4">
                You agree to indemnify and hold harmless Talent Cure from any claims arising from your use 
                of the Service, violation of these Terms, or violation of any law or third-party rights.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Termination</h2>
              <p className="mb-4">
                We may terminate or suspend your account at any time for violation of these Terms. You may 
                terminate your account at any time by contacting us.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Governing Law</h2>
              <p className="mb-4">
                These Terms are governed by the laws of the State of Delaware, without regard to conflict 
                of law principles.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Changes to Terms</h2>
              <p className="mb-4">
                We may modify these Terms at any time. We will notify users of material changes through 
                the Service or via email. Continued use after changes constitutes acceptance of the new Terms.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Contact Information</h2>
              <p className="mb-4">
                For questions about these Terms, please contact us:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p><strong>Talent Cure</strong></p>
                <p>8 The Green, Ste A, Dover, DE 19901</p>
                <p>Email: legal@talentcure.com</p>
                <p>Phone: (302) 555-0123</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Terms;
