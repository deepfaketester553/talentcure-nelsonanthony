
import { CheckCircle } from "lucide-react";

const ComparisonTable = () => {
  const comparisonData = [
    {
      feature: "Time to Hire Healthcare Professionals",
      talentcure: "1-3 weeks",
      agencies: "4-8 weeks",
      jobboards: "6-12 weeks",
      talentcureWins: true
    },
    {
      feature: "Healthcare Recruitment Cost",
      talentcure: "Transparent pricing",
      agencies: "15-30% of salary",
      jobboards: "$500-2000/month + ads",
      talentcureWins: true
    },
    {
      feature: "AI Healthcare Recruiting",
      talentcure: "Advanced AI matching",
      agencies: "Manual screening",
      jobboards: "Basic filters",
      talentcureWins: true
    },
    {
      feature: "Applicant Tracking System",
      talentcure: "Integrated ATS",
      agencies: "Limited tracking",
      jobboards: "Basic tracking",
      talentcureWins: true
    },
    {
      feature: "Multi-Source Talent Access",
      talentcure: "8+ job portals",
      agencies: "Single database",
      jobboards: "Single platform",
      talentcureWins: true
    },
    {
      feature: "License Verification",
      talentcure: "Automated verification",
      agencies: "Manual verification",
      jobboards: "No verification",
      talentcureWins: true
    },
    {
      feature: "HIPAA Compliance",
      talentcure: "Full compliance",
      agencies: "Varies by agency",
      jobboards: "Limited compliance",
      talentcureWins: true
    },
    {
      feature: "Candidate Quality Scoring",
      talentcure: "AI-powered scoring",
      agencies: "Subjective assessment",
      jobboards: "No scoring",
      talentcureWins: true
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Healthcare Recruitment Platform Comparison
            </h2>
            <p className="text-xl text-gray-600">
              Head-to-head comparison of TalentCure vs traditional healthcare recruitment methods
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full bg-white shadow-lg rounded-lg overflow-hidden">
              <thead className="bg-gradient-healthcare text-white">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold">Feature</th>
                  <th className="px-6 py-4 text-center font-semibold">TalentCure</th>
                  <th className="px-6 py-4 text-center font-semibold">Traditional Agencies</th>
                  <th className="px-6 py-4 text-center font-semibold">Job Boards</th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, index) => (
                  <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                    <td className="px-6 py-4 font-medium text-gray-900">{row.feature}</td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center space-x-2">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <span className="font-semibold text-green-700">{row.talentcure}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center text-gray-600">{row.agencies}</td>
                    <td className="px-6 py-4 text-center text-gray-600">{row.jobboards}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComparisonTable;
