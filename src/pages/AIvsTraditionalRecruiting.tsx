
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import ComparisonHero from "@/components/ai-vs-traditional/ComparisonHero";
import ComparisonTable from "@/components/ai-vs-traditional/ComparisonTable";
import BenefitsGrid from "@/components/ai-vs-traditional/BenefitsGrid";
import ComparisonCTA from "@/components/ai-vs-traditional/ComparisonCTA";
import CuraFloatingWidget from "@/components/branding/CuraFloatingWidget";
import { getOrganizationSchema, getServiceSchema, getFAQPageSchema } from "@/utils/structuredData";

const AIvsTraditionalRecruiting = () => {
  const structuredData = [
    getOrganizationSchema(),
    getServiceSchema(),
    getFAQPageSchema()
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="AI Recruiting vs Traditional Recruiting | Complete Comparison 2024"
        description="Compare AI recruiting platforms vs traditional recruiting methods. See why AI-powered healthcare recruitment is 70% faster and costs 60% less than traditional agencies."
        keywords="AI recruiting vs traditional recruiting, AI recruiting platform comparison, automated recruiting vs manual recruiting, AI hiring technology benefits"
        canonicalUrl="https://www.talentcure.com/ai-vs-traditional-recruiting"
        structuredData={structuredData}
      />
      
      <Header />
      <BreadcrumbNav items={[{ name: "AI vs Traditional Recruiting" }]} />
      
      <ComparisonHero />
      <ComparisonTable />
      <BenefitsGrid />
      <ComparisonCTA />

      <Footer />
      
      {/* Floating Cura Widget */}
      <CuraFloatingWidget />
    </div>
  );
};

export default AIvsTraditionalRecruiting;
