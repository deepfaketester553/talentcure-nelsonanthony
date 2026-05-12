


const HowItWorksSection = () => {
  const steps = [
    {
      number: "01",
      title: "Search by License & Location",
      description: "Tell us what role you need and where. Instantly see verified professionals in your area."
    },
    {
      number: "02",
      title: "Preview Candidates",
      description: "Review credentials, experience, and availability before connecting."
    },
    {
      number: "03",
      title: "Connect & Hire",
      description: "Get full profiles and contact info instantly. Start conversations in minutes."
    }
  ];

  return (
    <section className="py-24 bg-gradient-healthcare-soft relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-healthcare-accent/5 to-healthcare-secondary/5"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-healthcare-primary">
            How TalentCure{" "}
            <span className="text-healthcare-accent">Works</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From search to hire in minutes, not months.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="text-center relative group animate-fade-in"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              {/* Large step number */}
              <div className="text-7xl font-bold text-healthcare-accent mb-8 select-none">
                {step.number}
              </div>
              
              {/* Content */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-healthcare-primary">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {step.description}
                </p>
              </div>
              
              {/* Animated connector arrow (except for last item) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-24 left-full w-12 h-px bg-gradient-to-r from-healthcare-accent to-healthcare-secondary transform -translate-x-6 z-0">
                  <div className="absolute right-0 top-0 w-0 h-0 border-l-4 border-l-healthcare-secondary border-t-2 border-b-2 border-t-transparent border-b-transparent transform -translate-y-1/2"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
