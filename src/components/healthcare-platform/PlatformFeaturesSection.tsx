
import { Brain, Users, Clock, DollarSign, Shield, Target } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const PlatformFeaturesSection = () => {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Healthcare Matching",
      description: "Our clinical recruitment software uses advanced AI algorithms to analyze healthcare skills, certifications, and experience, matching healthcare professionals with the right positions."
    },
    {
      icon: Users,
      title: "Multi-Source Talent Access",
      description: "Access verified nurses, physicians, and allied health professionals from 8+ job portals plus NPI and healthcare professional databases through our comprehensive talent network."
    },
    {
      icon: Clock,
      title: "Faster Healthcare Hiring with AI",
      description: "Reduce time-to-hire from 4-8 weeks to 1-3 weeks with automated candidate screening, intelligent ranking, and smart interview scheduling for medical positions."
    },
    {
      icon: DollarSign,
      title: "Cost-Effective Medical Recruitment",
      description: "Save significantly on recruitment costs with our transparent pricing compared to traditional healthcare recruitment agencies - powered by efficient AI automation."
    },
    {
      icon: Shield,
      title: "HIPAA-Compliant AI Platform",
      description: "Our healthcare recruitment platform meets all HIPAA requirements with end-to-end encryption and comprehensive security measures while maintaining AI-powered efficiency."
    },
    {
      icon: Target,
      title: "Specialized Healthcare AI Focus",
      description: "Built specifically for healthcare recruitment with deep understanding of medical licensing, certifications, and healthcare industry requirements through machine learning."
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Why Choose TalentCure Healthcare Recruitment Platform?
          </h2>
          <p className="text-xl text-gray-600 mb-4">
            Comprehensive clinical recruitment software designed specifically for healthcare hiring challenges
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="hover-lift healthcare-shadow">
              <CardContent className="p-8 text-center">
                <div className="p-4 bg-gradient-healthcare rounded-full inline-flex mb-6">
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlatformFeaturesSection;
