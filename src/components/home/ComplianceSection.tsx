
import { Shield, Lock, FileCheck } from "lucide-react";

const ComplianceSection = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Healthcare Data Security & Protection
            </h2>
            <p className="text-xl text-gray-600">
              Protecting sensitive healthcare information with industry-leading security standards
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Shield className="h-8 w-8 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Data Security</h3>
                <p className="text-gray-600">
                  Our platform implements comprehensive security measures to protect 
                  candidate and facility information throughout the recruitment process.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center text-center space-y-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <Lock className="h-8 w-8 text-green-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">End-to-End Encryption</h3>
                <p className="text-gray-600">
                  All data is encrypted in transit and at rest, with advanced encryption standards 
                  protecting candidate and facility information.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center text-center space-y-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <FileCheck className="h-8 w-8 text-purple-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Audit & Monitoring</h3>
                <p className="text-gray-600">
                  Comprehensive audit trails and real-time monitoring ensure security 
                  and help maintain the highest data protection standards.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 p-6 bg-blue-50 rounded-lg border border-blue-200">
            <div className="text-center">
              <h4 className="text-lg font-semibold text-blue-900 mb-2">
                Healthcare Security Standards
              </h4>
              <p className="text-blue-700 text-sm">
                Our security measures include regular security assessments, staff training, 
                and incident response procedures to ensure comprehensive data protection 
                for healthcare recruitment platforms.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComplianceSection;
