
import SEOHead from "@/components/SEOHead";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Clock, Users, Shield, TrendingUp, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { getOrganizationSchema, getServiceSchema } from "@/utils/structuredData";

const HireNurses = () => {
  const structuredData = [
    getOrganizationSchema(),
    getServiceSchema(),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Nurse Hiring Platform",
      "description": "AI-powered nurse recruitment and staffing platform for hospitals and clinics to hire certified RNs, CNAs, and nursing professionals",
      "provider": {
        "@type": "Organization",
        "name": "TalentCure"
      },
      "serviceType": "Nurse Recruitment",
      "areaServed": {
        "@type": "Country",
        "name": "United States"
      }
    }
  ];

  const benefits = [
    {
      icon: Clock,
      title: "Hire 70% Faster",
      description: "AI-powered matching finds qualified nurses in days, not weeks"
    },
    {
      icon: Shield,
      title: "Pre-Verified Credentials",
      description: "All nurses are licensed and background-checked before matching"
    },
    {
      icon: Users,
      title: "Large Talent Pool",
      description: "Access to 50,000+ credentialed nursing professionals"
    },
    {
      icon: TrendingUp,
      title: "95% Success Rate",
      description: "Most placements are successful long-term hires"
    }
  ];

  const nurseTypes = [
    "Registered Nurses (RN)",
    "Certified Nursing Assistants (CNA)",
    "Licensed Practical Nurses (LPN)",
    "Nurse Practitioners (NP)",
    "Critical Care Nurses",
    "Emergency Room Nurses",
    "Operating Room Nurses",
    "Travel Nurses"
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="Hire Qualified Nurses Fast | TalentCure"
        description="Need nurses for your clinic or hospital? TalentCure's AI-powered platform connects you with certified, experienced nurses. Start hiring in minutes."
        keywords="hire nurses fast, nurse staffing platform, find nurses USA, recruit registered nurses, nursing workforce USA"
        canonicalUrl="https://www.talentcure.com/hire-nurses"
        structuredData={structuredData}
      />
      
      <Header />
      <BreadcrumbNav items={[{ name: "Hire Nurses" }]} />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Find & Hire Top Nurses Fast
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Looking to hire certified nurses quickly? TalentCure's AI-powered platform instantly matches you with licensed RNs, CNAs, and nursing professionals. Whether you run a clinic or manage a hospital, our platform helps you fill nursing positions with precision and speed.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="text-lg px-8 py-4">
                  <Link to="/book-demo">Start Hiring Nurses</Link>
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
                Why Choose TalentCure for Nurse Hiring?
              </h2>
              <p className="text-xl text-gray-600">
                The fastest way to find qualified nursing staff for your healthcare facility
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

        {/* Nurse Types Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Types of Nurses You Can Hire
                </h2>
                <p className="text-xl text-gray-600">
                  Find the right nursing professionals for every department and specialty
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {nurseTypes.map((type, index) => (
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
                Ready to Hire Nurses Fast?
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Join 500+ healthcare facilities using TalentCure to build their nursing teams with confidence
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

export default HireNurses;
