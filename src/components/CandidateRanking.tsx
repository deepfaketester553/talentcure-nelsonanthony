
import React, { useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { CandidateRanking as RankingType } from '@/utils/candidateRanking';
import CandidateHeader from './candidate-ranking/CandidateHeader';
import ScoreBreakdown from './candidate-ranking/ScoreBreakdown';
import OverallProgress from './candidate-ranking/OverallProgress';
import InsightsSection from './candidate-ranking/InsightsSection';
import DetailedScores from './candidate-ranking/DetailedScores';
import ActionButtons from './candidate-ranking/ActionButtons';
import CandidateProfileDialog from './CandidateProfileDialog';
import { useCandidates } from '@/hooks/useCandidates';

interface CandidateRankingProps {
  ranking: RankingType;
  rank: number;
}

const CandidateRanking: React.FC<CandidateRankingProps> = ({ ranking, rank }) => {
  const [showDetails, setShowDetails] = useState(false);
  const [showProfileDialog, setShowProfileDialog] = useState(false);
  const { data: candidates = [] } = useCandidates();

  // Find the full candidate data using the candidate property from ranking
  const candidate = candidates.find(c => c.id === ranking.candidate.id);

  const handleViewProfile = () => {
    setShowProfileDialog(true);
  };

  return (
    <>
      <Card className="healthcare-shadow hover-lift">
        <CardHeader className="pb-3">
          <CandidateHeader ranking={ranking} rank={rank} />
        </CardHeader>
        
        <CardContent className="space-y-4">
          <ScoreBreakdown ranking={ranking} />
          
          <OverallProgress ranking={ranking} />

          <InsightsSection ranking={ranking} showDetails={showDetails} />

          {showDetails && <DetailedScores ranking={ranking} />}
          
          <ActionButtons 
            showDetails={showDetails} 
            onToggleDetails={() => setShowDetails(!showDetails)}
            onViewProfile={handleViewProfile}
          />
        </CardContent>
      </Card>

      <CandidateProfileDialog
        candidate={candidate || null}
        open={showProfileDialog}
        onOpenChange={setShowProfileDialog}
      />
    </>
  );
};

export default CandidateRanking;
