
import React from 'react';
import { Progress } from '@/components/ui/progress';
import { CandidateRanking } from '@/utils/candidateRanking';

interface OverallProgressProps {
  ranking: CandidateRanking;
}

const OverallProgress: React.FC<OverallProgressProps> = ({ ranking }) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <>
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Overall Assessment</span>
          <span className={`font-medium ${getScoreColor(ranking.totalScore)}`}>
            {ranking.matchPercentage}%
          </span>
        </div>
        <Progress value={ranking.matchPercentage} className="h-3" />
      </div>
      
      <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-800 font-medium">Assessment:</p>
        <p className="text-sm text-blue-700">{ranking.overallAssessment}</p>
      </div>
    </>
  );
};

export default OverallProgress;
