
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import ProblemSection from "@/components/home/ProblemSection";
import SolutionSection from "@/components/home/SolutionSection";
import HowItWorksSection from "@/components/home/HowItWorksSection";
import FinalCTASection from "@/components/home/FinalCTASection";
import CuraFloatingWidget from "@/components/branding/CuraFloatingWidget";
import SEOHead from "@/components/SEOHead";
import SEOOptimizer from "@/components/SEOOptimizer";
import SEOContentOptimizer from "@/components/SEOContentOptimizer";
import { getOrganizationSchema, getServiceSchema, getSoftwareApplicationSchema, getFAQPageSchema, getWebPageSchema, getLocalBusinessSchema, getBreadcrumbSchema, getHowToSchema, getVideoObjectSchema, getReviewSchema } from "@/utils/structuredData";

const Index = () => {
  const { user, loading } = useAuth();

  // Redirect authenticated users to dashboard
  useEffect(() => {
    if (!loading && user) {
      console.log('Authenticated user detected on homepage, redirecting to dashboard');
      window.location.replace('/dashboard');
    }
  }, [user, loading]);

  // Comprehensive FAQ data for SEO
  const faqData = [
    {
      question: "How does AI-powered healthcare recruitment work?",
      answer: "Our AI technology analyzes candidate profiles, license verification, experience, and specializations to match them with job requirements. The system automatically verifies credentials and ranks candidates based on compatibility with your specific needs."
    },
    {
      question: "Can I hire nurses and physicians through TalentCure?",
      answer: "Yes, TalentCure provides access to over 9 million licensed healthcare professionals including registered nurses, physicians, allied health professionals, and locum tenens staff across all 50 states in the United States."
    },
    {
      question: "How much faster is TalentCure compared to traditional recruitment?",
      answer: "Healthcare facilities using TalentCure report 70% faster hiring times compared to traditional job boards and recruitment agencies. Our AI matching reduces the time from job posting to candidate selection from months to days."
    },
    {
      question: "Is license verification included in the platform?",
      answer: "Yes, all healthcare professional profiles include automated license verification across all U.S. states. We verify nursing licenses, physician credentials, DEA numbers, and other certifications to ensure compliance."
    },
    {
      question: "What types of healthcare facilities use TalentCure?",
      answer: "TalentCure serves hospitals, clinics, nursing homes, home health agencies, urgent care centers, and other healthcare facilities of all sizes across the United States seeking to hire qualified medical professionals."
    }
  ];

  const breadcrumbs = [
    { name: "Home", url: "https://www.talentcure.com/" }
  ];

  const images = [
    { 
      src: "https://www.talentcure.com/og-image.png", 
      alt: "TalentCure AI Healthcare Recruitment Platform",
      caption: "AI-powered healthcare recruitment platform for hiring medical professionals"
    }
  ];
  const structuredData = [
    getOrganizationSchema(),
    getServiceSchema(),
    getSoftwareApplicationSchema(),
    getFAQPageSchema(),
    getLocalBusinessSchema(),
    getHowToSchema(),
    getVideoObjectSchema(),
    getReviewSchema(),
    getWebPageSchema(
      "AI Healthcare Recruitment Platform | Hire Nurses & Doctors 70% Faster",
      "Transform healthcare recruitment with TalentCure's AI platform. Hire verified nurses, physicians & allied health professionals 70% faster in the U.S.",
      "https://www.talentcure.com/"
    ),
    getBreadcrumbSchema([
      { name: "Home", url: "https://www.talentcure.com/" }
    ]),
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "TalentCure",
      "url": "https://www.talentcure.com/",
      "description": "AI-powered healthcare recruitment platform for hiring medical professionals in the United States",
      "inLanguage": "en-US",
      "publisher": {
        "@type": "Organization",
        "name": "TalentCure"
      },
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://www.talentcure.com/search?q={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    }
  ];

  // Show loading state while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Don't render the homepage if user is authenticated (will redirect)
  if (user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-white">
      <SEOContentOptimizer />
      <SEOOptimizer 
        pageType="home"
        breadcrumbs={breadcrumbs}
        faqData={faqData}
        images={images}
      />
      <SEOHead
        title="AI Healthcare Recruitment Platform | Hire Nurses & Doctors 70% Faster"
        description="Transform healthcare recruitment with TalentCure's AI platform. Hire verified nurses, physicians & allied health professionals 70% faster in the U.S."
        keywords="healthcare recruitment platform, AI recruiting, hire nurses, hire physicians, medical staffing, applicant tracking system, healthcare jobs"
        canonicalUrl="https://www.talentcure.com/"
        ogImage="https://www.talentcure.com/og-image.png"
        ogType="website"
        structuredData={structuredData}
        author="TalentCure"
        locale="en_US"
      />
      
      <Header />
      
      <main role="main" itemScope itemType="https://schema.org/WebPage">
        <HeroSection />
        <StatsSection />
        <ProblemSection />
        <SolutionSection />
        <HowItWorksSection />
        <FinalCTASection />
      </main>
      
      <Footer />
      
      {/* Floating Cura Widget */}
      <CuraFloatingWidget />
    </div>
  );
};

export default Index;
