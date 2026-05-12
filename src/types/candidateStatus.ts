
// Define the allowed candidate statuses as a constant array
export const CANDIDATE_STATUSES = [
  'applied',
  'screening', 
  'interview',
  'offer',
  'hired',
  'rejected',
  'new',
  'active',
  'on_hold'
] as const;

// Create the CandidateStatus type from the union
export type CandidateStatus = typeof CANDIDATE_STATUSES[number];

// Helper function to validate if a string is a valid candidate status
export const isValidCandidateStatus = (status: string): status is CandidateStatus => {
  return CANDIDATE_STATUSES.includes(status as CandidateStatus);
};

// Helper function to get a safe candidate status with fallback
export const getSafeCandidateStatus = (status?: string | null): CandidateStatus => {
  if (status && isValidCandidateStatus(status)) {
    return status;
  }
  return 'new';
};
