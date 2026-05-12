
import React from 'react';
import { GraduationCap, DollarSign, Users } from 'lucide-react';
import { CandidateRanking } from '@/utils/candidateRanking';

interface DetailedScoresProps {
  ranking: CandidateRanking;
}

const DetailedScores: React.FC<DetailedScoresProps> = ({ ranking }) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="border-t pt-4 space-y-4">
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm flex items-center gap-1">
                <GraduationCap className="h-3 w-3" />
                Education
              </span>
              <span className={`text-sm font-medium ${getScoreColor(ranking.educationScore)}`}>
                {ranking.educationScore}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm flex items-center gap-1">
                <DollarSign className="h-3 w-3" />
                Salary Fit
              </span>
              <span className={`text-sm font-medium ${getScoreColor(ranking.salaryCompatibilityScore)}`}>
                {ranking.salaryCompatibilityScore}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm flex items-center gap-1">
                <Users className="h-3 w-3" />
                Cultural Fit
              </span>
              <span className={`text-sm font-medium ${getScoreColor(ranking.culturalFitScore)}`}>
                {ranking.culturalFitScore}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailedScores;
