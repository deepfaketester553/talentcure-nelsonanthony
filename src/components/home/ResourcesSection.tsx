
import { Link } from "react-router-dom";
import { FileCheck, TrendingUp, BarChart, Brain } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const ResourcesSection = () => {
  const resourcePages = [
    {
      icon: FileCheck,
      title: "How to Hire Healthcare Professionals in the U.S.",
      description: "Step-by-step guide to recruit nurses, physicians & allied staff faster",
      href: "/how-to-hire-healthcare-professionals-usa",
      color: "bg-indigo-100 text-indigo-600"
    },
    {
      icon: TrendingUp,
      title: "Compare Healthcare Recruitment Platforms",
      description: "See how TalentCure outperforms agencies and job boards",
      href: "/compare-healthcare-recruitment-platforms",
      color: "bg-emerald-100 text-emerald-600"
    },
    {
      icon: Brain,
      title: "AI vs Traditional Recruiting",
      description: "Complete comparison of AI recruiting vs traditional methods",
      href: "/ai-vs-traditional-recruiting",
      color: "bg-purple-100 text-purple-600"
    },
    {
      icon: BarChart,
      title: "Healthcare Staffing Trends 2024",
      description: "Latest trends and insights in healthcare workforce management",
      href: "/healthcare-staffing-trends-2024",
      color: "bg-orange-100 text-orange-600"
    }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Healthcare Recruitment Resources & Guides
          </h2>
          <p className="text-xl text-gray-600">
            Expert insights to help you hire healthcare professionals more effectively
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {resourcePages.map((resource, index) => (
            <Card key={index} className="hover-lift healthcare-shadow group cursor-pointer">
              <Link to={resource.href}>
                <CardContent className="p-8 text-center">
                  <div className={`p-4 ${resource.color} rounded-full inline-flex mb-6 group-hover:scale-110 transition-transform`}>
                    <resource.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 group-hover:text-primary transition-colors">
                    {resource.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-4">{resource.description}</p>
                  <div className="text-primary font-medium group-hover:text-primary-dark transition-colors">
                    Read Guide →
                  </div>
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResourcesSection;
