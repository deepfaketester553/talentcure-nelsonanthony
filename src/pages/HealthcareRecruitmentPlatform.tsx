
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroPlatformSection from "@/components/healthcare-platform/HeroPlatformSection";
import AIEngineSection from "@/components/healthcare-platform/AIEngineSection";
import PlatformFeaturesSection from "@/components/healthcare-platform/PlatformFeaturesSection";
import HealthcareRolesSection from "@/components/healthcare-platform/HealthcareRolesSection";
import PlatformCTASection from "@/components/healthcare-platform/PlatformCTASection";

const HealthcareRecruitmentPlatform = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroPlatformSection />
      <AIEngineSection />
      <PlatformFeaturesSection />
      <HealthcareRolesSection />
      <PlatformCTASection />
      <Footer />
    </div>
  );
};

export default HealthcareRecruitmentPlatform;
