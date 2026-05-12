
import React from 'react';
import { Brain, Briefcase, Award, MapPin } from 'lucide-react';
import { CandidateRanking } from '@/utils/candidateRanking';

interface ScoreBreakdownProps {
  ranking: CandidateRanking;
}

const ScoreBreakdown: React.FC<ScoreBreakdownProps> = ({ ranking }) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
      <div className="text-center p-2 bg-gray-50 rounded">
        <div className="flex items-center justify-center mb-1">
          <Brain className="h-3 w-3 mr-1" />
          <span>Skills</span>
        </div>
        <div className={`font-semibold ${getScoreColor(ranking.skillsScore)}`}>
          {ranking.skillsScore}
        </div>
      </div>
      
      <div className="text-center p-2 bg-gray-50 rounded">
        <div className="flex items-center justify-center mb-1">
          <Briefcase className="h-3 w-3 mr-1" />
          <span>Experience</span>
        </div>
        <div className={`font-semibold ${getScoreColor(ranking.experienceScore)}`}>
          {ranking.experienceScore}
        </div>
      </div>
      
      <div className="text-center p-2 bg-gray-50 rounded">
        <div className="flex items-center justify-center mb-1">
          <Award className="h-3 w-3 mr-1" />
          <span>Certs</span>
        </div>
        <div className={`font-semibold ${getScoreColor(ranking.certificationScore)}`}>
          {ranking.certificationScore}
        </div>
      </div>
      
      <div className="text-center p-2 bg-gray-50 rounded">
        <div className="flex items-center justify-center mb-1">
          <MapPin className="h-3 w-3 mr-1" />
          <span>Location</span>
        </div>
        <div className={`font-semibold ${getScoreColor(ranking.locationScore)}`}>
          {ranking.locationScore}
        </div>
      </div>
    </div>
  );
};

export default ScoreBreakdown;
