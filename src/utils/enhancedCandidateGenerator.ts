
import { Candidate } from '@/hooks/useCandidates';

// Enhanced sample data with more realistic healthcare professionals
const enhancedFirstNames = [
  'Dr. Sarah', 'Dr. Michael', 'Dr. Jennifer', 'Dr. David', 'Dr. Lisa',
  'Dr. Robert', 'Dr. Jessica', 'Dr. William', 'Dr. Ashley', 'Dr. James',
  'Dr. Amanda', 'Dr. Christopher', 'Dr. Michelle', 'Dr. Daniel', 'Dr. Stephanie',
  'Maria', 'Carlos', 'Ana', 'Jose', 'Elena', 'Diego', 'Sofia', 'Luis',
  'Nurse Sarah', 'Nurse Michael', 'Nurse Jennifer', 'PA David', 'PA Lisa'
];

const enhancedLastNames = [
  'Rodriguez', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller',
  'Davis', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson',
  'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson'
];

const realEmployers = [
  'Mayo Clinic', 'Cleveland Clinic', 'Johns Hopkins Hospital', 'Mass General Brigham',
  'UCSF Health', 'Cedars-Sinai', 'Mount Sinai Health System', 'NewYork-Presbyterian',
  'UCLA Health', 'Stanford Health Care', 'Kaiser Permanente', 'Houston Methodist',
  'khealth', 'MedExpress', 'CVS Health', 'Walgreens Health Services',
  'Teladoc Health', 'Amwell', 'MDLive', 'Doctor on Demand',
  'HCA Healthcare', 'CommonSpirit Health', 'Trinity Health', 'Ascension'
];

const enhancedSpecializations = [
  'Emergency Medicine', 'Urgent Care', 'Telemedicine', 'Internal Medicine',
  'Family Medicine', 'Pediatrics', 'Cardiology', 'Neurology', 'Oncology',
  'Critical Care Medicine', 'Anesthesiology', 'Radiology', 'Pathology',
  'Emergency Nursing', 'ICU Nursing', 'Pediatric Nursing', 'Surgical Nursing',
  'Nurse Practitioner', 'Physician Assistant', 'Physical Therapy',
  'Occupational Therapy', 'Respiratory Therapy', 'Medical Laboratory Science'
];

const enhancedSkills = [
  'Electronic Health Records (Epic)', 'Electronic Health Records (Cerner)',
  'Telemedicine Platforms', 'AI Diagnostics', 'Patient Care Management',
  'Clinical Documentation', 'HIPAA Compliance', 'Quality Improvement',
  'Evidence-Based Practice', 'Infection Control', 'Patient Safety',
  'Interdisciplinary Collaboration', 'Critical Thinking', 'Healthcare Analytics',
  'Chronic Disease Management', 'Preventive Care', 'Emergency Procedures',
  'Surgical Assistance', 'Medication Administration', 'Care Coordination',
  'Health Education', 'Risk Assessment', 'Medical Coding', 'Healthcare IT'
];

const enhancedCertifications = [
  'Board Certified Internal Medicine', 'Board Certified Emergency Medicine',
  'Advanced Telemedicine Certification', 'ACLS Certification', 'BLS Certification',
  'PALS Certification', 'NRP Certification', 'CCRN Certification',
  'CEN Certification', 'TNCC Certification', 'Medical License',
  'DEA License', 'Certified Nurse Practitioner', 'Registered Nurse',
  'Licensed Physician Assistant', 'Certified Medical Assistant',
  'Epic Certified', 'Cerner Certified', 'AI Healthcare Analytics Certified'
];

const enhancedJobTitles = [
  'Urgent Care Physician', 'Emergency Medicine Physician', 'Telemedicine Physician',
  'Internal Medicine Physician', 'Family Medicine Physician', 'Hospitalist',
  'ICU Nurse Practitioner', 'Emergency Department Nurse', 'Critical Care Nurse',
  'Physician Assistant - Emergency Medicine', 'Clinical Nurse Specialist',
  'Nurse Manager', 'Healthcare Data Analyst', 'Clinical Research Coordinator',
  'Infection Control Specialist', 'Quality Improvement Coordinator'
];

const enhancedUniversities = [
  'University of North Carolina at Chapel Hill', 'Johns Hopkins University',
  'Harvard Medical School', 'Stanford University School of Medicine',
  'Yale School of Medicine', 'Duke University School of Medicine',
  'University of Pennsylvania Perelman School of Medicine',
  'Washington University School of Medicine', 'Vanderbilt University',
  'Emory University School of Medicine', 'University of Michigan Medical School'
];

function getRandomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function getRandomElements<T>(array: T[], count: number): T[] {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function generateRealisticExperience(): number {
  const experienceDistribution = [
    { min: 1, max: 3, weight: 0.2 },   // Junior
    { min: 4, max: 8, weight: 0.4 },   // Mid-level
    { min: 9, max: 15, weight: 0.3 },  // Senior
    { min: 16, max: 25, weight: 0.1 }  // Very Senior
  ];
  
  const random = Math.random();
  let cumulative = 0;
  
  for (const range of experienceDistribution) {
    cumulative += range.weight;
    if (random <= cumulative) {
      return Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
    }
  }
  
  return 5; // fallback
}

function generateRealisticSalary(experienceYears: number, specialization: string, isExpected: boolean = false): number {
  let baseSalary = 70000;
  
  // Specialty-based salary adjustments
  if (specialization.includes('Physician') || specialization.includes('Medicine')) {
    baseSalary = 200000;
  } else if (specialization.includes('Nurse Practitioner') || specialization.includes('PA')) {
    baseSalary = 110000;
  } else if (specialization.includes('Nurse')) {
    baseSalary = 75000;
  } else if (specialization.includes('Therapy')) {
    baseSalary = 80000;
  }
  
  // Experience multiplier
  const experienceMultiplier = 1 + (experienceYears * 0.04);
  const currentSalary = Math.floor(baseSalary * experienceMultiplier);
  
  if (isExpected) {
    return Math.floor(currentSalary * (1 + Math.random() * 0.2 + 0.05)); // 5-25% increase
  }
  
  return currentSalary;
}

function generateProfessionalSummary(name: string, experienceYears: number, specialization: string): string {
  const summaries = [
    `Experienced ${specialization} professional with ${experienceYears}+ years of clinical excellence and patient-centered care.`,
    `Dedicated healthcare professional specializing in ${specialization} with proven track record of improving patient outcomes.`,
    `Results-driven ${specialization} specialist with ${experienceYears} years of experience in high-volume healthcare settings.`,
    `Compassionate healthcare provider with expertise in ${specialization} and commitment to evidence-based practice.`,
    `Innovative ${specialization} professional with strong background in technology integration and quality improvement.`
  ];
  
  return getRandomElement(summaries);
}

export function generateEnhancedHealthcareCandidate(): Omit<Candidate, 'id' | 'created_at' | 'updated_at'> {
  const firstName = getRandomElement(enhancedFirstNames);
  const lastName = getRandomElement(enhancedLastNames);
  const experienceYears = generateRealisticExperience();
  const specialization = getRandomElement(enhancedSpecializations);
  const currentEmployer = getRandomElement(realEmployers);
  const currentJobTitle = getRandomElement(enhancedJobTitles);
  
  const currentSalary = generateRealisticSalary(experienceYears, specialization);
  const expectedSalary = generateRealisticSalary(experienceYears, specialization, true);
  
  const skills = getRandomElements(enhancedSkills, Math.floor(Math.random() * 8) + 6);
  const certifications = getRandomElements(enhancedCertifications, Math.floor(Math.random() * 4) + 3);
  
  const locations = [
    'Charlotte, NC', 'Atlanta, GA', 'Houston, TX', 'Phoenix, AZ', 'Dallas, TX',
    'Los Angeles, CA', 'Chicago, IL', 'New York, NY', 'Boston, MA', 'Seattle, WA',
    'San Francisco, CA', 'Miami, FL', 'Denver, CO', 'Austin, TX', 'Portland, OR'
  ];
  
  const location = getRandomElement(locations);
  
  const professionalSummary = generateProfessionalSummary(firstName, experienceYears, specialization);
  
  // Clean up the first name to remove prefixes
  const cleanFirstName = firstName.replace(/^(Dr\.|Nurse|PA)\s+/, '');
  
  return {
    first_name: cleanFirstName,
    last_name: lastName,
    email: `${cleanFirstName.toLowerCase().replace(/[^a-z]/g, '')}.${lastName.toLowerCase()}@email.com`,
    phone: generatePhoneNumber(),
    mobile: generatePhoneNumber(),
    fax: null,
    website: null,
    secondary_email: null,
    street: null,
    city: location.split(', ')[0],
    province: location.split(', ')[1],
    postal_code: null,
    country: 'United States',
    experience_years: experienceYears,
    current_job_title: currentJobTitle,
    current_employer: currentEmployer,
    expected_salary: expectedSalary,
    current_salary: currentSalary,
    highest_qualification: getRandomElement([
      'Doctor of Medicine (MD)', 'Doctor of Osteopathic Medicine (DO)',
      'Master of Science in Nursing (MSN)', 'Bachelor of Science in Nursing (BSN)',
      'Master of Physician Assistant Studies', 'Doctor of Physical Therapy (DPT)',
      'Master of Healthcare Administration (MHA)'
    ]),
    skill_set: skills,
    skype_id: null,
    additional_info: professionalSummary,
    linkedin_profile: `linkedin.com/in/${cleanFirstName.toLowerCase().replace(/[^a-z]/g, '')}${lastName.toLowerCase()}`,
    facebook_profile: null,
    twitter_handle: null,
    source: getRandomElement(['LinkedIn', 'Indeed', 'Company Website', 'Referral', 'Healthcare Recruiter', 'Resume Upload']),
    owner: null,
    email_opt_out: Math.random() < 0.05,
    specialization: specialization,
    experience: `${experienceYears} years`,
    status: getRandomElement(['new', 'active', 'applied', 'screening', 'interview'] as const),
    certifications: certifications,
    location: location,
    applied_date: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    resume_url: null,
    cover_letter_url: null,
    other_attachments: []
  };
}

function generatePhoneNumber(): string {
  const areaCode = Math.floor(Math.random() * 800) + 200;
  const exchange = Math.floor(Math.random() * 800) + 200;
  const number = Math.floor(Math.random() * 9000) + 1000;
  return `${areaCode}-${exchange}-${number}`;
}

export function generateMultipleEnhancedCandidates(count: number): Omit<Candidate, 'id' | 'created_at' | 'updated_at'>[] {
  return Array.from({ length: count }, () => generateEnhancedHealthcareCandidate());
}
