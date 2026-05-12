
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How does AI healthcare recruiting work?",
      answer: "TalentCure's AI healthcare recruiting platform uses advanced algorithms to match healthcare professionals with job requirements, analyzing skills, experience, certifications, and location preferences to find the best candidates 70% faster than traditional methods."
    },
    {
      question: "How much does AI recruiting platform cost compared to traditional agencies?",
      answer: "TalentCure operates on a subscription-based model with no placement fees, unlike traditional healthcare recruitment agencies that charge 15-30% placement fees. Our transparent pricing provides unlimited access to verified candidates at a flat monthly or annual rate, saving you 60-80% compared to traditional agencies."
    },
    {
      question: "What types of healthcare professionals can I hire?",
      answer: "Our platform helps hire nurses (RN, LPN, CNA), physicians, allied health professionals (therapists, technologists), locum tenens staff, and travel healthcare professionals across all medical specialties in the United States."
    },
    {
      question: "How fast can I hire healthcare professionals with AI recruiting?",
      answer: "TalentCure's AI healthcare recruiting platform reduces hiring time from 4-8 weeks to 1-3 weeks, enabling healthcare facilities to fill critical positions 50% faster than traditional recruitment methods."
    },
    {
      question: "Is the platform compliant with healthcare regulations?",
      answer: "Yes, TalentCure is fully HIPAA compliant and follows all healthcare industry standards for data security, candidate verification, and licensing validation to ensure regulatory compliance."
    },
    {
      question: "Can I integrate with existing HR systems?",
      answer: "TalentCure integrates seamlessly with popular ATS systems, HRIS platforms, and payroll software to streamline your existing healthcare recruitment workflow without disruption."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Frequently Asked Questions About AI Healthcare Recruiting
          </h2>
          <p className="text-xl text-gray-600">
            Get answers to common questions about hiring healthcare professionals with AI recruiting platforms
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto space-y-6">
          {faqs.map((faq, index) => (
            <Card key={index} className="healthcare-shadow hover-lift">
              <CardContent className="p-0">
                <button
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={openIndex === index}
                >
                  <h3 className="text-lg font-semibold pr-4">{faq.question}</h3>
                  {openIndex === index ? (
                    <ChevronUp className="h-5 w-5 text-primary flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-6">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
