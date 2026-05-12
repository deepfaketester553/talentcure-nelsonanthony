
const PricingStats = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">Why Healthcare Facilities Choose TalentCure</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">$0</div>
              <h3 className="text-lg font-semibold mb-2">Per-Hire Fees</h3>
              <p className="text-gray-600">No commissions or additional costs per successful hire</p>
            </div>
            
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">Unlimited</div>
              <h3 className="text-lg font-semibold mb-2">Healthcare Hiring</h3>
              <p className="text-gray-600">Hire as many healthcare professionals as you need</p>
            </div>
            
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">30 Days</div>
              <h3 className="text-lg font-semibold mb-2">Implementation</h3>
              <p className="text-gray-600">Full setup and team training in under a month</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingStats;
