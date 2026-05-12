
const ComparisonHero = () => {
  return (
    <section className="pt-20 pb-16 bg-gradient-to-br from-blue-50 to-teal-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            AI Recruiting vs{" "}
            <span className="gradient-text">Traditional Methods</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            See why AI-powered healthcare recruitment platforms deliver faster results, 
            better candidate quality, and significant cost savings compared to traditional recruiting agencies.
          </p>
          
          {/* Traditional vs AI Comparison Cards */}
          <div className="grid md:grid-cols-2 gap-8 mt-12">
            {/* Traditional Way */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-l-4 border-red-500">
              <h3 className="text-xl font-bold text-red-600 mb-4">The Traditional Way</h3>
              <ul className="space-y-3 text-left">
                <li className="flex items-start">
                  <span className="text-red-500 mr-3">✗</span>
                  <span className="text-gray-700">15-30% placement fees drain facility budgets</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-3">✗</span>
                  <span className="text-gray-700">4-8 week hiring process leaves positions vacant</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-3">✗</span>
                  <span className="text-gray-700">Limited candidate pools miss qualified professionals</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-3">✗</span>
                  <span className="text-gray-700">Manual processes slow down urgent hiring needs</span>
                </li>
              </ul>
            </div>

            {/* TalentCure Solution */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-l-4 border-green-500">
              <h3 className="text-xl font-bold text-green-600 mb-4">The TalentCure Solution</h3>
              <ul className="space-y-3 text-left">
                <li className="flex items-start">
                  <span className="text-green-500 mr-3">✓</span>
                  <span className="text-gray-700">Transparent pricing saves significantly on recruitment costs</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3">✓</span>
                  <span className="text-gray-700">1-3 week hiring through AI-powered matching</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3">✓</span>
                  <span className="text-gray-700">Access to 8+ job portals plus NPI/Non-NPI databases</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3">✓</span>
                  <span className="text-gray-700">Automated workflows for immediate candidate sourcing</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComparisonHero;
