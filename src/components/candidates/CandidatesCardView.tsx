
import React from 'react';
import { Candidate } from "@/hooks/useCandidates";
import CandidateCard from "@/components/CandidateCard";

interface CandidatesCardViewProps {
  candidates: Candidate[];
  onEdit: (candidate: Candidate) => void;
  onView: (candidate: Candidate) => void;
  onVideoInterview: (candidate: Candidate) => void;
  onCreateOffer: (candidate: Candidate) => void;
  onCreateAppointment: (candidate: Candidate) => void;
  onUnlockProfile: (candidate: Candidate) => void;
}

const CandidatesCardView = ({ 
  candidates, 
  onEdit, 
  onView, 
  onVideoInterview, 
  onCreateOffer, 
  onCreateAppointment, 
  onUnlockProfile 
}: CandidatesCardViewProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {candidates.map((candidate) => (
        <CandidateCard
          key={candidate.id}
          candidate={candidate}
          onEdit={onEdit}
          showActions={true}
        />
      ))}
    </div>
  );
};

export default CandidatesCardView;
