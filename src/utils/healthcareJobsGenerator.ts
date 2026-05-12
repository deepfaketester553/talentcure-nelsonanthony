
import { supabase } from '@/integrations/supabase/client';

const healthcareJobs = [
  {
    title: "Registered Nurse - ICU",
    department: "Critical Care",
    description: "We are seeking an experienced ICU Registered Nurse to join our critical care team at our state-of-the-art medical facility. The ideal candidate will provide direct patient care in our 24-bed intensive care unit, working with critically ill patients requiring complex medical interventions and life support systems.\n\nKey Responsibilities:\n• Monitor and assess patient vital signs, hemodynamic parameters, and neurological status using advanced monitoring equipment\n• Administer complex medications including vasoactive drips, sedation protocols, and pain management therapies\n• Operate and troubleshoot ventilators, CRRT machines, ECMO, and other critical care equipment\n• Collaborate with multidisciplinary teams including physicians, respiratory therapists, pharmacists, and social workers\n• Provide emotional support and education to patients and families during critical care situations\n• Document patient care accurately in electronic medical records\n• Participate in code blue responses and emergency interventions\n• Mentor new graduate nurses and nursing students\n\nWork Environment:\n• 12-hour shifts with rotating days/nights schedule\n• Nurse-to-patient ratio of 1:2 or 1:1 for high-acuity patients\n• Collaborative team environment with physician support 24/7\n• Continuing education opportunities and tuition reimbursement\n• Access to latest medical technology and evidence-based protocols",
    requirements: ["BSN degree preferred", "Current RN license", "ACLS certification", "BLS certification", "2+ years ICU experience", "Critical thinking skills", "Strong communication abilities"],
    salary_range: "$75,000 - $95,000",
    location: "Chicago, IL",
    job_type: "full_time",
    status: "active"
  },
  {
    title: "Physician - Emergency Medicine",
    department: "Emergency Department",
    description: "Join our dynamic Emergency Department team as an Emergency Medicine Physician at our Level I Trauma Center. You will be responsible for providing immediate, high-quality medical care to patients with acute illnesses and injuries, making critical decisions under pressure while leading a multidisciplinary healthcare team.\n\nKey Responsibilities:\n• Evaluate and treat patients with a wide range of emergency conditions from minor injuries to life-threatening emergencies\n• Perform emergency procedures including intubations, central line placements, chest tubes, and wound repairs\n• Interpret diagnostic imaging including X-rays, CT scans, and ultrasound studies\n• Coordinate care with specialists including trauma surgeons, cardiologists, and neurologists\n• Lead resuscitation efforts during cardiac arrests and trauma activations\n• Supervise residents, physician assistants, and nurse practitioners\n• Participate in quality improvement initiatives and departmental committees\n• Provide patient and family education regarding discharge instructions and follow-up care\n\nDepartment Features:\n• Annual volume of 85,000+ patient visits\n• 24/7 physician coverage with robust mid-level provider support\n• Advanced diagnostic capabilities including bedside ultrasound and point-of-care testing\n• Comprehensive EMR system with clinical decision support tools\n• Competitive compensation with performance incentives\n• Excellent malpractice coverage and CME allowance",
    requirements: ["MD or DO degree", "Board certification in Emergency Medicine", "ACLS, PALS, ATLS certifications", "State medical license", "Strong decision-making skills", "Excellent communication", "Ability to work in high-stress environment"],
    salary_range: "$280,000 - $350,000",
    location: "Houston, TX",
    job_type: "full_time",
    status: "active"
  },
  {
    title: "Physical Therapist",
    department: "Rehabilitation Services",
    description: "We are seeking a dedicated and compassionate Physical Therapist to join our comprehensive rehabilitation team. You will work with patients across the continuum of care, from acute care through outpatient services, helping patients recover from injuries, surgeries, and various medical conditions to regain mobility and improve their quality of life.\n\nKey Responsibilities:\n• Conduct comprehensive patient evaluations including strength, range of motion, balance, and functional assessments\n• Develop individualized treatment plans based on evidence-based practice guidelines\n• Implement therapeutic interventions including manual therapy, therapeutic exercise, and modalities\n• Educate patients and families on home exercise programs and injury prevention strategies\n• Collaborate with occupational therapists, speech therapists, and other healthcare professionals\n• Maintain accurate documentation for insurance and regulatory compliance\n• Participate in discharge planning and coordinate community resources\n• Supervise physical therapy assistants and students\n\nTreatment Specialties:\n• Orthopedic and sports medicine rehabilitation\n• Neurological conditions including stroke and spinal cord injuries\n• Post-surgical rehabilitation for joint replacements and cardiac procedures\n• Balance and fall prevention programs\n• Workplace injury prevention and ergonomic assessments\n\nBenefits Package:\n• Comprehensive health, dental, and vision insurance\n• 401(k) with company matching\n• Continuing education reimbursement up to $2,000 annually\n• Flexible scheduling options available",
    requirements: ["Doctor of Physical Therapy (DPT)", "State PT license", "CPR certification", "1+ years experience preferred", "Strong interpersonal skills", "Knowledge of EMR systems", "Orthopedic experience a plus"],
    salary_range: "$85,000 - $100,000",
    location: "Phoenix, AZ",
    job_type: "full_time",
    status: "active"
  },
  {
    title: "Medical Laboratory Technologist",
    department: "Laboratory Services",
    description: "Join our cutting-edge laboratory team as a Medical Laboratory Technologist at our 400-bed medical center. You will perform complex laboratory analyses on patient specimens, ensuring accurate and timely results that are critical for patient diagnosis, treatment monitoring, and clinical decision-making.\n\nKey Responsibilities:\n• Perform complex laboratory tests in multiple disciplines including hematology, chemistry, microbiology, and immunology\n• Operate and maintain sophisticated laboratory equipment including automated analyzers and microscopy systems\n• Analyze test results for accuracy and clinical significance, identifying critical values requiring immediate notification\n• Prepare and stain specimens for microscopic examination\n• Maintain strict quality control standards and participate in proficiency testing programs\n• Troubleshoot equipment malfunctions and coordinate repairs with vendors\n• Train and mentor laboratory technicians and students\n• Participate in laboratory accreditation processes and regulatory compliance\n\nLaboratory Capabilities:\n• Full-service clinical laboratory with 24/7 operations\n• State-of-the-art automation including track systems and robotic specimen processing\n• Rapid turnaround times for stat laboratory results\n• Point-of-care testing coordination\n• Blood bank services including complex crossmatching procedures\n\nCareer Development:\n• Opportunities for specialization in molecular diagnostics or flow cytometry\n• Support for continuing education and professional certification maintenance\n• Clear advancement pathways to supervisory and management roles",
    requirements: ["Bachelor's degree in Medical Technology", "ASCP certification", "Experience with laboratory equipment", "Knowledge of laboratory safety protocols", "Attention to detail", "Computer proficiency", "2+ years lab experience"],
    salary_range: "$65,000 - $80,000",
    location: "Denver, CO",
    job_type: "full_time",
    status: "active"
  },
  {
    title: "Travel Nurse - Medical-Surgical",
    department: "Medical-Surgical",
    description: "Exciting travel nursing opportunity for experienced Med-Surg nurses! Join our team for a 13-week assignment at our prestigious 300-bed medical center located in a vibrant metropolitan area. Provide comprehensive nursing care to adult patients with various medical and surgical conditions while experiencing a new healthcare environment and advancing your professional skills.\n\nAssignment Details:\n• 13-week contract with possibility of extension\n• 36 hours per week with 12-hour shifts\n• Day and night shift positions available\n• Comprehensive orientation program lasting 1-2 weeks\n• Dedicated travel nurse coordinator for support throughout assignment\n\nKey Responsibilities:\n• Provide direct patient care for medical-surgical patients with diverse conditions\n• Administer medications and monitor patient responses to treatments\n• Collaborate with healthcare team members to develop and implement care plans\n• Patient and family education regarding discharge planning and home care\n• Documentation in Epic electronic medical record system\n• Participate in quality improvement initiatives and patient safety protocols\n\nTravel Benefits Package:\n• Competitive weekly pay with overtime opportunities\n• Complimentary private housing or generous housing stipend\n• Travel reimbursement and rental car allowance\n• Comprehensive health insurance including medical, dental, and vision\n• 401(k) retirement plan with matching contributions\n• License reimbursement and continuing education support\n• Referral bonuses and completion bonuses",
    requirements: ["RN license", "BSN preferred", "2+ years Med-Surg experience", "BLS certification", "Flexibility and adaptability", "Strong clinical skills", "Excellent communication"],
    salary_range: "$2,200 - $2,800/week",
    location: "Various Locations",
    job_type: "travel",
    status: "active"
  },
  {
    title: "Nurse Practitioner - Family Medicine",
    department: "Primary Care",
    description: "We are seeking a compassionate and skilled Family Nurse Practitioner to provide comprehensive primary care services to patients across the lifespan in our growing family medicine practice. You will have the autonomy to manage patient care while collaborating with our team of experienced physicians and healthcare professionals.\n\nKey Responsibilities:\n• Conduct comprehensive health assessments and physical examinations for patients of all ages\n• Diagnose and treat acute and chronic medical conditions including diabetes, hypertension, and respiratory infections\n• Perform preventive care services including immunizations, health screenings, and wellness counseling\n• Order, interpret, and follow up on diagnostic tests and imaging studies\n• Prescribe medications and monitor patient responses to therapeutic interventions\n• Provide patient education on disease prevention and health promotion strategies\n• Collaborate with specialists and coordinate referrals when indicated\n• Maintain electronic health records and ensure regulatory compliance\n\nPractice Environment:\n• Well-established family medicine practice with loyal patient base\n• Average patient panel of 1,200-1,500 patients\n• Supportive staff including medical assistants and care coordinators\n• Modern facility with advanced EHR system and diagnostic capabilities\n• Same-day sick visits and annual wellness examinations\n• Quality metrics bonus opportunities\n\nProfessional Development:\n• Continuing medical education allowance of $3,000 annually\n• Support for board certification maintenance\n• Opportunities to precept nurse practitioner students\n• Leadership development programs available",
    requirements: ["Master's degree in Nursing", "Family Nurse Practitioner certification", "State NP license", "Prescriptive authority", "Primary care experience preferred", "Electronic health record proficiency", "Strong patient interaction skills"],
    salary_range: "$110,000 - $130,000",
    location: "Austin, TX",
    job_type: "full_time",
    status: "active"
  },
  {
    title: "Radiologic Technologist",
    department: "Radiology",
    description: "Join our innovative imaging team as a Radiologic Technologist at our state-of-the-art medical facility. You will operate sophisticated imaging equipment to produce high-quality diagnostic images while ensuring optimal patient safety, comfort, and care throughout all radiologic procedures.\n\nKey Responsibilities:\n• Perform various radiologic examinations including general radiography, fluoroscopy, and portable imaging\n• Position patients accurately for optimal image quality while considering patient comfort and safety\n• Operate complex imaging equipment including digital radiography systems, C-arms, and mobile units\n• Maintain detailed records of examinations and ensure proper image archiving in PACS system\n• Follow strict radiation safety protocols and maintain ALARA principles\n• Assist radiologists with interventional procedures and contrast studies\n• Maintain equipment cleanliness and perform quality assurance checks\n• Provide compassionate patient care and clear procedural explanations\n\nImaging Services:\n• Comprehensive diagnostic imaging including CT, MRI, ultrasound, and nuclear medicine\n• Interventional radiology procedures including biopsies and drainage procedures\n• Emergency department and OR portable imaging services\n• Mammography and bone density screening programs\n• Picture Archiving and Communication System (PACS) integration\n\nCareer Advancement:\n• Cross-training opportunities in CT, MRI, and mammography\n• Support for advanced certifications and continuing education\n• Flexible scheduling including day, evening, and weekend shifts\n• Competitive benefits package with health insurance and retirement plans",
    requirements: ["Associate degree in Radiologic Technology", "ARRT certification", "State license", "Cross-training in multiple modalities preferred", "Patient care experience", "Attention to detail", "Physical stamina"],
    salary_range: "$58,000 - $72,000",
    location: "San Diego, CA",
    job_type: "full_time",
    status: "active"
  },
  {
    title: "Part-Time Pharmacist",
    department: "Pharmacy",
    description: "Flexible part-time opportunity for an experienced Clinical Pharmacist in our 500-bed hospital pharmacy. This position offers an excellent work-life balance while allowing you to contribute your pharmaceutical expertise to patient care through medication management, clinical consultation, and drug information services.\n\nKey Responsibilities:\n• Review and verify physician medication orders for appropriateness, dosing, and drug interactions\n• Dispense medications accurately and efficiently using automated dispensing systems\n• Provide clinical consultation to physicians and nurses on drug therapy optimization\n• Conduct medication reconciliation and discharge counseling for patients\n• Participate in multidisciplinary rounds in ICU and other specialty units\n• Monitor therapeutic drug levels and adjust dosing recommendations\n• Provide drug information services to healthcare professionals and patients\n• Maintain pharmacy inventory and ensure proper medication storage\n\nScheduling Flexibility:\n• 24-32 hours per week with flexible scheduling options\n• Day shift positions with minimal weekend requirements\n• Opportunity to work in various pharmacy settings including inpatient and outpatient\n• Coverage for vacations and continuing education attendance\n\nSpecialty Services:\n• Clinical pharmacy services in cardiology, infectious diseases, and critical care\n• Pharmacokinetic monitoring and dosing consultations\n• Anticoagulation management and monitoring programs\n• Medication therapy management for complex patients\n• Participation in medication safety and quality improvement initiatives",
    requirements: ["Doctor of Pharmacy (PharmD)", "State pharmacist license", "Hospital pharmacy experience", "Clinical knowledge", "Strong communication skills", "Ability to work independently", "Medication safety focus"],
    salary_range: "$60 - $70/hour",
    location: "Seattle, WA",
    job_type: "part_time",
    status: "active"
  },
  {
    title: "Respiratory Therapist",
    department: "Respiratory Services",
    description: "We are seeking a skilled and dedicated Respiratory Therapist to provide comprehensive respiratory care to patients with breathing disorders and cardiopulmonary conditions across multiple hospital units. You will work as part of an interdisciplinary team to deliver evidence-based respiratory therapy interventions.\n\nKey Responsibilities:\n• Assess patients with respiratory conditions and develop appropriate treatment plans\n• Administer oxygen therapy, aerosol medications, and breathing treatments\n• Manage mechanical ventilators in ICU, NICU, and progressive care units\n• Perform arterial blood gas analysis and pulmonary function testing\n• Assist with intubations, extubations, and emergency airway management\n• Provide patient and family education on respiratory conditions and home care equipment\n• Participate in multidisciplinary rounds and code team responses\n• Maintain and troubleshoot respiratory equipment and ensure safety protocols\n\nService Areas:\n• Adult and pediatric intensive care units\n• Emergency department and trauma services\n• Medical-surgical floors and progressive care units\n• Pulmonary rehabilitation and sleep disorder programs\n• Home care equipment setup and patient training\n\nProfessional Development:\n• Opportunities for specialization in neonatal/pediatric or adult critical care\n• Support for advanced certifications including RPFT and NPS\n• Continuing education reimbursement and conference attendance\n• Precepting opportunities for respiratory therapy students\n• Research participation in pulmonary clinical trials",
    requirements: ["Associate degree in Respiratory Therapy", "CRT or RRT credential", "State license", "ACLS certification preferred", "Mechanical ventilation experience", "Critical care knowledge", "Team collaboration skills"],
    salary_range: "$62,000 - $78,000",
    location: "Atlanta, GA",
    job_type: "full_time",
    status: "active"
  },
  {
    title: "Clinical Social Worker",
    department: "Social Services",
    description: "Join our compassionate healthcare team as a Clinical Social Worker, providing essential psychosocial support to patients and families during hospitalization, treatment, and discharge planning processes. You will serve as a vital advocate and resource coordinator, helping patients navigate complex healthcare and community systems.\n\nKey Responsibilities:\n• Conduct comprehensive psychosocial assessments to identify patient and family needs\n• Provide individual, family, and group counseling services for patients dealing with medical diagnoses\n• Develop comprehensive discharge plans coordinating community resources and follow-up services\n• Facilitate family meetings and provide crisis intervention services\n• Collaborate with physicians, nurses, and other healthcare professionals on treatment teams\n• Connect patients with community resources including housing, transportation, and financial assistance\n• Provide grief counseling and end-of-life support for patients and families\n• Maintain detailed documentation and ensure compliance with regulatory standards\n\nSpecialty Programs:\n• Oncology social work with cancer patients and families\n• Trauma-informed care for emergency department patients\n• Pediatric social work services including child protection consultations\n• Geriatric care coordination and nursing home placement services\n• Mental health crisis intervention and psychiatric consultations\n\nWork Environment:\n• Collaborative healthcare team approach\n• Access to employee assistance programs and wellness resources\n• Flexible scheduling options to support work-life balance\n• Professional development opportunities and clinical supervision",
    requirements: ["Master's degree in Social Work", "Clinical licensure (LCSW)", "Healthcare experience preferred", "Crisis intervention skills", "Knowledge of community resources", "Strong assessment abilities", "Cultural competency"],
    salary_range: "$68,000 - $85,000",
    location: "Boston, MA",
    job_type: "full_time",
    status: "active"
  }
];

export async function generateSampleHealthcareJobs() {
  try {
    console.log('Starting to insert sample healthcare jobs...');
    
    for (const job of healthcareJobs) {
      const { data, error } = await supabase
        .from('jobs')
        .insert([job])
        .select();
      
      if (error) {
        console.error('Error inserting job:', job.title, error);
        throw error;
      }
      
      console.log('Successfully inserted job:', job.title);
    }
    
    console.log('All sample healthcare jobs have been created successfully!');
    return { success: true, count: healthcareJobs.length };
  } catch (error) {
    console.error('Error generating sample jobs:', error);
    throw error;
  }
}
