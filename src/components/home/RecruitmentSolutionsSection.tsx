
import { Link } from "react-router-dom";
import { Stethoscope, Users, Heart, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const RecruitmentSolutionsSection = () => {
  const solutions = [
    {
      icon: Stethoscope,
      title: "Nurse Recruitment",
      description: "RNs, LPNs, and specialized nursing roles",
      href: "/hire-nurses",
      color: "bg-primary/10 text-primary"
    },
    {
      icon: Heart,
      title: "Physician Recruitment", 
      description: "Doctors, specialists, and medical professionals",
      href: "/hire-doctors",
      color: "bg-secondary/10 text-secondary"
    },
    {
      icon: Users,
      title: "Allied Health Recruitment",
      description: "Therapists, technologists, and support staff",
      href: "/allied-health-recruitment-usa",
      color: "bg-accent/10 text-accent"
    },
    {
      icon: Users,
      title: "Travel Healthcare",
      description: "Locum tenens and travel healthcare professionals",
      href: "/locum-and-travel-healthcare-recruitment",
      color: "bg-muted/80 text-muted-foreground"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Healthcare Recruitment Solutions
          </h2>
          <p className="text-xl text-gray-600">
            Specialized recruitment tools for every healthcare role and setting
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {solutions.map((solution, index) => (
            <Card key={index} className="hover-lift healthcare-shadow group cursor-pointer">
              <Link to={solution.href}>
                <CardContent className="p-8 text-center">
                  <div className={`p-4 ${solution.color} rounded-full inline-flex mb-6 group-hover:scale-110 transition-transform`}>
                    <solution.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 group-hover:text-primary transition-colors">
                    {solution.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-4">{solution.description}</p>
                  <div className="flex items-center justify-center text-primary font-medium group-hover:text-primary-dark transition-colors">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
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

export default RecruitmentSolutionsSection;
