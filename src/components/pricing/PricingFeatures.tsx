
import { Users, Brain, Briefcase, HeadphonesIcon, Shield, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const PricingFeatures = () => {
  const features = [
    {
      icon: Users,
      title: "Verified Candidate Access",
      description: "Access to our database of pre-verified healthcare professionals with confirmed licenses and credentials"
    },
    {
      icon: Brain,
      title: "AI-Powered Matching",
      description: "Advanced AI algorithms that match candidates to your specific requirements and facility needs"
    },
    {
      icon: Briefcase,
      title: "Unlimited Job Posts",
      description: "Post as many positions as you need across multiple specialties and locations"
    },
    {
      icon: HeadphonesIcon,
      title: "Dedicated Onboarding Support",
      description: "Personal support team to help you get started and optimize your hiring process"
    },
    {
      icon: Shield,
      title: "Compliance Management",
      description: "Automated tracking of licenses, certifications, and compliance requirements"
    },
    {
      icon: Zap,
      title: "Fast Implementation",
      description: "Get up and running quickly with our streamlined setup process"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Everything You Need to Hire Healthcare Professionals
          </h2>
          <p className="text-xl text-gray-600">
            Our comprehensive platform includes all the tools and support you need for successful healthcare recruitment
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card key={index} className="hover-lift healthcare-shadow">
              <CardContent className="p-8 text-center">
                <div className="inline-flex p-4 bg-gradient-healthcare rounded-lg mb-6">
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingFeatures;
