
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ForEmployersHero from "@/components/for-employers/ForEmployersHero";
import BenefitsSection from "@/components/for-employers/BenefitsSection";
import FacilityTypesSection from "@/components/for-employers/FacilityTypesSection";
import ForEmployersCTA from "@/components/for-employers/ForEmployersCTA";
import CuraFloatingWidget from "@/components/branding/CuraFloatingWidget";

const ForEmployers = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <ForEmployersHero />
      <BenefitsSection />
      <FacilityTypesSection />
      <ForEmployersCTA />
      <Footer />
      
      {/* Floating Cura Widget */}
      <CuraFloatingWidget />
    </div>
  );
};

export default ForEmployers;
