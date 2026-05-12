
import { DollarSign, Clock, Users, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import PoweredByCura from "@/components/branding/PoweredByCura";

const BenefitsGrid = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Why AI Recruiting Platforms Are the Future
          </h2>
          <p className="text-xl text-gray-600 mb-4">
            See the measurable advantages of AI-powered healthcare recruitment
          </p>
          <PoweredByCura variant="light" size="md" className="justify-center" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Card className="text-center hover-lift healthcare-shadow">
            <CardContent className="p-6">
              <div className="inline-flex p-4 bg-green-100 rounded-full mb-4">
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold mb-2">60% Cost Savings</h3>
              <p className="text-gray-600 mb-3">Reduce recruiting costs with automated AI screening</p>
              <PoweredByCura variant="light" size="sm" className="justify-center" />
            </CardContent>
          </Card>

          <Card className="text-center hover-lift healthcare-shadow">
            <CardContent className="p-6">
              <div className="inline-flex p-4 bg-blue-100 rounded-full mb-4">
                <Clock className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold mb-2">70% Faster</h3>
              <p className="text-gray-600 mb-3">Hire healthcare professionals in days, not weeks</p>
              <PoweredByCura variant="light" size="sm" className="justify-center" />
            </CardContent>
          </Card>

          <Card className="text-center hover-lift healthcare-shadow">
            <CardContent className="p-6">
              <div className="inline-flex p-4 bg-purple-100 rounded-full mb-4">
                <Users className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold mb-2">5x Better Quality</h3>
              <p className="text-gray-600 mb-3">AI-powered matching improves candidate fit</p>
              <PoweredByCura variant="light" size="sm" className="justify-center" />
            </CardContent>
          </Card>

          <Card className="text-center hover-lift healthcare-shadow">
            <CardContent className="p-6">
              <div className="inline-flex p-4 bg-orange-100 rounded-full mb-4">
                <TrendingUp className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold mb-2">90% Efficiency</h3>
              <p className="text-gray-600">Automate repetitive recruiting tasks</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default BenefitsGrid;
