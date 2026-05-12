
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Sparkles, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const FinalCTASection = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-healthcare-primary to-healthcare-support relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-healthcare-primary/90 to-healthcare-support/90"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        <div className="max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/20 text-white px-6 py-3 rounded-full text-sm font-semibold mb-8">
            <Sparkles className="h-4 w-4" />
            Ready to Transform Your Hiring?
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 leading-tight">
            Stop wasting time on{" "}
            <span className="text-white/70">outdated job boards</span>
          </h2>
          
          <p className="text-2xl text-white/90 mb-12 leading-relaxed max-w-3xl mx-auto">
            Join healthcare facilities who've already made the switch to faster, smarter hiring with AI-powered recruitment.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <Link to="/register">
              <Button variant="secondary" size="xl" className="group bg-white text-healthcare-primary hover:bg-white/90 shadow-2xl">
                <Zap className="mr-2 h-6 w-6" />
                Get started free
                <ArrowRight className="ml-2 h-6 w-6 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="xl" variant="outline" className="text-white border-white/30 hover:bg-white/10 shadow-2xl backdrop-blur-sm">
                <Calendar className="mr-2 h-6 w-6" />
                Schedule a demo
              </Button>
            </Link>
          </div>
          
          <div className="flex flex-wrap justify-center items-center gap-8 text-white/80">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <span>No setup fees</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <span>14-day free trial</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;
