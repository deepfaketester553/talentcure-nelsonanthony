
import { Clock, DollarSign, Users, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const BenefitsSection = () => {
  const benefits = [
    {
      icon: Clock,
      title: "Hire faster",
      description: "Most of our clients fill positions in 1-3 weeks instead of the usual 2-3 months",
      stat: "1-3 weeks avg"
    },
    {
      icon: DollarSign,
      title: "Pay way less",
      description: "No 20% placement fees. Just a flat monthly rate that won't make your CFO cry",
      stat: "Flat pricing"
    },
    {
      icon: Users,
      title: "More real candidates",
      description: "We tap into databases that most recruiters don't, so you're not seeing the same 10 people everyone else is",
      stat: "10K+ pros"
    },
    {
      icon: Shield,
      title: "Actually verified",
      description: "Every license is checked. No fake credentials, no surprises on day one",
      stat: "100% verified"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Why people choose us
          </h2>
          <p className="text-xl text-gray-600">
            Here's what you actually get when you use TalentCure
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
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl font-semibold">{benefit.title}</h3>
                      <span className="text-sm font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded">
                        {benefit.stat}
                      </span>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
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

export default BenefitsSection;
