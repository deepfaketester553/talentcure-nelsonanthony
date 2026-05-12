
import { AlertTriangle, DollarSign, Clock, Database } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const ChallengesSection = () => {
  const problems = [
    {
      icon: AlertTriangle,
      title: "U.S. Healthcare Staff Shortages Challenge",
      description: "The U.S. healthcare system faces a projected shortage of 3.2 million healthcare workers by 2026, making it critical to hire healthcare professionals efficiently through modern recruitment platforms."
    },
    {
      icon: DollarSign,
      title: "High Medical Staff Recruitment Costs",
      description: "Traditional healthcare recruitment agencies charge 15-30% placement fees, while facilities spend $85,000+ on average to recruit a single nurse, straining healthcare hiring budgets."
    },
    {
      icon: Clock,
      title: "Lengthy Healthcare Hiring Process",
      description: "Healthcare recruitment takes 4-8 weeks on average, leaving critical nursing and clinical positions unfilled and increasing workload on existing medical staff."
    },
    {
      icon: Database,
      title: "Limited Healthcare Talent Pool Access",
      description: "Relying on single sources means missing qualified licensed medical professionals from multiple job portals and healthcare professional networks across the USA."
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Current Healthcare Recruitment Platform Challenges
          </h2>
          <p className="text-xl text-gray-600">
            How to recruit nurses in the USA and hire healthcare professionals more efficiently
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {problems.map((problem, index) => (
            <Card key={index} className="hover-lift healthcare-shadow animate-fade-in border-l-4 border-l-blue-400">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-blue-100 rounded-lg flex-shrink-0">
                    <problem.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3 text-blue-800">{problem.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{problem.description}</p>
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

export default ChallengesSection;
