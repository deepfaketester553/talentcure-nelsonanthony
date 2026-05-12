
import { Quote, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const TestimonialSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">
              What recruiters are saying
            </h2>
          </div>
          
          <Card className="border-0 shadow-xl bg-slate-50">
            <CardContent className="p-12">
              <div className="flex flex-col lg:flex-row items-center gap-8">
                {/* Quote */}
                <div className="flex-1">
                  <Quote className="h-12 w-12 text-primary mb-6" />
                  <blockquote className="text-xl text-gray-700 leading-relaxed mb-6 italic">
                    "We went from posting jobs and waiting 3 weeks for responses to finding qualified RNs in under an hour. 
                    The license verification alone saves us days of back-and-forth calls."
                  </blockquote>
                  
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  
                  <div>
                    <div className="font-semibold text-gray-900">Maria Rodriguez</div>
                    <div className="text-gray-600">Talent Director, Regional Medical Center</div>
                  </div>
                </div>
                
                {/* Image */}
                <div className="flex-shrink-0">
                  <img
                    src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face"
                    alt="Maria Rodriguez"
                    className="w-32 h-32 rounded-full object-cover shadow-lg"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
