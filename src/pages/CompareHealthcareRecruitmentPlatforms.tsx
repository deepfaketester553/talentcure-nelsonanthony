
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ComparisonHero from "@/components/compare-platforms/ComparisonHero";
import ComparisonTable from "@/components/compare-platforms/ComparisonTable";
import DetailedPlatformAnalysis from "@/components/compare-platforms/DetailedPlatformAnalysis";
import FeatureChecklist from "@/components/compare-platforms/FeatureChecklist";
import WhyChooseTalentCure from "@/components/compare-platforms/WhyChooseTalentCure";
import ComparisonCTA from "@/components/compare-platforms/ComparisonCTA";
import CuraFloatingWidget from "@/components/branding/CuraFloatingWidget";

const CompareHealthcareRecruitmentPlatforms = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <ComparisonHero />
      <ComparisonTable />
      <DetailedPlatformAnalysis />
      <FeatureChecklist />
      <WhyChooseTalentCure />
      <ComparisonCTA />
      <Footer />
      
      {/* Floating Cura Widget */}
      <CuraFloatingWidget />
    </div>
  );
};

export default CompareHealthcareRecruitmentPlatforms;
