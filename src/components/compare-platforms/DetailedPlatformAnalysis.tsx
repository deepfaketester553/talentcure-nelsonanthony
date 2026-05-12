
import { CheckCircle, X, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const DetailedPlatformAnalysis = () => {
  const platformTypes = [
    {
      type: "Traditional Healthcare Recruitment Agencies",
      pros: [
        "Personal relationship management",
        "Industry expertise",
        "Full-service support"
      ],
      cons: [
        "High placement fees (15-30%)",
        "Slow recruitment process",
        "Limited candidate pool",
        "No technology integration"
      ],
      cost: "$25,000-$85,000 per hire",
      timeline: "4-8 weeks average"
    },
    {
      type: "Healthcare Job Boards",
      pros: [
        "Wide candidate reach",
        "Cost-effective posting",
        "Brand visibility"
      ],
      cons: [
        "Manual screening required",
        "No quality filtering",
        "Time-intensive process",
        "Limited tracking capabilities"
      ],
      cost: "$500-$2,000/month + ads",
      timeline: "6-12 weeks average"
    },
    {
      type: "TalentCure Healthcare Recruitment Platform",
      pros: [
        "AI-powered candidate matching",
        "Multi-source talent access",
        "Integrated ATS and workflows",
        "Automated compliance checks",
        "Rapid deployment"
      ],
      cons: [
        "Requires platform training",
        "Technology-dependent"
      ],
      cost: "Transparent monthly pricing",
      timeline: "1-3 weeks average"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Detailed Platform Analysis
          </h2>
          <p className="text-xl text-gray-600">
            In-depth comparison of different healthcare recruitment solutions and their effectiveness
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {platformTypes.map((platform, index) => (
            <Card key={index} className={`hover-lift healthcare-shadow ${index === 2 ? 'border-2 border-blue-500 relative' : ''}`}>
              {index === 2 && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <div className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center">
                    <Star className="h-4 w-4 mr-1" />
                    Recommended
                  </div>
                </div>
              )}
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold mb-6 text-center">{platform.type}</h3>
                
                <div className="mb-6">
                  <h4 className="font-semibold text-green-700 mb-3 flex items-center">
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Advantages
                  </h4>
                  <ul className="space-y-2">
                    {platform.pros.map((pro, proIndex) => (
                      <li key={proIndex} className="text-sm text-gray-600 flex items-start">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        {pro}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-red-700 mb-3 flex items-center">
                    <X className="h-5 w-5 mr-2" />
                    Disadvantages
                  </h4>
                  <ul className="space-y-2">
                    {platform.cons.map((con, conIndex) => (
                      <li key={conIndex} className="text-sm text-gray-600 flex items-start">
                        <X className="h-4 w-4 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                        {con}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t pt-4">
                  <div className="text-sm text-gray-600 mb-2">
                    <strong>Cost:</strong> {platform.cost}
                  </div>
                  <div className="text-sm text-gray-600">
                    <strong>Timeline:</strong> {platform.timeline}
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

export default DetailedPlatformAnalysis;
