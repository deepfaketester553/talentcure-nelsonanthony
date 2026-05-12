
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const PricingCTA = () => {
  return (
    <section className="py-20 bg-gradient-healthcare">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Healthcare Hiring?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join leading healthcare facilities using TalentCure to hire faster, smarter, and more efficiently.
          </p>
          <div className="flex justify-center">
            <Link to="/book-demo">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-4">
                Book a Demo
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingCTA;
