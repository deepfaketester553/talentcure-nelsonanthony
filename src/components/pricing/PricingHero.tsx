
const PricingHero = () => {
  return (
    <section className="pt-20 pb-16 bg-gradient-to-br from-blue-50 to-teal-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Pricing that <span className="gradient-text">makes sense</span>
          </h1>
          <p className="text-xl text-gray-600 mb-6 max-w-3xl mx-auto">
            Pick a plan. Pay a flat rate. Hire as many people as you want. 
            No commission BS, no surprise fees when you actually make a hire.
          </p>
          <div className="bg-white/80 backdrop-blur-sm rounded-lg p-6 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-primary mb-2">Seriously — no commissions</h2>
            <p className="text-lg text-gray-700">One monthly price. Hire 1 person or 100. Same cost.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingHero;
