
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const ForEmployersHero = () => {
  return (
    <section className="pt-20 pb-16 bg-gradient-to-br from-blue-50 to-teal-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Healthcare hiring{" "}
            <span className="gradient-text">doesn't have to suck</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            We get it — finding licensed healthcare staff is a pain. We've built a platform that actually helps you connect with 
            real, verified candidates without the usual headaches.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/book-demo">
              <Button size="lg" className="bg-gradient-healthcare hover:opacity-90 text-lg px-8 py-4">
                Schedule Your Demo
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/healthcare-recruitment-platform">
              <Button variant="outline" size="lg" className="text-lg px-8 py-4">
                Explore Platform Features
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ForEmployersHero;
