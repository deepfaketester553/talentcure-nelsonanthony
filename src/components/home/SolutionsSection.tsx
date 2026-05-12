
import { Brain, Shield, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const SolutionsSection = () => {
  const solutions = [
    {
      icon: Brain,
      title: "AI-Powered Matching",
      description: "Let our algorithm instantly match your jobs to verified candidates with the right credentials, licenses, and experience."
    },
    {
      icon: Shield,
      title: "Credential Verification",
      description: "Each profile is backed by official license data and regulatory records to ensure compliance and trust."
    },
    {
      icon: Zap,
      title: "Automated Outreach",
      description: "Our system engages the right candidates on your behalf — even while you sleep."
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Built to Speed Up Healthcare Hiring
          </h2>
          <p className="text-xl text-gray-600">
            Whether you're hiring a nurse, therapist, or technician — our AI brings you qualified candidates the moment you post a job. No waiting, no digging.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {solutions.map((solution, index) => (
            <Card key={index} className="hover-lift healthcare-shadow">
              <CardContent className="p-8 text-center">
                <div className="inline-flex p-4 bg-gradient-healthcare rounded-lg mb-6">
                  <solution.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-4">{solution.title}</h3>
                <p className="text-gray-600 leading-relaxed">{solution.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;
