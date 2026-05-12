
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const ComparisonCTA = () => {
  return (
    <section className="py-20 bg-gradient-healthcare">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Curious how much faster you could hire?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Try it out and see for yourself. Most people are pretty surprised.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/book-demo">
              <Button size="lg" variant="secondary">
                Start Your AI Recruiting Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComparisonCTA;
