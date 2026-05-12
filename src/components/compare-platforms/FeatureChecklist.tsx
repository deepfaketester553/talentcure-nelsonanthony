
import { CheckCircle, Brain, Clock, DollarSign, Users, Shield, Database, Briefcase, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const FeatureChecklist = () => {
  const features = [
    {
      icon: Brain,
      title: "AI Healthcare Recruiting",
      description: "Advanced algorithms analyze candidate profiles and match them to your specific requirements automatically.",
      included: true
    },
    {
      icon: Database,
      title: "Multi-Source Talent Access",
      description: "Connect to 8+ major job portals and professional networks simultaneously for maximum reach.",
      included: true
    },
    {
      icon: Shield,
      title: "License & Credential Verification",
      description: "Automated verification of medical licenses, certifications, and professional credentials.",
      included: true
    },
    {
      icon: Clock,
      title: "Rapid Recruitment Timeline",
      description: "Streamlined process reduces time to hire from weeks to days for critical healthcare positions.",
      included: true
    },
    {
      icon: Briefcase,
      title: "Integrated ATS",
      description: "Complete applicant tracking system manages the entire recruitment workflow seamlessly.",
      included: true
    },
    {
      icon: TrendingUp,
      title: "Performance Analytics",
      description: "Detailed recruitment metrics and insights to optimize your healthcare hiring strategy.",
      included: true
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            TalentCure Feature Checklist
          </h2>
          <p className="text-xl text-gray-600">
            Essential features for modern healthcare recruitment automation software
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <Card key={index} className="hover-lift healthcare-shadow border-l-4 border-l-green-500">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-gradient-healthcare rounded-lg flex-shrink-0">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold">{feature.title}</h3>
                      <CheckCircle className="h-6 w-6 text-green-600" />
                    </div>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureChecklist;
