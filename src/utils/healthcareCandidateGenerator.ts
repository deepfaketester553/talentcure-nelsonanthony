
import { Candidate } from '@/hooks/useCandidates';

// Sample data pools for generating realistic healthcare professionals
const firstNames = [
  'Lisa', 'Michael', 'Sarah', 'David', 'Jennifer', 'Robert', 'Jessica', 'William', 'Ashley', 'James',
  'Amanda', 'Christopher', 'Michelle', 'Daniel', 'Stephanie', 'Matthew', 'Nicole', 'Anthony', 'Elizabeth', 'Mark',
  'Rachel', 'Steven', 'Laura', 'Andrew', 'Melissa', 'Joshua', 'Amy', 'Kenneth', 'Angela', 'Paul',
  'Sandra', 'Kevin', 'Kimberly', 'Brian', 'Donna', 'George', 'Carol', 'Edward', 'Ruth', 'Ronald',
  'Sharon', 'Timothy', 'Michelle', 'Jason', 'Laura', 'Jeffrey', 'Sarah', 'Ryan', 'Kimberly', 'Jacob'
];

const lastNames = [
  'King', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez',
  'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin',
  'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson',
  'Walker', 'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores',
  'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell', 'Carter', 'Roberts'
];

const specializations = [
  'Internal Medicine', 'Cardiology', 'Neurology', 'Pediatrics', 'Emergency Medicine',
  'Anesthesiology', 'Radiology', 'Pathology', 'Dermatology', 'Psychiatry',
  'Orthopedic Surgery', 'General Surgery', 'Oncology', 'Gastroenterology', 'Pulmonology',
  'Endocrinology', 'Nephrology', 'Rheumatology', 'Infectious Disease', 'Hematology',
  'Critical Care Medicine', 'Family Medicine', 'Geriatrics', 'Sports Medicine', 'Pain Management',
  'Interventional Cardiology', 'Electrophysiology', 'Vascular Surgery', 'Plastic Surgery', 'Urology',
  'Obstetrics and Gynecology', 'Ophthalmology', 'Otolaryngology', 'Physical Medicine', 'Rehabilitation'
];

const nursingSpecializations = [
  'ICU Nursing', 'Emergency Nursing', 'Pediatric Nursing', 'Surgical Nursing', 'Medical-Surgical Nursing',
  'Cardiac Nursing', 'Oncology Nursing', 'Psychiatric Nursing', 'Labor and Delivery', 'NICU Nursing',
  'Operating Room Nursing', 'Recovery Room Nursing', 'Dialysis Nursing', 'Home Health Nursing', 'Case Management',
  'Nurse Practitioner', 'Clinical Nurse Specialist', 'Nurse Anesthetist', 'Nurse Midwife', 'Infection Control'
];

const alliedHealthSpecializations = [
  'Physical Therapy', 'Occupational Therapy', 'Speech Therapy', 'Respiratory Therapy', 'Medical Laboratory',
  'Radiology Technology', 'Pharmacy', 'Clinical Psychology', 'Social Work', 'Nutrition and Dietetics',
  'Medical Assistant', 'Dental Hygienist', 'Medical Imaging', 'Ultrasound Technology', 'Nuclear Medicine',
  'Cardiovascular Technology', 'Surgical Technology', 'Emergency Medical Services', 'Health Information Management'
];

const hospitals = [
  'Mayo Clinic', 'Cleveland Clinic', 'Johns Hopkins Hospital', 'Massachusetts General Hospital',
  'UCSF Medical Center', 'Cedars-Sinai Medical Center', 'Mount Sinai Hospital', 'NewYork-Presbyterian',
  'UCLA Medical Center', 'Stanford Health Care', 'Kaiser Permanente', 'Houston Methodist',
  'Mercy Hospital', 'Saint Mary\'s Hospital', 'Regional Medical Center', 'Community Hospital',
  'University Medical Center', 'Children\'s Hospital', 'Veterans Affairs Medical Center', 'Baptist Health System'
];

const universities = [
  'Harvard Medical School', 'Johns Hopkins University', 'Stanford University', 'Yale University',
  'University of Pennsylvania', 'Columbia University', 'University of California San Francisco',
  'Duke University', 'University of Michigan', 'Washington University', 'Northwestern University',
  'Vanderbilt University', 'University of Southern California', 'Emory University', 'Case Western Reserve',
  'University of California Los Angeles', 'University of Chicago', 'Cornell University', 'New York University'
];

const cities = [
  'New York, NY', 'Los Angeles, CA', 'Chicago, IL', 'Houston, TX', 'Phoenix, AZ',
  'Philadelphia, PA', 'San Antonio, TX', 'San Diego, CA', 'Dallas, TX', 'San Jose, CA',
  'Austin, TX', 'Jacksonville, FL', 'San Francisco, CA', 'Columbus, OH', 'Charlotte, NC',
  'Fort Worth, TX', 'Indianapolis, IN', 'Seattle, WA', 'Denver, CO', 'Boston, MA',
  'El Paso, TX', 'Nashville, TN', 'Detroit, MI', 'Oklahoma City, OK', 'Portland, OR',
  'Las Vegas, NV', 'Memphis, TN', 'Louisville, KY', 'Baltimore, MD', 'Milwaukee, WI'
];

const skills = [
  'Electronic Health Records (EHR)', 'Epic Systems', 'Cerner', 'HIPAA Compliance', 'Patient Care',
  'Clinical Documentation', 'Medical Coding', 'ICD-10', 'CPT Coding', 'Quality Improvement',
  'Evidence-Based Practice', 'Infection Control', 'Patient Safety', 'Interdisciplinary Collaboration',
  'Critical Thinking', 'Communication Skills', 'Leadership', 'Teaching and Training', 'Research',
  'Data Analysis', 'Project Management', 'Risk Management', 'Regulatory Compliance', 'Medical Devices',
  'Diagnostic Imaging', 'Laboratory Medicine', 'Pharmacology', 'Anatomy and Physiology', 'Pathophysiology'
];

const certifications = [
  'Board Certified Internal Medicine', 'ACLS Certification', 'BLS Certification', 'PALS Certification',
  'NRP Certification', 'CCRN Certification', 'CEN Certification', 'TNCC Certification',
  'Medical License', 'DEA License', 'Certified Nurse Practitioner', 'Registered Nurse',
  'Licensed Practical Nurse', 'Certified Medical Assistant', 'Certified Pharmacy Technician',
  'Registered Respiratory Therapist', 'Licensed Physical Therapist', 'Licensed Social Worker',
  'Certified Clinical Laboratory Scientist', 'Registered Dietitian', 'Certified Case Manager'
];

const degrees = [
  'Doctor of Medicine (M.D.)', 'Doctor of Osteopathic Medicine (D.O.)', 'Bachelor of Science in Nursing (BSN)',
  'Master of Science in Nursing (MSN)', 'Doctor of Nursing Practice (DNP)', 'Doctor of Physical Therapy (DPT)',
  'Master of Occupational Therapy (MOT)', 'Master of Speech-Language Pathology', 'Doctor of Pharmacy (Pharm.D.)',
  'Master of Public Health (MPH)', 'Bachelor of Science in Health Sciences', 'Master of Health Administration (MHA)',
  'Doctor of Psychology (Psy.D.)', 'Master of Social Work (MSW)', 'Bachelor of Science in Medical Technology'
];

function getRandomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function getRandomElements<T>(array: T[], count: number): T[] {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function generatePhoneNumber(): string {
  const areaCode = Math.floor(Math.random() * 800) + 200;
  const exchange = Math.floor(Math.random() * 800) + 200;
  const number = Math.floor(Math.random() * 9000) + 1000;
  return `${areaCode}-${exchange}-${number}`;
}

function generateEmail(firstName: string, lastName: string): string {
  const domains = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'icloud.com'];
  const domain = getRandomElement(domains);
  const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${domain}`;
  return email;
}

function generateLinkedInProfile(firstName: string, lastName: string): string {
  return `linkedin.com/in/${firstName.toLowerCase()}${lastName.toLowerCase()}`;
}

function generateExperienceYears(): number {
  // Weighted towards mid-career professionals (5-15 years)
  const weights = [0.1, 0.2, 0.3, 0.25, 0.1, 0.05]; // 0-2, 3-5, 6-10, 11-15, 16-20, 21+ years
  const ranges = [[0, 2], [3, 5], [6, 10], [11, 15], [16, 20], [21, 30]];
  
  const random = Math.random();
  let cumulative = 0;
  
  for (let i = 0; i < weights.length; i++) {
    cumulative += weights[i];
    if (random <= cumulative) {
      const [min, max] = ranges[i];
      return Math.floor(Math.random() * (max - min + 1)) + min;
    }
  }
  
  return 5; // fallback
}

function generateSalary(experienceYears: number, specialization: string): { current: number; expected: number } {
  let baseSalary = 70000; // Starting point
  
  // Adjust base salary by specialization type
  if (specializations.includes(specialization)) {
    baseSalary = 250000; // Physician base
  } else if (nursingSpecializations.includes(specialization)) {
    baseSalary = 75000; // Nursing base
  } else {
    baseSalary = 60000; // Allied health base
  }
  
  // Adjust for experience
  const experienceMultiplier = 1 + (experienceYears * 0.03); // 3% per year
  const currentSalary = Math.floor(baseSalary * experienceMultiplier);
  const expectedSalary = Math.floor(currentSalary * (1 + Math.random() * 0.2 + 0.05)); // 5-25% increase
  
  return { current: currentSalary, expected: expectedSalary };
}

function generateJobTitle(specialization: string, experienceYears: number): string {
  if (specializations.includes(specialization)) {
    if (experienceYears < 3) return `Resident Physician, ${specialization}`;
    if (experienceYears < 7) return `Physician, ${specialization}`;
    if (experienceYears < 15) return `Senior Physician, ${specialization}`;
    return `Chief of ${specialization}`;
  }
  
  if (nursingSpecializations.includes(specialization)) {
    if (experienceYears < 2) return `Staff Nurse - ${specialization}`;
    if (experienceYears < 5) return `Registered Nurse - ${specialization}`;
    if (experienceYears < 10) return `Senior Nurse - ${specialization}`;
    return `Nurse Manager - ${specialization}`;
  }
  
  return `${specialization} Specialist`;
}

export function generateHealthcareCandidate(): Omit<Candidate, 'id' | 'created_at' | 'updated_at'> {
  const firstName = getRandomElement(firstNames);
  const lastName = getRandomElement(lastNames);
  const experienceYears = generateExperienceYears();
  
  // Determine specialization type and specific specialization
  const rand = Math.random();
  let specialization: string;
  
  if (rand < 0.4) {
    specialization = getRandomElement(specializations); // 40% physicians
  } else if (rand < 0.75) {
    specialization = getRandomElement(nursingSpecializations); // 35% nurses
  } else {
    specialization = getRandomElement(alliedHealthSpecializations); // 25% allied health
  }
  
  const jobTitle = generateJobTitle(specialization, experienceYears);
  const salary = generateSalary(experienceYears, specialization);
  const location = getRandomElement(cities);
  const employer = getRandomElement(hospitals);
  
  const candidateSkills = getRandomElements(skills, Math.floor(Math.random() * 8) + 5);
  const candidateCertifications = getRandomElements(certifications, Math.floor(Math.random() * 4) + 2);
  
  // Generate status with realistic distribution
  const statusWeights = [
    { status: 'new', weight: 0.3 },
    { status: 'active', weight: 0.4 },
    { status: 'applied', weight: 0.15 },
    { status: 'screening', weight: 0.08 },
    { status: 'interview', weight: 0.05 },
    { status: 'offer', weight: 0.015 },
    { status: 'hired', weight: 0.005 }
  ];
  
  let statusRandom = Math.random();
  let status = 'new';
  for (const { status: s, weight } of statusWeights) {
    if (statusRandom <= weight) {
      status = s;
      break;
    }
    statusRandom -= weight;
  }

  const additionalInfo = [
    `Experienced healthcare professional with ${experienceYears} years in ${specialization}.`,
    `Proven track record of delivering high-quality patient care and clinical excellence.`,
    `Strong background in interdisciplinary collaboration and evidence-based practice.`,
    `Committed to continuous professional development and staying current with medical advances.`,
    `Excellent communication skills with patients, families, and healthcare teams.`
  ].join(' ');

  return {
    first_name: firstName,
    last_name: lastName,
    email: generateEmail(firstName, lastName),
    phone: generatePhoneNumber(),
    mobile: generatePhoneNumber(),
    location: location,
    current_job_title: jobTitle,
    current_employer: employer,
    experience_years: experienceYears,
    expected_salary: salary.expected,
    current_salary: salary.current,
    highest_qualification: getRandomElement(degrees),
    specialization: specialization,
    linkedin_profile: generateLinkedInProfile(firstName, lastName),
    status: status as any,
    source: getRandomElement(['LinkedIn', 'Indeed', 'Company Website', 'Referral', 'Healthcare Recruiter', 'Job Fair']),
    skill_set: candidateSkills,
    certifications: candidateCertifications,
    additional_info: additionalInfo,
    secondary_email: '',
    fax: '',
    website: '',
    street: '',
    city: location.split(', ')[0],
    province: location.split(', ')[1],
    postal_code: '',
    country: 'United States',
    skype_id: '',
    facebook_profile: '',
    twitter_handle: '',
    email_opt_out: Math.random() < 0.1, // 10% opt out
    experience: `${experienceYears} years`,
    applied_date: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // Random date within last 90 days
    resume_url: '',
    cover_letter_url: '',
    other_attachments: [],
    owner: ''
  };
}

export function generateMultipleHealthcareCandidates(count: number): Omit<Candidate, 'id' | 'created_at' | 'updated_at'>[] {
  const candidates: Omit<Candidate, 'id' | 'created_at' | 'updated_at'>[] = [];
  
  for (let i = 0; i < count; i++) {
    candidates.push(generateHealthcareCandidate());
  }
  
  return candidates;
}
