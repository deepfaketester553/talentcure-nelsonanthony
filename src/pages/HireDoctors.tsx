
import SEOHead from "@/components/SEOHead";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Clock, Users, Shield, TrendingUp, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { getOrganizationSchema, getServiceSchema } from "@/utils/structuredData";

const HireDoctors = () => {
  const structuredData = [
    getOrganizationSchema(),
    getServiceSchema(),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Doctor Recruitment Platform",
      "description": "AI-powered physician recruitment and staffing platform for healthcare organizations to hire certified doctors and specialists",
      "provider": {
        "@type": "Organization",
        "name": "TalentCure"
      },
      "serviceType": "Physician Recruitment",
      "areaServed": {
        "@type": "Country",
        "name": "United States"
      }
    }
  ];

  const benefits = [
    {
      icon: Clock,
      title: "Faster Hiring",
      description: "Reduce physician recruitment time by 60% with AI-powered matching"
    },
    {
      icon: Shield,
      title: "Board-Certified Only",
      description: "All doctors are licensed, verified, and board-certified"
    },
    {
      icon: Users,
      title: "Specialist Network",
      description: "Access to doctors across all medical specialties and subspecialties"
    },
    {
      icon: TrendingUp,
      title: "Quality Matches",
      description: "AI-powered matching ensures better placements and retention"
    }
  ];

  const doctorTypes = [
    "General Physicians",
    "Emergency Medicine Doctors",
    "Surgeons (General & Specialized)",
    "Cardiologists",
    "Neurologists",
    "Pediatricians",
    "Psychiatrists",
    "Radiologists",
    "Anesthesiologists",
    "Dermatologists",
    "Orthopedic Surgeons",
    "Locum Tenens Physicians"
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="Hire Certified Doctors & Specialists | TalentCure"
        description="TalentCure's AI-powered platform helps healthcare organizations hire verified and experienced doctors across all specialties. Quickly match with qualified physicians."
        keywords="doctor recruitment platform, hire physicians USA, medical staffing solutions, physician hiring for hospitals"
        canonicalUrl="https://www.talentcure.com/hire-doctors"
        structuredData={structuredData}
      />
      
      <Header />
      <BreadcrumbNav items={[{ name: "Hire Doctors" }]} />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Find & Hire Qualified Doctors for Your Practice
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Whether you're looking for general physicians, surgeons, or specialists, TalentCure's AI-powered platform connects you with licensed, board-certified doctors nationwide. Instantly match with credentialed professionals ready to join your team.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="text-lg px-8 py-4">
                  <Link to="/book-demo">Start Hiring Doctors</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-lg px-8 py-4">
                  <Link to="/pricing">View Pricing</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Why Healthcare Organizations Choose TalentCure
              </h2>
              <p className="text-xl text-gray-600">
                The most efficient way to recruit qualified physicians and specialists
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <Card key={index} className="text-center hover-lift">
                  <CardContent className="p-6">
                    <div className="bg-primary/10 p-3 rounded-full inline-flex mb-4">
                      <benefit.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                    <p className="text-gray-600">{benefit.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Doctor Types Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Medical Specialties & Doctor Types
                </h2>
                <p className="text-xl text-gray-600">
                  Find board-certified physicians across all medical specialties
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {doctorTypes.map((type, index) => (
                  <div key={index} className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow-sm">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="font-medium">{type}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Hire Top Doctors?
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Join leading healthcare organizations using TalentCure for physician recruitment
              </p>
              <div className="flex items-center justify-center mb-8">
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="ml-2">5.0 out of 5 (47 reviews)</span>
              </div>
              <Button asChild size="lg" variant="secondary" className="text-lg px-8 py-4">
                <Link to="/book-demo">Get Started Today</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default HireDoctors;
