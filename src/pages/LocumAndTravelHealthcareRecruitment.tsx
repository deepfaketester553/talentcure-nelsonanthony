
import { Link } from "react-router-dom";
import { ArrowRight, Plane, Calendar, MapPin, Clock, DollarSign, Shield, Users, CheckCircle, Target, Briefcase, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PoweredByCura from "@/components/branding/PoweredByCura";

const LocumAndTravelHealthcareRecruitment = () => {
  const travelRoles = [
    {
      icon: Users,
      title: "Travel Nurses",
      description: "RNs, LPNs, and specialty nurses for 13-week assignments nationwide",
      assignments: "13-52 week contracts"
    },
    {
      icon: Briefcase,
      title: "Locum Tenens Physicians",
      description: "Board-certified doctors for temporary and permanent placements",
      assignments: "1 week to 1+ year"
    },
    {
      icon: Target,
      title: "Travel Allied Health",
      description: "Physical therapists, radiology techs, and respiratory therapists",
      assignments: "8-26 week assignments"
    },
    {
      icon: Star,
      title: "Per Diem Staff",
      description: "PRN and per diem healthcare professionals for flexible scheduling",
      assignments: "Daily to weekly shifts"
    }
  ];

  const specialties = [
    "ICU Travel Nurses",
    "Emergency Medicine Physicians",
    "OR Travel Nurses",
    "Radiology Locum Tenens",
    "Travel Physical Therapists",
    "Locum Psychiatrists",
    "NICU Travel Nurses",
    "Anesthesiology Locums",
    "Travel Respiratory Therapists",
    "Cardiology Locum Tenens",
    "Med-Surg Travel Nurses",
    "Travel Pharmacists"
  ];

  const benefits = [
    {
      icon: Clock,
      title: "Urgent Placement Speed",
      description: "Fill critical staffing gaps within 48-72 hours with our rapid response locum and travel healthcare recruitment."
    },
    {
      icon: Shield,
      title: "Verified Travel Credentials",
      description: "Complete credentialing verification including multi-state licenses, Joint Commission requirements, and hospital privileges."
    },
    {
      icon: MapPin,
      title: "Nationwide Coverage",
      description: "Access to travel healthcare professionals across all 50 states with compact license verification and state-specific requirements."
    },
    {
      icon: DollarSign,
      title: "Competitive Rates",
      description: "Transparent pricing with no hidden fees - 15% lower than traditional locum tenens and travel nursing agencies."
    }
  ];

  const urgentNeeds = [
    "Emergency Department Coverage",
    "ICU Staffing Shortages",
    "Surgical Suite Support",
    "Weekend Coverage",
    "Holiday Staffing",
    "Maternity Leave Coverage",
    "Seasonal Demand Spikes",
    "New Unit Openings"
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-blue-50 to-teal-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Locum Tenens & Travel Healthcare{" "}
              <span className="gradient-text">Recruitment Platform</span>
            </h1>
            <div className="flex justify-center mb-6">
              <PoweredByCura variant="light" size="md" />
            </div>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Fill urgent roles with verified locum tenens doctors and travel nurses — faster, smarter hiring with TalentCure. 
              Connect with top travel healthcare professionals for temporary and contract positions nationwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/book-demo">
                <Button size="lg" className="bg-gradient-healthcare hover:opacity-90 text-lg px-8 py-4">
                  Find Travel Healthcare Staff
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

      {/* Travel Roles */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Travel Healthcare Professionals We Recruit
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive locum tenens and travel healthcare recruitment for urgent staffing needs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {travelRoles.map((role, index) => (
              <Card key={index} className="hover-lift healthcare-shadow">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-gradient-healthcare rounded-lg flex-shrink-0">
                      <role.icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-xl font-semibold">{role.title}</h3>
                        <span className="text-sm font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded">
                          {role.assignments}
                        </span>
                      </div>
                      <p className="text-gray-600 leading-relaxed">{role.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Urgent Needs */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Urgent Healthcare Staffing Solutions
            </h2>
            <p className="text-xl text-gray-600">
              Rapid deployment of travel healthcare professionals for critical coverage needs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {urgentNeeds.map((need, index) => (
              <div key={index} className="flex items-center space-x-3 p-4 bg-white rounded-lg shadow-sm border-l-4 border-red-500">
                <Clock className="h-5 w-5 text-red-500 flex-shrink-0" />
                <span className="text-gray-700 font-medium">{need}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialties */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Travel Healthcare Specialties
            </h2>
            <p className="text-xl text-gray-600">
              Specialized locum tenens and travel nursing across all major healthcare disciplines
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {specialties.map((specialty, index) => (
              <div key={index} className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <Plane className="h-5 w-5 text-blue-500 flex-shrink-0" />
                <span className="text-gray-700 font-medium">{specialty}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Why Choose TalentCure for Travel Healthcare Recruitment?
            </h2>
            <p className="text-xl text-gray-600 mb-4">
              Specialized platform for urgent healthcare staffing and travel assignments
            </p>
            <PoweredByCura variant="light" size="md" className="justify-center" />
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

      {/* CTA Section */}
      <section className="py-20 bg-gradient-healthcare">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Fill Your Urgent Healthcare Staffing Needs Today
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Connect with verified travel nurses and locum tenens physicians ready for immediate deployment. Available 24/7 for urgent placements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/book-demo">
                <Button size="lg" variant="secondary" className="text-lg px-8 py-4">
                  Schedule Urgent Staffing Call
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="text-lg px-8 py-4 text-white border-white hover:bg-white hover:text-primary">
                  Explore Platform Features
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

export default LocumAndTravelHealthcareRecruitment;
