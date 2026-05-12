import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/healthcare-recruitment-hero.jpg";

const HeroSection = () => {
  return (
    <section className="section-padding bg-gradient-healthcare-soft" aria-label="Hero section">
      <div className="container mx-auto container-spacing">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            {/* Left Column - Content */}
            <div className="space-y-10">
              <header className="space-y-8">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
                  Stop waiting months to hire{" "}
                  <span className="text-healthcare-accent">healthcare staff</span>
                </h1>
                
                <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
                  We help you find nurses, doctors, therapists, and other healthcare pros who are actually licensed and ready to work. No fluff, just real candidates.
                </p>
              </header>
              
              <nav aria-label="Primary call-to-action buttons" className="flex flex-col sm:flex-row gap-6">
                <Link to="/register" aria-label="See how TalentCure works">
                  <Button variant="isometric" size="lg" className="group">
                    <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" aria-hidden="true" />
                    See how it works
                  </Button>
                </Link>
                <Link to="/contact" aria-label="Talk to our team">
                  <Button variant="outline" size="lg" className="group">
                    Talk to us
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </Button>
                </Link>
              </nav>

              {/* Trust indicators */}
              <div className="flex flex-wrap items-center gap-8 pt-6">
                <div className="text-sm text-muted-foreground">
                  ✓ No setup fees
                </div>
                <div className="text-sm text-muted-foreground">
                  ✓ Cancel anytime
                </div>
                <div className="text-sm text-muted-foreground">
                  ✓ 14-day trial
                </div>
              </div>
            </div>

            {/* Right Column - Healthcare Image */}
            <div className="lg:justify-self-end animate-slide-up">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src={heroImage} 
                  alt="Healthcare professionals collaborating in modern hospital"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-healthcare-primary/90 to-transparent p-8">
                  <div className="text-white">
                    <div className="text-4xl font-bold mb-2">9M+</div>
                    <div className="text-lg">Healthcare pros in our network</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
