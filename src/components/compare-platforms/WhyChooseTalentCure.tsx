
import { DollarSign, Clock, Users } from "lucide-react";

const WhyChooseTalentCure = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Why Choose TalentCure for Healthcare Recruitment?
            </h2>
            <p className="text-xl text-gray-600">
              See the measurable advantages of our AI-powered healthcare hiring solution
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="inline-flex p-4 bg-green-100 rounded-full mb-4">
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Significant Savings</h3>
              <p className="text-gray-600">Save thousands with our transparent pricing vs traditional healthcare recruitment agencies</p>
            </div>
            <div className="p-6">
              <div className="inline-flex p-4 bg-blue-100 rounded-full mb-4">
                <Clock className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">50% Faster Hiring</h3>
              <p className="text-gray-600">Hire healthcare professionals in 1-3 weeks vs 4-8 weeks traditional timeline</p>
            </div>
            <div className="p-6">
              <div className="inline-flex p-4 bg-purple-100 rounded-full mb-4">
                <Users className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">10x Better Results</h3>
              <p className="text-gray-600">Access verified healthcare professionals from multiple sources with AI-powered matching</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseTalentCure;
