
import { Link } from "react-router-dom";
import { ArrowRight, Users, Award, Shield, CheckCircle, Flag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const RecruitHealthcareProfessionalsUSA = () => {
  const licenseTypes = [
    "RN License Verification",
    "Medical License Verification", 
    "NPI Number Verification",
    "DEA Registration Check",
    "State Nursing Board Verification",
    "Medical Board Certification",
    "Allied Health Certifications",
    "Specialty Board Certifications"
  ];

  const benefits = [
    {
      icon: Flag,
      title: "Nationwide Coverage",
      description: "Recruit licensed medical professionals from all 50 states with full compliance to state licensing requirements."
    },
    {
      icon: Shield,
      title: "Automated License Verification",
      description: "Real-time verification of medical licenses, nursing licenses, and certifications through official state databases."
    },
    {
      icon: Award,
      title: "Streamlined Credentialing",
      description: "AI-powered credentialing process for physicians and healthcare professionals with hospital privilege verification."
    },
    {
      icon: Users,
      title: "Verified Talent Pool",
      description: "Access to the largest pool of credentialed healthcare professionals including travel nurses and locum physicians."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-blue-50 to-teal-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Recruit Licensed Healthcare Professionals{" "}
              <span className="gradient-text">Nationwide</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Source top nurses, physicians, and clinical staff with our AI-powered healthcare recruitment platform. 
              Nationwide coverage with automated license verification and regulatory compliance built-in.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/book-demo">
                <Button size="lg" className="bg-gradient-healthcare hover:opacity-90 text-lg px-8 py-4">
                  Start Recruiting Today
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/for-employers">
                <Button variant="outline" size="lg" className="text-lg px-8 py-4">
                  For Healthcare Employers
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Why Choose TalentCure for Healthcare Recruitment?
            </h2>
            <p className="text-xl text-gray-600">
              Specialized expertise in healthcare licensing and regulatory requirements with AI-powered matching
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="hover-lift healthcare-shadow">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-gradient-healthcare rounded-lg flex-shrink-0">
                      <benefit.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* License Verification */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Automated License Verification for Healthcare Professionals
            </h2>
            <p className="text-xl text-gray-600">
              Ensure compliance with automated verification of medical licenses and certifications
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {licenseTypes.map((license, index) => (
              <div key={index} className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg border border-green-200">
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                <span className="text-gray-700 font-medium">{license}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-healthcare">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Start Recruiting Healthcare Professionals Today
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Join healthcare facilities nationwide using TalentCure to hire licensed medical professionals faster and more efficiently.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/book-demo">
                <Button size="lg" variant="secondary" className="text-lg px-8 py-4">
                  Schedule Your Demo
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="text-lg px-8 py-4 text-white border-white hover:bg-white hover:text-primary">
                  Contact Our Team
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default RecruitHealthcareProfessionalsUSA;
