import { Card, CardContent } from "@/components/ui/card";

const ProblemSection = () => {
  const problems = [
    {
      title: "Outdated job boards",
      description: "Most healthcare job sites haven't been updated since 2005. You're searching through expired listings and fake profiles."
    },
    {
      title: "Endless waiting",
      description: "Post a job, wait weeks for applications, then discover half the candidates aren't even licensed anymore."
    },
    {
      title: "Middleman madness",
      description: "Agencies charge 20-30% fees and still deliver candidates you could have found yourself."
    },
    {
      title: "Credential confusion",
      description: "Spending hours verifying licenses and certifications that should have been checked already."
    }
  ];

  return (
    <section className="py-24 bg-muted/30 relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-healthcare-accent/5 via-transparent to-healthcare-secondary/5"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-healthcare-primary">
            Why Healthcare Recruitment Is{" "}
            <span className="text-muted-foreground">Broken Today</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            The healthcare hiring process is stuck in the past, costing facilities time and money. 
            Healthcare employers across the United States face these common challenges when recruiting qualified medical professionals.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {problems.map((problem, index) => (
            <div 
              key={index} 
              className="group animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <Card className="border border-muted hover:border-healthcare-accent/30 shadow-sm hover:shadow-lg transition-all duration-300 bg-card h-full">
                <CardContent className="p-8">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-2 h-2 rounded-full bg-healthcare-accent"></div>
                      <h3 className="text-xl font-bold text-healthcare-primary">
                        {problem.title}
                      </h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {problem.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
        
        {/* Call to action */}
        <div className="mt-16 text-center">
          <p className="text-lg text-muted-foreground">
            TalentCure solves these problems with verified professionals and instant matching.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
