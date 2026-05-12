
import healthcareIcons from "@/assets/healthcare-isometric-icons.jpg";

const StatsSection = () => {
  const stats = [
    { 
      number: "9,000,000+", 
      label: "Licensed Professionals", 
      description: "Verified healthcare professionals ready to hire"
    },
    { 
      number: "50+", 
      label: "Specialties Covered", 
      description: "From nurses to surgeons, all specialties included"
    },
    { 
      number: "70%", 
      label: "Faster Than Traditional", 
      description: "Reduce time-to-hire with smart matching"
    },
    { 
      number: "100%", 
      label: "License Verification", 
      description: "Automated verification across all 50 states"
    }
  ];

  return (
    <section className="py-24 bg-gradient-healthcare-soft relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-healthcare-accent/5 to-healthcare-secondary/5"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-healthcare-primary">
            Trusted by Healthcare{" "}
            <span className="text-healthcare-accent">Organizations</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Connect with verified professionals instantly and accelerate your hiring process.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="group animate-fade-in"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="card-isometric text-center h-full">
                <div className="space-y-4">
                  <h4 className="text-4xl lg:text-5xl font-bold text-healthcare-primary mb-2">
                    {stat.number}
                  </h4>
                  
                  <h5 className="text-lg font-semibold text-foreground">
                    {stat.label}
                  </h5>
                  
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {stat.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Trust indicators */}
        <div className="mt-16 flex flex-wrap justify-center items-center gap-8 pt-8 border-t border-healthcare-accent/10">
          <div className="text-sm text-muted-foreground">
            HIPAA Compliant
          </div>
          <div className="text-sm text-muted-foreground">
            SOC 2 Certified
          </div>
          <div className="text-sm text-muted-foreground">
            Industry Leading
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
