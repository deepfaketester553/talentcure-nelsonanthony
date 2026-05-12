
import React from 'react';
import { CheckCircle, AlertTriangle, Star, TrendingDown } from 'lucide-react';
import { CandidateRanking } from '@/utils/candidateRanking';

interface InsightsSectionProps {
  ranking: CandidateRanking;
  showDetails: boolean;
}

const InsightsSection: React.FC<InsightsSectionProps> = ({ ranking, showDetails }) => {
  if (ranking.strengths.length === 0 && ranking.concerns.length === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      {ranking.strengths.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center gap-1 text-sm font-medium text-green-700">
            <CheckCircle className="h-3 w-3" />
            <span>Strengths</span>
          </div>
          <ul className="text-xs text-green-600 space-y-1">
            {ranking.strengths.slice(0, showDetails ? ranking.strengths.length : 2).map((strength, index) => (
              <li key={index} className="flex items-start gap-1">
                <Star className="h-2 w-2 mt-1 flex-shrink-0" />
                <span>{strength}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      
      {ranking.concerns.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center gap-1 text-sm font-medium text-orange-700">
            <AlertTriangle className="h-3 w-3" />
            <span>Areas of Concern</span>
          </div>
          <ul className="text-xs text-orange-600 space-y-1">
            {ranking.concerns.slice(0, showDetails ? ranking.concerns.length : 2).map((concern, index) => (
              <li key={index} className="flex items-start gap-1">
                <TrendingDown className="h-2 w-2 mt-1 flex-shrink-0" />
                <span>{concern}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default InsightsSection;
