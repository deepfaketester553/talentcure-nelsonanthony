
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PricingHero from "@/components/pricing/PricingHero";
import PricingFeatures from "@/components/pricing/PricingFeatures";
import PricingPlans from "@/components/pricing/PricingPlans";
import PricingStats from "@/components/pricing/PricingStats";
import PricingCTA from "@/components/pricing/PricingCTA";
import CuraFloatingWidget from "@/components/branding/CuraFloatingWidget";

const Pricing = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <PricingHero />
      <PricingFeatures />
      <PricingPlans />
      <PricingStats />
      <PricingCTA />
      <Footer />
      
      {/* Floating Cura Widget */}
      <CuraFloatingWidget />
    </div>
  );
};

export default Pricing;
