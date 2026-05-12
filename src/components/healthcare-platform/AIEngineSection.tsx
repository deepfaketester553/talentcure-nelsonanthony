
import { Card, CardContent } from "@/components/ui/card";

const AIEngineSection = () => {
  const aiCapabilities = [
    {
      title: "Intelligent Candidate Scoring",
      description: "Advanced AI analyzes 50+ data points including certifications, experience, and skill alignment to provide precise candidate rankings."
    },
    {
      title: "Smart Resume Parsing",
      description: "Advanced AI extracts and categorizes healthcare-specific information from resumes with 95% accuracy."
    },
    {
      title: "Predictive Matching",
      description: "Machine learning algorithms predict candidate success and job fit based on historical placement data."
    },
    {
      title: "Automated Screening",
      description: "AI-powered initial screening reduces manual review time by 80% while maintaining quality standards."
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Advanced Healthcare AI Engine
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Our proprietary AI engine is specifically designed for healthcare recruitment. 
            Built with deep learning algorithms trained on healthcare industry data, our AI understands the nuances 
            of medical roles, certifications, and skill requirements to deliver unmatched candidate matching precision.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {aiCapabilities.map((capability, index) => (
            <Card key={index} className="hover-lift healthcare-shadow border-l-4 border-l-blue-500">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-3">{capability.title}</h3>
                <p className="text-gray-600 leading-relaxed">{capability.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AIEngineSection;
