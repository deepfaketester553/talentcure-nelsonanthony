import { Users, Target, Award, MapPin, Mail, Phone, TrendingDown, AlertTriangle, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HealthcareCostCalculator from "@/components/HealthcareCostCalculator";

const About = () => {
  const industryFacts = [
    {
      icon: AlertTriangle,
      title: "Critical Shortage", 
      stat: "3.2 Million",
      description: "Healthcare workers needed by 2026 according to the Bureau of Labor Statistics"
    },
    {
      icon: TrendingDown,
      title: "Healthcare Worker Turnover",
      stat: "27.1%",
      description: "Annual turnover rate for healthcare workers, costing facilities $90K per departure"
    },
    {
      icon: Users,
      title: "Aging Workforce",
      stat: "1 Million", 
      description: "Healthcare workers expected to retire by 2030, creating unprecedented staffing gaps"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-blue-50 to-teal-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in">
              Understanding the <span className="gradient-text">Healthcare Staffing Challenge</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto animate-slide-up">
              Founded in 2025 to address the most critical challenge facing healthcare: the growing gap 
              between patient needs and available qualified staff. Learn how we're revolutionizing recruitment 
              to solve this challenge.
            </p>
          </div>
        </div>
      </section>

      {/* Cost Calculator Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <HealthcareCostCalculator />
          </div>
        </div>
      </section>

      {/* Industry Challenge Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                The Healthcare Staffing Challenge: By the Numbers
              </h2>
              <p className="text-xl text-gray-600">
                Understanding the scope and impact of the staffing shortage on patient care
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {industryFacts.map((fact, index) => (
                <Card key={index} className="hover-lift healthcare-shadow text-center">
                  <CardContent className="p-8">
                    <div className="p-4 bg-red-100 rounded-full inline-block mb-6">
                      <fact.icon className="h-8 w-8 text-red-600" />
                    </div>
                    <h3 className="text-3xl font-bold text-red-600 mb-2">{fact.stat}</h3>
                    <h4 className="text-xl font-semibold mb-4">{fact.title}</h4>
                    <p className="text-gray-600 leading-relaxed">{fact.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="healthcare-shadow">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-center">The Ripple Effect</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-lg mb-3 text-red-600">Impact on Patient Care</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li>• Longer wait times for procedures and appointments</li>
                      <li>• Increased patient-to-staff ratios compromising care quality</li>
                      <li>• Higher readmission rates due to inadequate staffing</li>
                      <li>• Delayed discharge planning and patient flow issues</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-3 text-red-600">Impact on Healthcare Workers</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li>• Burnout from mandatory overtime and increased workload</li>
                      <li>• Higher stress levels leading to more resignations</li>
                      <li>• Reduced job satisfaction and career fulfillment</li>
                      <li>• Physical and mental health deterioration</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
              <Card className="hover-lift healthcare-shadow">
                <CardContent className="p-8 text-center">
                  <div className="p-4 bg-gradient-healthcare rounded-full inline-block mb-6">
                    <Target className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                  <p className="text-gray-600 leading-relaxed">
                    To solve the healthcare staffing challenge through technology that connects qualified 
                    professionals with facilities faster and more cost-effectively than ever before.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-lift healthcare-shadow">
                <CardContent className="p-8 text-center">
                  <div className="p-4 bg-gradient-mint rounded-full inline-block mb-6">
                    <Users className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                  <p className="text-gray-600 leading-relaxed">
                    A healthcare system where every facility can quickly access the qualified staff they need, 
                    ensuring optimal patient care and reducing burnout among healthcare workers.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-lift healthcare-shadow">
                <CardContent className="p-8 text-center">
                  <div className="p-4 bg-healthcare-navy rounded-full inline-block mb-6">
                    <Award className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Our Values</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Transparency in pricing, innovation in technology, and dedication to improving 
                    both patient outcomes and healthcare worker satisfaction.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Solution Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Why Traditional Recruitment Falls Short in Healthcare
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <Card className="hover-lift healthcare-shadow border-l-4 border-l-red-500">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold mb-4 text-red-600">The Traditional Way</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-red-500 mr-2">×</span>
                      15-30% placement fees drain facility budgets
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-500 mr-2">×</span>
                      4-8 week hiring process leaves positions vacant
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-500 mr-2">×</span>
                      Limited candidate pools miss qualified professionals
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-500 mr-2">×</span>
                      Manual processes slow down urgent hiring needs
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="hover-lift healthcare-shadow border-l-4 border-l-green-500">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold mb-4 text-green-600">The Talent Cure Solution</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      1-3 week hiring through AI-powered matching
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      Access to 8+ job portals plus NPI/Non-NPI databases
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      Automated workflows for immediate candidate sourcing
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Company Story Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Why We Built Talent Cure
            </h2>
            
            <Card className="hover-lift healthcare-shadow">
              <CardContent className="p-8">
                <div className="text-center">
                  <div className="w-24 h-24 bg-gradient-healthcare rounded-full flex items-center justify-center mx-auto mb-6">
                    <Users className="h-12 w-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-6">Founded to Address a Challenge</h3>
                  <div className="text-left space-y-6">
                    <p className="text-gray-600 leading-relaxed">
                      Healthcare facilities across the United States are struggling with unprecedented staffing challenges. 
                      With 3.2 million healthcare workers needed by 2026 and traditional recruitment methods failing to keep pace, 
                      something had to change.
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                      We recognized that the problem wasn't just about finding candidates—it was about accessing the right talent 
                      from multiple sources quickly and affordably. Traditional staffing agencies with their 15-30% fees and 
                      lengthy processes were making the challenge worse, not better.
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                      Talent Cure was built specifically to solve these problems through technology. Our platform aggregates 
                      candidates from multiple job portals, leverages both NPI and Non-NPI healthcare databases, and uses 
                      AI to match candidates to positions in days, not weeks—all at a fraction of traditional costs.
                    </p>
                    <p className="text-gray-600 leading-relaxed font-semibold">
                      We're not just another recruitment platform. We're a solution to the healthcare staffing challenge, 
                      designed by people who understand that every day a position remains unfilled affects patient care.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Client Status Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-8">Ready to Solve the Staffing Challenge</h2>
            <Card className="healthcare-shadow">
              <CardContent className="p-8">
                <div className="p-4 bg-gradient-healthcare rounded-full inline-block mb-6">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <p className="text-lg text-gray-600 leading-relaxed">
                  We are actively building partnerships with healthcare facilities who recognize that the traditional 
                  approach to staffing isn't working. Our platform is ready to help solve the staffing challenge with 
                  immediate access to qualified candidates at unprecedented cost savings.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-8">Partner With Us</h2>
            <Card className="healthcare-shadow">
              <CardContent className="p-8">
                <div className="space-y-4">
                  <div className="flex items-center justify-center space-x-3">
                    <MapPin className="h-5 w-5 text-primary" />
                    <span className="text-gray-700">8 The Green, Ste A, Dover, DE 19901</span>
                  </div>
                  <div className="flex items-center justify-center space-x-3">
                    <Mail className="h-5 w-5 text-primary" />
                    <span className="text-gray-700">contact@talentcure.com</span>
                  </div>
                  <div className="flex items-center justify-center space-x-3">
                    <Phone className="h-5 w-5 text-primary" />
                    <span className="text-gray-700">(302) 555-0123</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
