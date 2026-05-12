
import React from 'react';
import { useCandidates } from '@/hooks/useCandidates';
import CandidateForm from '@/components/forms/CandidateForm';
import { type Candidate } from '@/hooks/useCandidates';

interface SecuredCandidateFormProps {
  candidateId?: string;
  onCancel: () => void;
  onSuccess: (candidate?: Candidate) => void;
}

const SecuredCandidateForm = ({ candidateId, onCancel, onSuccess }: SecuredCandidateFormProps) => {
  const { data: candidates = [] } = useCandidates();
  
  // Find the candidate if candidateId is provided
  const candidate = candidateId ? candidates.find(c => c.id === candidateId) : undefined;
  
  return (
    <CandidateForm
      candidate={candidate}
      onCancel={onCancel}
      onSuccess={onSuccess}
    />
  );
};

export default SecuredCandidateForm;
