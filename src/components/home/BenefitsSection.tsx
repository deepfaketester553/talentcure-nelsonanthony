import { Card, CardContent } from "@/components/ui/card";

const BenefitsSection = () => {
  const benefits = [
    {
      title: "Instant Talent Matching",
      description: "Fill shifts and build rosters with precision — no more waiting weeks for the right candidates to apply."
    },
    {
      title: "Regulatory Compliance",
      description: "Every candidate comes pre-verified with current licenses and certifications, ensuring full regulatory alignment."
    },
    {
      title: "Scalable Team Building",
      description: "Whether you need one specialist or an entire department, our platform scales with your hiring needs."
    },
    {
      title: "Precision Hiring",
      description: "Advanced algorithms ensure you only see candidates who match your exact requirements and facility standards."
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Build Your Workforce with Confidence
          </h2>
          <p className="text-xl text-gray-600">
            Healthcare staffing doesn't have to be slow or uncertain. TalentCure helps you fill shifts, build rosters, and scale your team with precision and ease.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => (
            <Card key={index} className="hover-lift healthcare-shadow">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
