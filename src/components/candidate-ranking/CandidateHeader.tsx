
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { CardTitle } from '@/components/ui/card';
import { MapPin, Briefcase, TrendingUp } from 'lucide-react';
import { CandidateRanking } from '@/utils/candidateRanking';

interface CandidateHeaderProps {
  ranking: CandidateRanking;
  rank: number;
}

const CandidateHeader: React.FC<CandidateHeaderProps> = ({ ranking, rank }) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };
  
  const getScoreBadgeColor = (score: number) => {
    if (score >= 80) return 'bg-green-100 text-green-800';
    if (score >= 60) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };
  
  const getRankBadgeColor = (rank: number) => {
    if (rank === 1) return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    if (rank === 2) return 'bg-gray-100 text-gray-800 border-gray-300';
    if (rank === 3) return 'bg-orange-100 text-orange-800 border-orange-300';
    return 'bg-blue-100 text-blue-800 border-blue-300';
  };

  return (
    <div className="flex items-start justify-between">
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-2 flex-wrap">
          <Badge className={`${getRankBadgeColor(rank)} border`}>
            #{rank}
          </Badge>
          <CardTitle className="text-lg">
            {ranking.candidate.first_name} {ranking.candidate.last_name}
          </CardTitle>
          <Badge className={getScoreBadgeColor(ranking.totalScore)}>
            {ranking.matchPercentage}% Match
          </Badge>
        </div>
        
        <div className="space-y-1 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Briefcase className="h-3 w-3" />
            <span>{ranking.candidate.current_job_title || 'Position not specified'}</span>
          </div>
          
          {ranking.candidate.location && (
            <div className="flex items-center gap-2">
              <MapPin className="h-3 w-3" />
              <span>{ranking.candidate.location}</span>
            </div>
          )}
          
          {ranking.candidate.experience_years && (
            <div className="flex items-center gap-2">
              <TrendingUp className="h-3 w-3" />
              <span>{ranking.candidate.experience_years} years experience</span>
            </div>
          )}
        </div>
      </div>
      
      <div className="text-right">
        <div className={`text-2xl font-bold ${getScoreColor(ranking.totalScore)}`}>
          {ranking.totalScore}
        </div>
        <div className="text-xs text-gray-500">Score</div>
      </div>
    </div>
  );
};

export default CandidateHeader;
