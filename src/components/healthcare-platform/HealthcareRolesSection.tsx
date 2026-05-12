
import { CheckCircle } from "lucide-react";

const HealthcareRolesSection = () => {
  const healthcareRoles = [
    "Registered Nurses (RN)",
    "Licensed Practical Nurses (LPN)",
    "Nurse Practitioners (NP)",
    "Physicians and Specialists",
    "Medical Assistants",
    "Physical Therapists",
    "Occupational Therapists",
    "Radiology Technologists",
    "Laboratory Technicians",
    "Respiratory Therapists",
    "Pharmacists",
    "Mental Health Professionals"
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Healthcare Professionals We Help You Hire
          </h2>
          <p className="text-xl text-gray-600 mb-4">
            Our healthcare recruitment platform specializes in finding licensed medical professionals across all healthcare disciplines
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {healthcareRoles.map((role, index) => (
            <div key={index} className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg shadow-sm">
              <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
              <span className="text-gray-700 font-medium">{role}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HealthcareRolesSection;
