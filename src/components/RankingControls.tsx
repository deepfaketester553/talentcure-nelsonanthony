import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Brain, Briefcase, GraduationCap, MapPin, Award, RotateCcw, Settings, DollarSign, Users } from 'lucide-react';
import { RankingCriteria, defaultRankingCriteria } from '@/utils/candidateRanking';
interface RankingControlsProps {
  criteria: RankingCriteria;
  onCriteriaChange: (criteria: RankingCriteria) => void;
  candidateCount: number;
  isRanking: boolean;
}
const RankingControls: React.FC<RankingControlsProps> = ({
  criteria,
  onCriteriaChange,
  candidateCount,
  isRanking
}) => {
  const handleWeightChange = (field: keyof RankingCriteria, value: number) => {
    const newCriteria = {
      ...criteria,
      [field]: value / 100
    };
    onCriteriaChange(newCriteria);
  };
  const resetToDefaults = () => {
    onCriteriaChange(defaultRankingCriteria);
  };
  const totalWeight = Object.values(criteria).reduce((sum, weight) => sum + weight, 0);
  const isValidWeights = Math.abs(totalWeight - 1) < 0.01;
  return <Card className="healthcare-shadow">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Advanced AI Ranking
          </CardTitle>
          <div className="flex items-center gap-2">
            <Badge variant={isValidWeights ? "default" : "destructive"}>
              Total: {Math.round(totalWeight * 100)}%
            </Badge>
            <Button variant="outline" size="sm" onClick={resetToDefaults} disabled={isRanking}>
              <RotateCcw className="h-3 w-3 mr-1" />
              Reset
            </Button>
          </div>
        </div>
        <p className="text-sm text-gray-600">
          Configure the AI ranking algorithm with enhanced scoring criteria. 
          {candidateCount > 0 && ` Analyzing ${candidateCount} candidates with advanced algorithms.`}
        </p>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Skills Weight */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="flex items-center gap-2">
              <Brain className="h-4 w-4 text-blue-500" />
              Skills Matching
            </Label>
            <span className="text-sm font-medium">
              {Math.round(criteria.skillsWeight * 100)}%
            </span>
          </div>
          <Slider value={[criteria.skillsWeight * 100]} onValueChange={([value]) => handleWeightChange('skillsWeight', value)} max={100} step={5} className="w-full" disabled={isRanking} />
          <p className="text-xs text-gray-500">
            Advanced semantic matching with healthcare specializations
          </p>
        </div>

        {/* Experience Weight */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-green-500" />
              Experience Analysis
            </Label>
            <span className="text-sm font-medium">
              {Math.round(criteria.experienceWeight * 100)}%
            </span>
          </div>
          <Slider value={[criteria.experienceWeight * 100]} onValueChange={([value]) => handleWeightChange('experienceWeight', value)} max={100} step={5} className="w-full" disabled={isRanking} />
          <p className="text-xs text-gray-500">
            Years of experience, role relevance, and specialization alignment
          </p>
        </div>

        {/* Education Weight */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-purple-500" />
              Educational Assessment
            </Label>
            <span className="text-sm font-medium">
              {Math.round(criteria.educationWeight * 100)}%
            </span>
          </div>
          <Slider value={[criteria.educationWeight * 100]} onValueChange={([value]) => handleWeightChange('educationWeight', value)} max={100} step={5} className="w-full" disabled={isRanking} />
          <p className="text-xs text-gray-500">
            Educational qualifications and healthcare-specific training
          </p>
        </div>

        {/* Location Weight */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-red-500" />
              Location Compatibility
            </Label>
            <span className="text-sm font-medium">
              {Math.round(criteria.locationWeight * 100)}%
            </span>
          </div>
          <Slider value={[criteria.locationWeight * 100]} onValueChange={([value]) => handleWeightChange('locationWeight', value)} max={100} step={5} className="w-full" disabled={isRanking} />
          <p className="text-xs text-gray-500">
            Geographic proximity, remote work options, and relocation factors
          </p>
        </div>

        {/* Certification Weight */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="flex items-center gap-2">
              <Award className="h-4 w-4 text-orange-500" />
              Certifications & Licenses
            </Label>
            <span className="text-sm font-medium">
              {Math.round(criteria.certificationWeight * 100)}%
            </span>
          </div>
          <Slider value={[criteria.certificationWeight * 100]} onValueChange={([value]) => handleWeightChange('certificationWeight', value)} max={100} step={5} className="w-full" disabled={isRanking} />
          <p className="text-xs text-gray-500">
            Critical, advanced, and specialty healthcare certifications
          </p>
        </div>

        {/* Salary Compatibility Weight */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-green-600" />
              Salary Compatibility
            </Label>
            <span className="text-sm font-medium">
              {Math.round(criteria.salaryCompatibilityWeight * 100)}%
            </span>
          </div>
          <Slider value={[criteria.salaryCompatibilityWeight * 100]} onValueChange={([value]) => handleWeightChange('salaryCompatibilityWeight', value)} max={100} step={5} className="w-full" disabled={isRanking} />
          <p className="text-xs text-gray-500">
            Alignment between salary expectations and job offering
          </p>
        </div>

        {/* Cultural Fit Weight */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="flex items-center gap-2">
              <Users className="h-4 w-4 text-indigo-500" />
              Cultural Fit Analysis
            </Label>
            <span className="text-sm font-medium">
              {Math.round(criteria.culturalFitWeight * 100)}%
            </span>
          </div>
          <Slider value={[criteria.culturalFitWeight * 100]} onValueChange={([value]) => handleWeightChange('culturalFitWeight', value)} max={100} step={5} className="w-full" disabled={isRanking} />
          <p className="text-xs text-gray-500">
            Values alignment, teamwork indicators, and professional development
          </p>
        </div>

        {!isValidWeights && <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800">
              ⚠️ Weights should total 100%. Current total: {Math.round(totalWeight * 100)}%
            </p>
          </div>}

        <div className="pt-4 border-t border-gray-200">
          
        </div>
      </CardContent>
    </Card>;
};
export default RankingControls;