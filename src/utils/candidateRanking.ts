import { Candidate } from '@/hooks/useCandidates';
import { Job } from '@/hooks/useJobs';

export interface RankingCriteria {
  skillsWeight: number;
  experienceWeight: number;
  educationWeight: number;
  locationWeight: number;
  certificationWeight: number;
  salaryCompatibilityWeight: number;
  culturalFitWeight: number;
}

export const defaultRankingCriteria: RankingCriteria = {
  skillsWeight: 0.25,
  experienceWeight: 0.20,
  educationWeight: 0.15,
  locationWeight: 0.10,
  certificationWeight: 0.10,
  salaryCompatibilityWeight: 0.10,
  culturalFitWeight: 0.10,
};

export interface CandidateRanking {
  candidate: Candidate;
  totalScore: number;
  matchPercentage: number;
  skillsScore: number;
  experienceScore: number;
  educationScore: number;
  locationScore: number;
  certificationScore: number;
  salaryCompatibilityScore: number;
  culturalFitScore: number;
  overallAssessment: string;
  strengths: string[];
  concerns: string[];
}

export const rankCandidates = (candidates: Candidate[], job: Job, criteria: RankingCriteria): CandidateRanking[] => {
  console.log('Starting candidate ranking with criteria:', criteria);
  console.log('Job details:', job);
  console.log('Number of candidates:', candidates.length);

  return candidates.map(candidate => {
    console.log(`Ranking candidate: ${candidate.first_name} ${candidate.last_name}`);
    
    const skillsScore = calculateSkillsScore(candidate, job);
    const experienceScore = calculateExperienceScore(candidate, job);
    const educationScore = calculateEducationScore(candidate, job);
    const locationScore = calculateLocationScore(candidate, job);
    const certificationScore = calculateCertificationScore(candidate, job);
    const salaryCompatibilityScore = calculateSalaryCompatibilityScore(candidate, job);
    const culturalFitScore = calculateCulturalFitScore(candidate, job);
    
    // Calculate weighted total score
    const totalScore = Math.round(
      (skillsScore * criteria.skillsWeight) +
      (experienceScore * criteria.experienceWeight) +
      (educationScore * criteria.educationWeight) +
      (locationScore * criteria.locationWeight) +
      (certificationScore * criteria.certificationWeight) +
      (salaryCompatibilityScore * criteria.salaryCompatibilityWeight) +
      (culturalFitScore * criteria.culturalFitWeight)
    );
    
    const matchPercentage = Math.min(100, Math.max(0, totalScore));
    
    // Generate basic strengths and concerns
    const strengths = generateStrengths(candidate, job, {
      skillsScore,
      experienceScore,
      educationScore,
      locationScore,
      certificationScore,
      salaryCompatibilityScore,
      culturalFitScore
    });
    
    const concerns = generateConcerns(candidate, job, {
      skillsScore,
      experienceScore,
      educationScore,
      locationScore,
      certificationScore,
      salaryCompatibilityScore,
      culturalFitScore
    });
    
    // Simple overall assessment
    const overallAssessment = `The candidate demonstrates a ${matchPercentage}% match with the job requirements.`;
    
    console.log(`Final score for ${candidate.first_name}: ${totalScore}`);
    
    return {
      candidate,
      totalScore,
      matchPercentage,
      skillsScore,
      experienceScore,
      educationScore,
      locationScore,
      certificationScore,
      salaryCompatibilityScore,
      culturalFitScore,
      overallAssessment,
      strengths,
      concerns
    };
  }).sort((a, b) => b.totalScore - a.totalScore);
};

const calculateSkillsScore = (candidate: Candidate, job: Job): number => {
  console.log('Calculating skills score...');
  if (!candidate.skill_set || !job.requirements) {
    console.log('Skills or requirements missing, returning default score.');
    return 50;
  }

  const candidateSkills = candidate.skill_set.map(skill => skill.toLowerCase());
  const jobRequirements = job.requirements.map(req => req.toLowerCase());

  const matchedSkills = candidateSkills.filter(skill => jobRequirements.includes(skill));
  const skillMatchPercentage = (matchedSkills.length / jobRequirements.length) * 100;

  console.log(`Matched skills: ${matchedSkills.length}, Total required skills: ${job.requirements.length}`);
  console.log(`Skills score: ${skillMatchPercentage}`);
  return Math.round(Math.min(100, skillMatchPercentage));
};

const calculateExperienceScore = (candidate: Candidate, job: Job): number => {
  console.log('Calculating experience score...');
  if (candidate.experience_years === undefined) {
    console.log('Candidate experience missing, returning default score.');
    return 50;
  }

  const experienceYears = candidate.experience_years || 0;
  const experienceScore = Math.min(100, (experienceYears / 10) * 100);

  console.log(`Experience years: ${experienceYears}`);
  console.log(`Experience score: ${experienceScore}`);
  return Math.round(experienceScore);
};

const calculateEducationScore = (candidate: Candidate, job: Job): number => {
  console.log('Calculating education score...');
  if (!candidate.highest_qualification) {
    console.log('Candidate qualification missing, returning default score.');
    return 50;
  }

  const qualification = candidate.highest_qualification.toLowerCase();
  let educationScore = 0;

  if (qualification.includes('phd') || qualification.includes('doctorate')) {
    educationScore = 100;
  } else if (qualification.includes('master')) {
    educationScore = 80;
  } else if (qualification.includes('bachelor')) {
    educationScore = 60;
  } else if (qualification.includes('associate')) {
    educationScore = 40;
  } else {
    educationScore = 20;
  }

  console.log(`Highest qualification: ${qualification}`);
  console.log(`Education score: ${educationScore}`);
  return Math.round(educationScore);
};

const calculateLocationScore = (candidate: Candidate, job: Job): number => {
  console.log('Calculating location score...');
  if (!candidate.location || !job.location) {
    console.log('Candidate or job location missing, returning default score.');
    return 50;
  }

  const candidateLocation = candidate.location.toLowerCase();
  const jobLocation = job.location.toLowerCase();

  const isRemote = jobLocation.includes('remote') || jobLocation.includes('anywhere');
  const isSameLocation = candidateLocation.includes(jobLocation) || jobLocation.includes(candidateLocation);

  let locationScore = 0;

  if (isRemote) {
    locationScore = 100;
  } else if (isSameLocation) {
    locationScore = 80;
  } else {
    locationScore = 40;
  }

  console.log(`Candidate location: ${candidateLocation}, Job location: ${jobLocation}`);
  console.log(`Location score: ${locationScore}`);
  return Math.round(locationScore);
};

const calculateCertificationScore = (candidate: Candidate, job: Job): number => {
  console.log('Calculating certification score...');
  if (!candidate.certifications || candidate.certifications.length === 0) {
    console.log('No certifications found for candidate, returning default score.');
    return 50;
  }

  const certifications = candidate.certifications.map(cert => cert.toLowerCase());
  let certificationScore = 0;

  if (certifications.length > 0) {
    certificationScore = 70;

    if (certifications.length > 2) {
      certificationScore = 90;
    }

    if (certifications.some(cert => cert.includes('advanced') || cert.includes('specialist'))) {
      certificationScore = 100;
    }
  }

  console.log(`Certifications: ${certifications.join(', ')}`);
  console.log(`Certification score: ${certificationScore}`);
  return Math.round(certificationScore);
};

const calculateSalaryCompatibilityScore = (candidate: Candidate, job: Job): number => {
  console.log('Calculating salary compatibility score...');
  
  const jobSalaryInfo = job.salary_range || extractSalaryFromDescription(job.description);
  const candidateExpectedSalary = candidate.expected_salary;
  const candidateCurrentSalary = candidate.current_salary;
  
  if (!jobSalaryInfo && !candidateExpectedSalary && !candidateCurrentSalary) {
    return 70;
  }
  
  let jobMinSalary = 0;
  let jobMaxSalary = 0;
  
  if (jobSalaryInfo) {
    const salaryMatch = jobSalaryInfo.match(/(\d+(?:,\d+)*(?:\.\d+)?)\s*[-–to]\s*(\d+(?:,\d+)*(?:\.\d+)?)/);
    if (salaryMatch) {
      jobMinSalary = parseFloat(salaryMatch[1].replace(/,/g, ''));
      jobMaxSalary = parseFloat(salaryMatch[2].replace(/,/g, ''));
    } else {
      const singleSalary = jobSalaryInfo.match(/(\d+(?:,\d+)*(?:\.\d+)?)\s*(?:dollars?|usd|\$)/i);
      if (singleSalary) {
        jobMinSalary = jobMaxSalary = parseFloat(singleSalary[1].replace(/,/g, ''));
      }
    }
  }
  
  let score = 70;
  
  if (candidateExpectedSalary && jobMaxSalary > 0) {
    const salaryDifference = Math.abs(candidateExpectedSalary - jobMaxSalary) / jobMaxSalary;
    
    if (salaryDifference <= 0.1) {
      score = 95;
    } else if (salaryDifference <= 0.2) {
      score = 85;
    } else if (salaryDifference <= 0.3) {
      score = 70;
    } else {
      score = 50;
    }
    
    if (candidateExpectedSalary >= jobMinSalary && candidateExpectedSalary <= jobMaxSalary) {
      score = Math.min(100, score + 15);
    }
  }
  
  console.log(`Salary compatibility score: ${score}`);
  return Math.round(score);
};

const extractSalaryFromDescription = (description: string): string | null => {
  const salaryPatterns = [
    /\$(\d+(?:,\d+)*(?:\.\d+)?)\s*[-–to]\s*\$?(\d+(?:,\d+)*(?:\.\d+)?)/i,
    /(\d+(?:,\d+)*(?:\.\d+)?)\s*[-–to]\s*(\d+(?:,\d+)*(?:\.\d+)?)\s*(?:dollars?|usd|\$)/i,
    /salary:\s*\$?(\d+(?:,\d+)*(?:\.\d+)?)/i
  ];
  
  for (const pattern of salaryPatterns) {
    const match = description.match(pattern);
    if (match) {
      return match[0];
    }
  }
  
  return null;
};

const calculateCulturalFitScore = (candidate: Candidate, job: Job): number => {
  console.log('Calculating cultural fit score...');
  
  let culturalFitScore = 75;
  
  console.log(`Cultural fit score: ${culturalFitScore}`);
  return Math.round(culturalFitScore);
};

const generateStrengths = (candidate: Candidate, job: Job, scores: {
  skillsScore: number;
  experienceScore: number;
  educationScore: number;
  locationScore: number;
  certificationScore: number;
  salaryCompatibilityScore: number;
  culturalFitScore: number;
}): string[] => {
  console.log('Generating strengths...');
  const strengths: string[] = [];
  
  if (scores.skillsScore >= 80) {
    strengths.push(`Strong skills alignment with job requirements.`);
  }
  
  if (scores.experienceScore >= 70) {
    strengths.push(`Relevant experience in similar roles.`);
  }
  
  if (scores.educationScore >= 70) {
    strengths.push(`Relevant education and qualifications.`);
  }
  
  console.log(`Generated strengths: ${strengths.length}`);
  return strengths;
};

const generateConcerns = (candidate: Candidate, job: Job, scores: {
  skillsScore: number;
  experienceScore: number;
  educationScore: number;
  locationScore: number;
  certificationScore: number;
  salaryCompatibilityScore: number;
  culturalFitScore: number;
}): string[] => {
  console.log('Generating concerns...');
  const concerns: string[] = [];
  
  if (scores.salaryCompatibilityScore < 60) {
    concerns.push(`Potential concerns regarding salary expectations.`);
  }
  
  if (scores.locationScore < 50) {
    concerns.push(`Location may not be an ideal match.`);
  }
  
  console.log(`Generated concerns: ${concerns.length}`);
  return concerns;
};

// New function for generating AI matching rankings with updated interface
export const generateCandidateRankings = (job: Job, candidates: Candidate[]) => {
  return candidates.map(candidate => {
    const skillsScore = calculateSkillsScore(candidate, job) / 100;
    const experienceScore = calculateExperienceScore(candidate, job) / 100;
    const educationScore = calculateEducationScore(candidate, job) / 100;
    const locationScore = calculateLocationScore(candidate, job) / 100;
    const certificationScore = calculateCertificationScore(candidate, job) / 100;
    const salaryCompatibilityScore = calculateSalaryCompatibilityScore(candidate, job) / 100;
    const culturalFitScore = calculateCulturalFitScore(candidate, job) / 100;
    
    // Calculate overall score (0-1 range)
    const overallScore = (
      skillsScore * 0.25 +
      experienceScore * 0.20 +
      educationScore * 0.15 +
      locationScore * 0.10 +
      certificationScore * 0.10 +
      salaryCompatibilityScore * 0.10 +
      culturalFitScore * 0.10
    );
    
    const insights = generateInsights(candidate, job, {
      skillsScore: skillsScore * 100,
      experienceScore: experienceScore * 100,
      educationScore: educationScore * 100,
      locationScore: locationScore * 100,
      certificationScore: certificationScore * 100,
      salaryCompatibilityScore: salaryCompatibilityScore * 100,
      culturalFitScore: culturalFitScore * 100
    });
    
    return {
      candidate,
      overallScore,
      skillsScore,
      experienceScore,
      educationScore,
      locationScore,
      certificationScore,
      salaryCompatibilityScore,
      culturalFitScore,
      insights
    };
  }).sort((a, b) => b.overallScore - a.overallScore);
};

const generateInsights = (candidate: Candidate, job: Job, scores: {
  skillsScore: number;
  experienceScore: number;
  educationScore: number;
  locationScore: number;
  certificationScore: number;
  salaryCompatibilityScore: number;
  culturalFitScore: number;
}): string[] => {
  const insights: string[] = [];
  
  if (scores.skillsScore >= 80) {
    insights.push("Strong skills alignment with job requirements");
  }
  
  if (scores.experienceScore >= 70) {
    insights.push("Relevant experience in similar roles");
  }
  
  if (scores.locationScore >= 80) {
    insights.push("Excellent location match");
  }
  
  if (scores.certificationScore >= 70) {
    insights.push("Relevant certifications and qualifications");
  }
  
  if (insights.length === 0) {
    insights.push("Shows potential with room for growth");
  }
  
  return insights;
};
