
import { Building2 } from "lucide-react";

const FacilityTypesSection = () => {
  const facilityTypes = [
    "Hospitals & Health Systems",
    "Outpatient Clinics",
    "Long-Term Care Facilities",
    "Rehabilitation Centers",
    "Mental Health Facilities",
    "Urgent Care Centers",
    "Surgical Centers",
    "Home Health Agencies"
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Healthcare Facilities We Serve
          </h2>
          <p className="text-xl text-gray-600">
            Our clinical recruitment software is designed for healthcare organizations of all types and sizes
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {facilityTypes.map((facility, index) => (
            <div key={index} className="flex items-center space-x-3 p-4 bg-white rounded-lg shadow-sm">
              <Building2 className="h-5 w-5 text-blue-500 flex-shrink-0" />
              <span className="text-gray-700 font-medium">{facility}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FacilityTypesSection;
