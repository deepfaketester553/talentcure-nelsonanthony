
import { Candidate } from '@/hooks/useCandidates';

export interface ResumeData {
  personalInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    location: string;
    linkedIn?: string;
  };
  professionalSummary: string;
  experience: Array<{
    title: string;
    company: string;
    location: string;
    startDate: string;
    endDate?: string;
    description: string[];
  }>;
  education: Array<{
    degree: string;
    institution: string;
    startYear: number;
    endYear: number;
  }>;
  skills: string[];
  certifications: string[];
  languages?: Array<{
    language: string;
    proficiency: string;
  }>;
}

export function parseResumeToCandidate(resumeData: ResumeData): Omit<Candidate, 'id' | 'created_at' | 'updated_at'> {
  // Calculate experience years from work history
  const experienceYears = calculateExperienceYears(resumeData.experience);
  
  // Determine specialization from experience
  const specialization = determineSpecialization(resumeData.experience, resumeData.education);
  
  // Extract current job info
  const currentJob = resumeData.experience[0]; // Assuming first is most recent
  
  // Generate phone if not provided
  const phone = resumeData.personalInfo.phone || generatePhoneNumber();
  
  return {
    first_name: resumeData.personalInfo.firstName,
    last_name: resumeData.personalInfo.lastName,
    email: resumeData.personalInfo.email,
    phone: phone,
    mobile: phone,
    location: resumeData.personalInfo.location,
    current_job_title: currentJob?.title || '',
    current_employer: currentJob?.company || '',
    experience_years: experienceYears,
    expected_salary: estimateSalary(experienceYears, specialization),
    current_salary: estimateCurrentSalary(experienceYears, specialization),
    highest_qualification: getHighestQualification(resumeData.education),
    specialization: specialization,
    linkedin_profile: resumeData.personalInfo.linkedIn || '',
    status: 'new' as const,
    source: 'Resume Upload',
    skill_set: resumeData.skills,
    certifications: resumeData.certifications,
    additional_info: resumeData.professionalSummary,
    secondary_email: '',
    fax: '',
    website: '',
    street: '',
    city: resumeData.personalInfo.location.split(', ')[0] || '',
    province: resumeData.personalInfo.location.split(', ')[1] || '',
    postal_code: '',
    country: 'United States',
    skype_id: '',
    facebook_profile: '',
    twitter_handle: '',
    email_opt_out: false,
    experience: `${experienceYears} years`,
    applied_date: new Date().toISOString().split('T')[0],
    resume_url: '',
    cover_letter_url: '',
    other_attachments: [],
    owner: ''
  };
}

function calculateExperienceYears(experience: ResumeData['experience']): number {
  let totalMonths = 0;
  
  experience.forEach(job => {
    const startDate = new Date(job.startDate);
    const endDate = job.endDate ? new Date(job.endDate) : new Date();
    const months = (endDate.getFullYear() - startDate.getFullYear()) * 12 + 
                  (endDate.getMonth() - startDate.getMonth());
    totalMonths += months;
  });
  
  return Math.round(totalMonths / 12);
}

function determineSpecialization(experience: ResumeData['experience'], education: ResumeData['education']): string {
  // Check experience titles for specialization clues
  const experienceTitles = experience.map(exp => exp.title.toLowerCase()).join(' ');
  const educationDegrees = education.map(edu => edu.degree.toLowerCase()).join(' ');
  
  if (experienceTitles.includes('urgent care') || experienceTitles.includes('emergency')) {
    return 'Emergency Medicine';
  } else if (experienceTitles.includes('telemedicine') || experienceTitles.includes('telehealth')) {
    return 'Telemedicine';
  } else if (experienceTitles.includes('physician')) {
    return 'Internal Medicine';
  } else if (experienceTitles.includes('nurse')) {
    return 'Medical-Surgical Nursing';
  } else if (educationDegrees.includes('md') || educationDegrees.includes('medicine')) {
    return 'Internal Medicine';
  } else {
    return 'Healthcare Professional';
  }
}

function getHighestQualification(education: ResumeData['education']): string {
  if (education.length === 0) return '';
  
  // Sort by education level priority
  const priorityOrder = ['phd', 'doctorate', 'md', 'doctor', 'master', 'bachelor', 'associate'];
  
  const sortedEducation = education.sort((a, b) => {
    const aIndex = priorityOrder.findIndex(level => a.degree.toLowerCase().includes(level));
    const bIndex = priorityOrder.findIndex(level => b.degree.toLowerCase().includes(level));
    return aIndex - bIndex;
  });
  
  return sortedEducation[0].degree;
}

function estimateSalary(experienceYears: number, specialization: string): number {
  let baseSalary = 70000;
  
  // Adjust for specialization
  if (specialization.includes('Medicine') || specialization.includes('Physician')) {
    baseSalary = 200000;
  } else if (specialization.includes('Nursing')) {
    baseSalary = 75000;
  }
  
  // Adjust for experience
  const experienceMultiplier = 1 + (experienceYears * 0.05);
  const expectedSalary = Math.floor(baseSalary * experienceMultiplier * 1.15); // 15% increase expectation
  
  return expectedSalary;
}

function estimateCurrentSalary(experienceYears: number, specialization: string): number {
  let baseSalary = 70000;
  
  if (specialization.includes('Medicine') || specialization.includes('Physician')) {
    baseSalary = 200000;
  } else if (specialization.includes('Nursing')) {
    baseSalary = 75000;
  }
  
  const experienceMultiplier = 1 + (experienceYears * 0.05);
  return Math.floor(baseSalary * experienceMultiplier);
}

function generatePhoneNumber(): string {
  const areaCode = Math.floor(Math.random() * 800) + 200;
  const exchange = Math.floor(Math.random() * 800) + 200;
  const number = Math.floor(Math.random() * 9000) + 1000;
  return `${areaCode}-${exchange}-${number}`;
}

// Sample data for Lucas Rodriguez from the resume
export const lucasRodriguezResumeData: ResumeData = {
  personalInfo: {
    firstName: 'Lucas',
    lastName: 'Rodriguez',
    email: 'lucas.rodriguez@email.com',
    phone: '704-555-0123',
    location: 'Charlotte, NC',
    linkedIn: 'linkedin.com/in/lucasrodriguez'
  },
  professionalSummary: 'Experienced Urgent Care Physician with 9+ years in urgent care and telemedicine. Expertise in AI diagnostics, chronic disease management, and healthcare management. Proven track record of enhancing patient care through innovative solutions.',
  experience: [
    {
      title: 'Urgent Care Physician',
      company: 'khealth',
      location: 'Charlotte, NC',
      startDate: '2020-01-01',
      description: [
        'Manages 30+ patients per shift',
        'Reduced wait times by 20%',
        'Led AI diagnostics integration (15% accuracy improvement)',
        '200+ telemedicine consultations monthly'
      ]
    },
    {
      title: 'Associate Physician',
      company: 'MedExpress',
      location: 'Charlotte, NC',
      startDate: '2017-01-01',
      endDate: '2019-12-31',
      description: [
        'Treated 25+ patients daily',
        'Achieved 98% compliance rate',
        'Improved service delivery by 20%'
      ]
    },
    {
      title: 'Medical Officer',
      company: 'CVS Health',
      location: 'Charlotte, NC',
      startDate: '2015-01-01',
      endDate: '2016-12-31',
      description: [
        'Served 15+ patients daily',
        'Managed chronic disease programs for 200+ patients'
      ]
    }
  ],
  education: [
    {
      degree: 'Master of Science in Healthcare Management',
      institution: 'Johns Hopkins University',
      startYear: 2013,
      endYear: 2015
    },
    {
      degree: 'Doctor of Medicine (MD)',
      institution: 'University of North Carolina at Chapel Hill',
      startYear: 2009,
      endYear: 2013
    }
  ],
  skills: [
    'Telemedicine',
    'Patient Care',
    'Healthcare Management',
    'Emergency Medicine',
    'AI Diagnostics',
    'Chronic Disease Management',
    'Clinical Skills',
    'Team Leadership',
    'Healthcare Compliance',
    'Medical Education'
  ],
  certifications: [
    'Advanced Telemedicine Certification',
    'Emergency Medicine Update',
    'Board Certified Internal Medicine',
    'ACLS Certification',
    'BLS Certification'
  ],
  languages: [
    { language: 'English', proficiency: 'Native' },
    { language: 'Spanish', proficiency: 'Proficient' }
  ]
};
