import React, { useState } from 'react';
import { Eye, Heart, ThumbsUp, ThumbsDown, MapPin, Calendar, Award, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CandidateProfileDialog from './CandidateProfileDialog';
import { useToast } from '@/hooks/use-toast';

interface CandidateRanking {
  candidate: any;
  totalScore: number;
  skillsScore: number;
  experienceScore: number;
  locationScore: number;
  educationScore: number;
  certificationScore: number;
  salaryScore: number;
  culturalFitScore: number;
  insights: string[];
}

interface CandidateLeaderboardProps {
  rankings: CandidateRanking[];
  selectedJob: any;
  isLoading?: boolean;
}

const CandidateLeaderboard: React.FC<CandidateLeaderboardProps> = ({
  rankings,
  selectedJob,
  isLoading = false
}) => {
  const [selectedCandidate, setSelectedCandidate] = useState<any>(null);
  const [showProfileDialog, setShowProfileDialog] = useState(false);
  const [shortlistedCandidates, setShortlistedCandidates] = useState<Set<string>>(new Set());
  const [rejectedCandidates, setRejectedCandidates] = useState<Set<string>>(new Set());
  const [feedback, setFeedback] = useState<Record<string, 'up' | 'down' | null>>({});
  const { toast } = useToast();

  const handleViewProfile = (candidate: any) => {
    setSelectedCandidate(candidate);
    setShowProfileDialog(true);
  };

  const handleShortlist = (candidateId: string) => {
    setShortlistedCandidates(prev => new Set([...prev, candidateId]));
    toast({
      title: "Candidate Shortlisted",
      description: "Candidate has been added to your shortlist.",
    });
  };

  const handleReject = (candidateId: string) => {
    setRejectedCandidates(prev => new Set([...prev, candidateId]));
    toast({
      title: "Candidate Rejected",
      description: "Candidate has been removed from consideration.",
      variant: "destructive",
    });
  };

  const handleFeedback = (candidateId: string, type: 'up' | 'down') => {
    setFeedback(prev => ({
      ...prev,
      [candidateId]: prev[candidateId] === type ? null : type
    }));
    toast({
      title: "Feedback Recorded",
      description: `Your ${type === 'up' ? 'positive' : 'negative'} feedback has been recorded.`,
    });
  };

  const getFitBadge = (score: number) => {
    if (score >= 90) return { label: 'Excellent fit', variant: 'default' as const, color: 'bg-green-100 text-green-800' };
    if (score >= 80) return { label: 'Great match', variant: 'secondary' as const, color: 'bg-blue-100 text-blue-800' };
    if (score >= 70) return { label: 'Good fit', variant: 'secondary' as const, color: 'bg-yellow-100 text-yellow-800' };
    if (score >= 60) return { label: 'Potential match', variant: 'outline' as const, color: 'bg-orange-100 text-orange-800' };
    return { label: 'Stretch match', variant: 'outline' as const, color: 'bg-red-100 text-red-800' };
  };

  const getMatchExplanation = (ranking: CandidateRanking) => {
    const explanations = [];
    if (ranking.skillsScore >= 80) explanations.push('Strong skill alignment');
    if (ranking.experienceScore >= 80) explanations.push('Relevant experience');
    if (ranking.locationScore >= 80) explanations.push('Location compatible');
    if (ranking.certificationScore >= 80) explanations.push('Proper certifications');
    
    return explanations.join(', ') || 'Mixed compatibility factors';
  };

  const getKeySkills = (candidate: any) => {
    if (!candidate.skill_set) return [];
    return candidate.skill_set.slice(0, 4);
  };

  const getLocationString = (candidate: any) => {
    if (candidate.province) return candidate.province;
    if (candidate.city && candidate.country) return `${candidate.city}, ${candidate.country}`;
    if (candidate.location) return candidate.location;
    return 'Remote';
  };

  if (isLoading) {
    return (
      <Card className="healthcare-shadow">
        <CardContent className="p-16 text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-6"></div>
          <h3 className="text-xl font-medium mb-3">Analyzing {rankings.length || 354} candidates...</h3>
          <p className="text-muted-foreground text-lg">
            Evaluating candidate profiles against job requirements
          </p>
        </CardContent>
      </Card>
    );
  }

  if (rankings.length === 0) {
    return (
      <Card className="healthcare-shadow">
        <CardContent className="p-16 text-center">
          <Award className="h-16 w-16 text-muted-foreground mx-auto mb-6" />
          <h3 className="text-xl font-medium mb-3">No candidates to rank</h3>
          <p className="text-muted-foreground text-lg">
            Add candidates to see AI-powered rankings for this position.
          </p>
        </CardContent>
      </Card>
    );
  }

  // Get top 3 candidates
  const topCandidates = rankings.slice(0, 3);
  const remainingCandidates = rankings.slice(3);

  return (
    <TooltipProvider>
      <div className="space-y-6">
        {/* Top 3 Suggested Matches */}
        {topCandidates.length > 0 && (
          <Card className="healthcare-shadow border-l-4 border-l-primary">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-xl">
                <Award className="h-5 w-5 text-primary" />
                Top 3 Suggested Matches
              </CardTitle>
              <p className="text-muted-foreground">
                Best candidates for {selectedJob?.title} based on AI analysis
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {topCandidates.map((ranking, index) => {
                  const isShortlisted = shortlistedCandidates.has(ranking.candidate.id);
                  const isRejected = rejectedCandidates.has(ranking.candidate.id);
                  const candidateFeedback = feedback[ranking.candidate.id];
                  const fitBadge = getFitBadge(ranking.totalScore);
                  
                  return (
                    <Card key={ranking.candidate.id} className={`relative hover:shadow-lg transition-shadow ${isRejected ? 'opacity-50' : ''}`}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10">
                              <AvatarFallback className="bg-primary/10 text-primary">
                                {ranking.candidate.first_name?.[0]}{ranking.candidate.last_name?.[0]}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-sm">#{index + 1}</span>
                                <h4 className="font-semibold">
                                  {ranking.candidate.first_name} {ranking.candidate.last_name}
                                </h4>
                              </div>
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <MapPin className="h-3 w-3" />
                                {getLocationString(ranking.candidate)}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-primary">{ranking.totalScore}</div>
                            <div className="text-xs text-muted-foreground">Match %</div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className="flex flex-wrap gap-1">
                            {getKeySkills(ranking.candidate).map((skill, idx) => (
                              <Badge key={idx} variant="secondary" className="text-xs px-2 py-1">
                                {skill}
                              </Badge>
                            ))}
                          </div>

                          <div className="flex items-center justify-between">
                            <Badge className={fitBadge.color}>
                              {fitBadge.label}
                            </Badge>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Calendar className="h-3 w-3" />
                              {ranking.candidate.experience_years || 0}y exp
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-2">
                            <div className="flex gap-1">
                              <Button
                                variant="ghost"
                                size="sm"
                                className={`h-8 w-8 p-0 ${candidateFeedback === 'up' ? 'bg-green-100 text-green-600' : ''}`}
                                onClick={() => handleFeedback(ranking.candidate.id, 'up')}
                              >
                                <ThumbsUp className="h-3 w-3" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className={`h-8 w-8 p-0 ${candidateFeedback === 'down' ? 'bg-red-100 text-red-600' : ''}`}
                                onClick={() => handleFeedback(ranking.candidate.id, 'down')}
                              >
                                <ThumbsDown className="h-3 w-3" />
                              </Button>
                            </div>
                            <div className="flex gap-1">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleViewProfile(ranking.candidate)}
                              >
                                <Eye className="h-3 w-3 mr-1" />
                                View
                              </Button>
                              {!isRejected && (
                                <Button
                                  variant={isShortlisted ? "secondary" : "default"}
                                  size="sm"
                                  onClick={() => handleShortlist(ranking.candidate.id)}
                                  disabled={isShortlisted}
                                >
                                  <Heart className="h-3 w-3 mr-1" />
                                  {isShortlisted ? 'Listed' : 'Shortlist'}
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Full Candidate Leaderboard Table */}
        <Card className="healthcare-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              Candidate Leaderboard
            </CardTitle>
            <p className="text-muted-foreground">
              Complete ranking of all {rankings.length} candidates for {selectedJob?.title}
            </p>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-16">Rank</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Key Skills</TableHead>
                    <TableHead className="w-24">Experience</TableHead>
                    <TableHead className="w-24">Location</TableHead>
                    <TableHead>Fit Notes</TableHead>
                    <TableHead className="w-48">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rankings.map((ranking, index) => {
                    const isShortlisted = shortlistedCandidates.has(ranking.candidate.id);
                    const isRejected = rejectedCandidates.has(ranking.candidate.id);
                    const candidateFeedback = feedback[ranking.candidate.id];
                    const fitBadge = getFitBadge(ranking.totalScore);
                    
                    return (
                      <TableRow key={ranking.candidate.id} className={isRejected ? 'opacity-50' : ''}>
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            <span className="text-lg font-bold text-primary">#{index + 1}</span>
                          </div>
                        </TableCell>
                        
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback className="bg-primary/10 text-primary text-xs">
                                {ranking.candidate.first_name?.[0]}{ranking.candidate.last_name?.[0]}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium">
                                {ranking.candidate.first_name} {ranking.candidate.last_name}
                              </div>
                              <div className="text-xs text-muted-foreground">
                                {ranking.candidate.current_job_title || 'Healthcare Professional'}
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {getKeySkills(ranking.candidate).map((skill, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </TableCell>
                        
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3 text-muted-foreground" />
                            <span className="text-sm">{ranking.candidate.experience_years || 0}y</span>
                          </div>
                        </TableCell>
                        
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <MapPin className="h-3 w-3 text-muted-foreground" />
                            <span className="text-sm">{getLocationString(ranking.candidate)}</span>
                          </div>
                        </TableCell>
                        
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Badge className={fitBadge.color}>
                                  {fitBadge.label}
                                </Badge>
                              </TooltipTrigger>
                              <TooltipContent>
                                <div className="max-w-xs">
                                  <div className="font-medium mb-1">{ranking.totalScore}% Match</div>
                                  <div className="text-sm">{getMatchExplanation(ranking)}</div>
                                </div>
                              </TooltipContent>
                            </Tooltip>
                            <span className="text-lg font-bold text-primary">{ranking.totalScore}%</span>
                          </div>
                        </TableCell>
                        
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <div className="flex gap-1 mr-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                className={`h-8 w-8 p-0 ${candidateFeedback === 'up' ? 'bg-green-100 text-green-600' : ''}`}
                                onClick={() => handleFeedback(ranking.candidate.id, 'up')}
                              >
                                <ThumbsUp className="h-3 w-3" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className={`h-8 w-8 p-0 ${candidateFeedback === 'down' ? 'bg-red-100 text-red-600' : ''}`}
                                onClick={() => handleFeedback(ranking.candidate.id, 'down')}
                              >
                                <ThumbsDown className="h-3 w-3" />
                              </Button>
                            </div>
                            
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleViewProfile(ranking.candidate)}
                            >
                              <Eye className="h-3 w-3 mr-1" />
                              View
                            </Button>
                            
                            {!isRejected && (
                              <Button
                                variant={isShortlisted ? "secondary" : "default"}
                                size="sm"
                                onClick={() => handleShortlist(ranking.candidate.id)}
                                disabled={isShortlisted}
                              >
                                <Heart className="h-3 w-3 mr-1" />
                                {isShortlisted ? 'Listed' : 'Shortlist'}
                              </Button>
                            )}
                            
                            {!isShortlisted && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleReject(ranking.candidate.id)}
                                disabled={isRejected}
                                className="text-destructive hover:text-destructive"
                              >
                                <X className="h-3 w-3" />
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <CandidateProfileDialog
          candidate={selectedCandidate}
          open={showProfileDialog}
          onOpenChange={setShowProfileDialog}
        />
      </div>
    </TooltipProvider>
  );
};

export default CandidateLeaderboard;