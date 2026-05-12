
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const ForEmployersCTA = () => {
  return (
    <section className="py-20 bg-gradient-healthcare">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Healthcare Hiring?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join hundreds of healthcare employers who've already automated their medical recruitment with TalentCure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/book-demo">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-4">
                Book Your Demo Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/pricing">
              <Button size="lg" variant="outline" className="text-lg px-8 py-4 text-white border-white hover:bg-white hover:text-primary">
                View Pricing Plans
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ForEmployersCTA;
