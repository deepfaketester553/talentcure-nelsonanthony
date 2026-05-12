
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, Users, FileCheck, Shield, Clock, DollarSign, Brain, TrendingUp, Briefcase, Heart, AlertTriangle, Database } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CuraFloatingWidget from "@/components/branding/CuraFloatingWidget";

const HowToHireHealthcareProfessionalsUSA = () => {
  const challenges = [
    {
      icon: AlertTriangle,
      title: "Healthcare Worker Shortages",
      description: "The U.S. faces a projected shortage of 3.2 million healthcare workers by 2026, creating intense competition to hire healthcare professionals."
    },
    {
      icon: Clock,
      title: "Lengthy Recruitment Timelines",
      description: "Traditional healthcare recruitment takes 4-8 weeks, leaving critical positions unfilled and increasing workload on existing staff."
    },
    {
      icon: DollarSign,
      title: "High Recruitment Costs",
      description: "Healthcare recruitment agencies charge 15-30% placement fees, while internal hiring costs average $85,000+ per nurse."
    },
    {
      icon: Database,
      title: "Limited Talent Pool Access",
      description: "Relying on single sources means missing qualified candidates from multiple job portals and professional networks."
    }
  ];

  const steps = [
    {
      step: "1",
      title: "Define Your Healthcare Staffing Needs",
      description: "Identify specific roles, required certifications, experience levels, and staffing timeline. Consider full-time, part-time, travel, and locum positions.",
      details: [
        "Map current staffing gaps and future needs",
        "Define required licenses and certifications",
        "Set experience and skill requirements",
        "Determine compensation ranges"
      ]
    },
    {
      step: "2",
      title: "Verify Licensing and Compliance Requirements",
      description: "Ensure candidates meet state licensing requirements, HIPAA compliance, and facility-specific credentials before beginning recruitment.",
      details: [
        "Check state-specific licensing requirements",
        "Verify board certifications and specializations",
        "Confirm HIPAA training and compliance",
        "Review facility credentialing requirements"
      ]
    },
    {
      step: "3",
      title: "Source Healthcare Professionals Effectively",
      description: "Use multiple channels including job boards, professional networks, and healthcare recruitment platforms to reach qualified candidates.",
      details: [
        "Post on major healthcare job boards",
        "Leverage professional networks and referrals",
        "Use AI-powered healthcare recruitment platforms",
        "Partner with nursing schools and medical programs"
      ]
    },
    {
      step: "4",
      title: "Screen and Interview Candidates",
      description: "Implement structured screening processes to evaluate clinical skills, cultural fit, and communication abilities efficiently.",
      details: [
        "Conduct initial phone/video screenings",
        "Assess clinical knowledge and skills",
        "Evaluate cultural fit and team dynamics",
        "Check references and work history"
      ]
    },
    {
      step: "5",
      title: "Complete Background Checks and Onboarding",
      description: "Perform thorough background checks, verify credentials, and implement comprehensive onboarding for new healthcare hires.",
      details: [
        "Complete criminal background checks",
        "Verify education and work history",
        "Conduct drug screening and health clearance",
        "Implement facility-specific orientation"
      ]
    }
  ];

  const talentcureAdvantages = [
    {
      icon: Brain,
      title: "AI-Powered Healthcare Recruiting",
      description: "Our AI healthcare recruiting technology analyzes candidate profiles and matches them to your specific requirements, reducing screening time by 70%."
    },
    {
      icon: Database,
      title: "Multi-Source Talent Access",
      description: "Connect to 8+ job portals and professional networks simultaneously, accessing a larger pool of qualified healthcare professionals."
    },
    {
      icon: CheckCircle,
      title: "Automated Applicant Tracking System",
      description: "Streamlined ATS manages the entire recruitment process from job posting to hire, with automated candidate tracking and communication."
    },
    {
      icon: Shield,
      title: "Compliance and Verification",
      description: "Built-in license verification, background check integration, and HIPAA-compliant data handling ensure regulatory compliance."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-blue-50 to-teal-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              How to Hire Healthcare Professionals in the U.S.
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              A comprehensive step-by-step guide to recruit nurses, physicians, and allied staff faster using modern healthcare recruitment platforms and AI healthcare recruiting technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/book-demo">
                <Button size="lg" className="bg-gradient-healthcare hover:opacity-90 text-lg px-8 py-4">
                  Recruit Smarter Today
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/compare-healthcare-recruitment-platforms">
                <Button variant="outline" size="lg" className="text-lg px-8 py-4">
                  Compare Recruitment Platforms
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Challenges Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Challenges of U.S. Healthcare Recruitment
            </h2>
            <p className="text-xl text-gray-600">
              Understanding the key obstacles healthcare facilities face when trying to hire healthcare professionals in today's competitive market.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {challenges.map((challenge, index) => (
              <Card key={index} className="hover-lift healthcare-shadow border-l-4 border-l-red-400">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-red-100 rounded-lg flex-shrink-0">
                      <challenge.icon className="h-6 w-6 text-red-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-3 text-red-800">{challenge.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{challenge.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Step-by-Step Process */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Step-by-Step Process to Hire Healthcare Professionals
            </h2>
            <p className="text-xl text-gray-600">
              Follow this proven methodology to streamline your healthcare recruitment process and hire qualified medical staff efficiently.
            </p>
          </div>
          
          <div className="max-w-5xl mx-auto space-y-8">
            {steps.map((step, index) => (
              <Card key={index} className="hover-lift healthcare-shadow border-l-4 border-l-blue-500">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-6">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-gradient-healthcare rounded-full flex items-center justify-center text-white font-bold text-lg">
                        {step.step}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-semibold mb-4 text-gray-900">{step.title}</h3>
                      <p className="text-gray-600 mb-6 text-lg leading-relaxed">{step.description}</p>
                      <ul className="space-y-2">
                        {step.details.map((detail, detailIndex) => (
                          <li key={detailIndex} className="flex items-start space-x-3">
                            <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                            <span className="text-gray-700">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How TalentCure Simplifies */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              How TalentCure's AI & ATS Simplifies Healthcare Recruitment
            </h2>
            <p className="text-xl text-gray-600">
              Our healthcare recruitment platform automates and streamlines every step of the hiring process, making it faster and more efficient to hire healthcare professionals.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {talentcureAdvantages.map((advantage, index) => (
              <Card key={index} className="hover-lift healthcare-shadow border-l-4 border-l-green-500">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-gradient-healthcare rounded-lg flex-shrink-0">
                      <advantage.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-3">{advantage.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{advantage.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Comparison */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Traditional vs. AI-Powered Healthcare Recruitment
              </h2>
              <p className="text-xl text-gray-600">
                See how modern healthcare recruitment platforms outperform traditional methods
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="p-6">
                <div className="inline-flex p-4 bg-blue-100 rounded-full mb-4">
                  <Clock className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">50% Faster Hiring</h3>
                <p className="text-gray-600">1-3 weeks vs 4-8 weeks traditional timeline to hire healthcare professionals</p>
              </div>
              <div className="p-6">
                <div className="inline-flex p-4 bg-green-100 rounded-full mb-4">
                  <DollarSign className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">70% Cost Reduction</h3>
                <p className="text-gray-600">5% placement fee vs 15-30% charged by traditional healthcare recruitment agencies</p>
              </div>
              <div className="p-6">
                <div className="inline-flex p-4 bg-purple-100 rounded-full mb-4">
                  <Users className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">10x Talent Reach</h3>
                <p className="text-gray-600">Access multiple job portals and databases vs single-source recruitment</p>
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
              Ready to Hire Healthcare Professionals Faster?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Transform your healthcare recruitment process with TalentCure's AI-powered platform. Start hiring verified healthcare professionals in days, not weeks.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/book-demo">
                <Button size="lg" variant="secondary" className="text-lg px-8 py-4">
                  Recruit Smarter Today
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/healthcare-recruitment-platform">
                <Button size="lg" variant="outline" className="text-lg px-8 py-4 text-white border-white hover:bg-white hover:text-primary">
                  Explore Platform Features
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      
      {/* Floating Cura Widget */}
      <CuraFloatingWidget />
    </div>
  );
};

export default HowToHireHealthcareProfessionalsUSA;
