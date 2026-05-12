
import { Link } from "react-router-dom";
import { ArrowRight, Search, Shield, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import platformImage from "@/assets/recruitment-platform-interface.jpg";

const SolutionSection = () => {
  const features = [
    {
      icon: Search,
      title: "Search that works",
      description: "Find people by location and specialty. No endless scrolling through bad matches.",
      gradient: "from-healthcare-accent to-healthcare-support",
      accent: "healthcare-accent"
    },
    {
      icon: Shield,
      title: "Real verification",
      description: "We check licenses across all 50 states. If they're expired or fake, you won't see them.",
      gradient: "from-healthcare-secondary to-healthcare-accent",
      accent: "healthcare-secondary"
    },
    {
      icon: Target,
      title: "Quick connects",
      description: "When you find someone good, reach out right away. No waiting around.",
      gradient: "from-healthcare-primary to-healthcare-secondary",
      accent: "healthcare-primary"
    }
  ];

  const candidates = [
    { 
      name: "Sarah M.", 
      role: "Registered Nurse", 
      location: "California", 
      years: "5+ years",
      specialty: "ICU Specialist",
      verified: true
    },
    { 
      name: "Mike R.", 
      role: "Physical Therapist", 
      location: "Texas", 
      years: "8+ years",
      specialty: "Sports Medicine",
      verified: true
    },
    { 
      name: "Jennifer L.", 
      role: "Medical Assistant", 
      location: "Florida", 
      years: "3+ years",
      specialty: "Pediatrics",
      verified: true
    }
  ];

  return (
    <section className="section-padding bg-background relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-healthcare-accent/3 via-transparent to-healthcare-secondary/3"></div>
      
      <div className="container mx-auto container-spacing relative">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-20 animate-fade-in">
            <h2 className="mb-6 text-healthcare-primary">
              How it{" "}
              <span className="text-healthcare-accent">actually works</span>
            </h2>
            
            <p className="text-body text-muted-foreground max-w-3xl mx-auto">
              Search, check licenses, and connect. That's it.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-10 mb-20">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="card-isometric text-center group" 
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`w-20 h-20 bg-gradient-to-br ${feature.gradient} rounded-3xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-2xl`}>
                  <feature.icon className="h-10 w-10 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold mb-4 text-healthcare-primary">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Platform Preview with Image */}
          <div className="grid lg:grid-cols-2 gap-16 items-center mt-20">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl animate-fade-in">
              <img 
                src={platformImage} 
                alt="Modern healthcare recruitment platform interface"
                className="w-full h-auto object-cover"
              />
            </div>

            <div className="space-y-8 animate-slide-up">
              <div>
                <h3 className="text-4xl font-bold mb-6 text-healthcare-primary">
                  Stop wasting time on{" "}
                  <span className="text-healthcare-accent">bad leads</span>
                </h3>
                <p className="text-body text-muted-foreground">
                  Every candidate you see is licensed and ready to work. No expired creds, no time wasters.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 bg-healthcare-accent rounded-full shadow-lg"></div>
                  <span className="text-muted-foreground">Real-time license verification</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 bg-healthcare-secondary rounded-full shadow-lg"></div>
                  <span className="text-muted-foreground">Smart location matching</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 bg-healthcare-support rounded-full shadow-lg"></div>
                  <span className="text-muted-foreground">Experience verification</span>
                </div>
              </div>

              <Link to="/register">
                <Button variant="gradient" size="lg" className="group">
                  Get started free
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
