
import { Link } from "react-router-dom";
import { ArrowRight, Users, Stethoscope, Eye, Brain, Heart, Activity, CheckCircle, Award, Shield, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const AlliedHealthRecruitmentUSA = () => {
  const alliedHealthRoles = [
    {
      icon: Eye,
      title: "Radiology Technologists",
      description: "X-ray, CT, MRI, and ultrasound technologists with ARRT certification"
    },
    {
      icon: Activity,
      title: "Physical Therapists",
      description: "Licensed PTs and PTAs for rehabilitation and mobility therapy"
    },
    {
      icon: Brain,
      title: "Occupational Therapists",
      description: "OTs and OTAs specializing in activities of daily living"
    },
    {
      icon: Heart,
      title: "Respiratory Therapists",
      description: "RTs for pulmonary care and ventilator management"
    },
    {
      icon: Stethoscope,
      title: "Medical Laboratory Technicians",
      description: "MLTs and medical technologists for diagnostic testing"
    },
    {
      icon: Users,
      title: "Speech-Language Pathologists",
      description: "SLPs for communication and swallowing disorders"
    }
  ];

  const specializations = [
    "Diagnostic Medical Sonography",
    "Cardiovascular Technologists",
    "Nuclear Medicine Technologists",
    "Radiation Therapists",
    "Surgical Technologists",
    "Pharmacy Technicians",
    "Dental Hygienists",
    "Dietitians and Nutritionists",
    "Medical Assistants",
    "Phlebotomists",
    "EKG Technicians",
    "Opticians"
  ];

  const benefits = [
    {
      icon: Shield,
      title: "Verified Allied Health Credentials",
      description: "Automated verification of licenses, certifications, and continuing education requirements for all allied health professionals."
    },
    {
      icon: Clock,
      title: "Faster Allied Health Hiring",
      description: "Reduce time-to-hire for allied health positions from 6-10 weeks to 2-4 weeks with AI-powered candidate matching."
    },
    {
      icon: Award,
      title: "Specialty Certification Tracking",
      description: "Track ARRT, APTA, AOTA, and other allied health certifications with automatic renewal notifications."
    },
    {
      icon: Users,
      title: "Multi-Specialty Coverage",
      description: "One platform for all allied health recruitment needs across radiology, lab, therapy, and support services."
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
              Allied Health Recruitment Platform |{" "}
              <span className="gradient-text">Radiology, Lab, and Rehab Staff</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Find qualified allied health professionals including therapists, technologists, and lab staff quickly. 
              TalentCure's AI platform specializes in recruiting certified allied health workers across all specialties in the U.S.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/book-demo">
                <Button size="lg" className="bg-gradient-healthcare hover:opacity-90 text-lg px-8 py-4">
                  Find Allied Health Staff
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

      {/* Allied Health Roles */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Allied Health Professionals We Recruit
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive allied health recruitment across all major healthcare specialties
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {alliedHealthRoles.map((role, index) => (
              <Card key={index} className="hover-lift healthcare-shadow">
                <CardContent className="p-8 text-center">
                  <div className="p-4 bg-gradient-healthcare rounded-full inline-flex mb-6">
                    <role.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{role.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{role.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Specializations */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Allied Health Specializations We Cover
            </h2>
            <p className="text-xl text-gray-600">
              From diagnostic imaging to rehabilitation therapy, we recruit across all allied health disciplines
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {specializations.map((specialization, index) => (
              <div key={index} className="flex items-center space-x-3 p-4 bg-white rounded-lg shadow-sm">
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                <span className="text-gray-700 font-medium">{specialization}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Why Choose TalentCure for Allied Health Recruitment?
            </h2>
            <p className="text-xl text-gray-600">
              Specialized expertise in allied health credentialing and certification requirements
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

      {/* CTA Section */}
      <section className="py-20 bg-gradient-healthcare">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Start Recruiting Allied Health Professionals Today
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Join healthcare facilities nationwide using TalentCure to hire certified allied health staff faster and more efficiently.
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

export default AlliedHealthRecruitmentUSA;
