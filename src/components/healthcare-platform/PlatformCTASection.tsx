
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const PlatformCTASection = () => {
  return (
    <section className="py-20 bg-gradient-healthcare">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Want to see how this works for your facility?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Book a quick demo and we'll show you exactly how we can help you hire faster.
          </p>
          <div className="flex justify-center">
            <Link to="/book-demo">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-4">
                Book Your Demo
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlatformCTASection;
