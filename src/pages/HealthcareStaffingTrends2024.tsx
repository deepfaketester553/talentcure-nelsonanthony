
import { Link } from "react-router-dom";
import { ArrowRight, TrendingUp, Users, Brain, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import HealthcareRecruitingCostCalculator from "@/components/HealthcareRecruitingCostCalculator";

const HealthcareStaffingTrends2024 = () => {
  const trends = [
    {
      icon: Brain,
      title: "AI-Powered Recruiting Adoption",
      stat: "78% increase",
      description: "Healthcare facilities adopting AI recruiting platforms to combat staffing shortages and reduce hiring costs."
    },
    {
      icon: Users,
      title: "Healthcare Worker Shortage",
      stat: "3.2M shortage by 2026",
      description: "Projected shortage of nurses, physicians, and allied health professionals creating urgent need for efficient recruiting."
    },
    {
      icon: Clock,
      title: "Faster Hiring Expectations",
      stat: "50% reduction demanded",
      description: "Healthcare facilities demanding faster time-to-hire as patient needs increase and staffing gaps widen."
    },
    {
      icon: TrendingUp,
      title: "Remote Healthcare Hiring",
      stat: "65% growth",
      description: "Increase in remote healthcare positions and video-based hiring processes post-pandemic."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="Healthcare Staffing Trends 2024 | AI Recruiting & Nursing Shortage Solutions"
        description="Discover the latest healthcare staffing trends for 2024, including AI recruiting adoption, nursing shortage solutions, and how technology is transforming medical staff hiring."
        keywords="healthcare staffing trends 2024, nursing shortage solutions, AI recruiting healthcare, medical staff hiring trends, healthcare workforce crisis"
        canonicalUrl="https://www.talentcure.com/healthcare-staffing-trends-2024"
      />
      
      <Header />
      <BreadcrumbNav items={[{ name: "Healthcare Staffing Trends 2024" }]} />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-teal-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Healthcare Staffing Trends 2024: The Future of Medical Recruiting
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Explore how AI recruiting, remote hiring, and innovative staffing solutions are reshaping healthcare workforce management in 2024.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/book-demo">
                <Button size="lg" className="bg-gradient-healthcare hover:opacity-90">
                  See AI Recruiting in Action
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Key Trends */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Top Healthcare Staffing Trends Shaping 2024
            </h2>
            <p className="text-xl text-gray-600">
              Critical insights for healthcare leaders navigating the evolving workforce landscape
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {trends.map((trend, index) => (
              <Card key={index} className="hover-lift healthcare-shadow">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-gradient-healthcare rounded-lg flex-shrink-0">
                      <trend.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">{trend.title}</h3>
                      <div className="text-2xl font-bold text-primary mb-3">{trend.stat}</div>
                      <p className="text-gray-600 leading-relaxed">{trend.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Cost Calculator Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Calculate Your Healthcare Recruiting Savings
            </h2>
            <p className="text-xl text-gray-600">
              See how much you could save by adopting AI-powered recruiting technology
            </p>
          </div>
          
          <HealthcareRecruitingCostCalculator />
        </div>
      </section>

      {/* Action Items */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              How to Prepare Your Healthcare Facility for 2024 Staffing Challenges
            </h2>
            
            <div className="space-y-8">
              <div className="border-l-4 border-primary pl-6">
                <h3 className="text-xl font-semibold mb-2">Invest in AI Recruiting Technology</h3>
                <p className="text-gray-600">Implement AI-powered screening and matching to reduce time-to-hire by 50% and improve candidate quality.</p>
              </div>
              
              <div className="border-l-4 border-primary pl-6">
                <h3 className="text-xl font-semibold mb-2">Expand Remote Hiring Capabilities</h3>
                <p className="text-gray-600">Develop video interviewing and remote onboarding processes to access talent beyond your geographic area.</p>
              </div>
              
              <div className="border-l-4 border-primary pl-6">
                <h3 className="text-xl font-semibold mb-2">Focus on Retention Strategies</h3>
                <p className="text-gray-600">Implement data-driven retention programs to reduce turnover and decrease constant recruiting needs.</p>
              </div>
              
              <div className="border-l-4 border-primary pl-6">
                <h3 className="text-xl font-semibold mb-2">Build Talent Pipeline Programs</h3>
                <p className="text-gray-600">Create partnerships with nursing schools and medical programs to develop future talent pipelines.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-healthcare">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Stay Ahead of Healthcare Staffing Trends
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Join forward-thinking healthcare facilities using TalentCure's AI recruiting platform to solve staffing challenges.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/book-demo">
                <Button size="lg" variant="secondary">
                  Schedule a Demo
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/healthcare-recruitment-platform">
                <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HealthcareStaffingTrends2024;
