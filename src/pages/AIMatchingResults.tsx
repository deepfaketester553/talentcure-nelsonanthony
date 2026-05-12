
import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  Brain, 
  ArrowLeft, 
  ThumbsUp, 
  ThumbsDown, 
  Eye, 
  UserPlus, 
  X, 
  Star,
  MapPin,
  Clock,
  Award,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { useJobs } from '@/hooks/useJobs';
import { useCandidates } from '@/hooks/useCandidates';
import { generateCandidateRankings } from '@/utils/candidateRanking';
import DashboardLayout from '@/components/DashboardLayout';
import CandidateProfileDialog from '@/components/CandidateProfileDialog';
import { useToast } from '@/hooks/use-toast';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

const AIMatchingResults = () => {
  const [searchParams] = useSearchParams();
  const jobId = searchParams.get('jobId');
  const navigate = useNavigate();
  const { toast } = useToast();
  const { data: jobs = [], isLoading: jobsLoading } = useJobs();
  const { data: candidates = [], isLoading: candidatesLoading } = useCandidates();
  
  const [rankings, setRankings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCandidate, setSelectedCandidate] = useState<any>(null);
  const [showProfileDialog, setShowProfileDialog] = useState(false);
  const [feedback, setFeedback] = useState<Record<string, 'up' | 'down' | null>>({});

  const job = jobs.find(j => j.id === jobId);

  useEffect(() => {
    if (!jobId) {
      setLoading(false);
      return;
    }

    if (jobsLoading || candidatesLoading) {
      return;
    }

    if (!job) {
      setLoading(false);
      return;
    }

    if (candidates.length > 0) {
      setLoading(true);
      // Simulate AI processing delay
      setTimeout(() => {
        const jobRankings = generateCandidateRankings(job, candidates);
        setRankings(jobRankings);
        setLoading(false);
      }, 1500);
    } else {
      setLoading(false);
    }
  }, [job, candidates, jobId, jobsLoading, candidatesLoading]);

  const handleViewProfile = (candidate: any) => {
    setSelectedCandidate(candidate);
    setShowProfileDialog(true);
  };

  const handleShortlist = (candidateId: string) => {
    toast({
      title: "Candidate Shortlisted",
      description: "Candidate has been added to your shortlist.",
    });
  };

  const handleReject = (candidateId: string) => {
    toast({
      title: "Candidate Rejected",
      description: "Candidate has been marked as not suitable.",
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
      description: `Your ${type === 'up' ? 'positive' : 'negative'} feedback helps improve our AI matching.`,
    });
  };

  const getMatchColor = (score: number) => {
    if (score >= 0.8) return 'text-green-600 bg-green-50';
    if (score >= 0.6) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getFitNotes = (ranking: any) => {
    const score = ranking.overallScore;
    if (score >= 0.8) return "Excellent fit: High skill match, close location";
    if (score >= 0.6) return "Good fit: Relevant experience and skills";
    return "Potential fit: Some skills match, requires review";
  };

  // Error states
  if (!jobId) {
    return (
      <DashboardLayout>
        <div className="text-center py-8">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No Job Selected</h2>
          <p className="text-gray-600 mb-4">Please select a job to perform AI matching.</p>
          <Button onClick={() => navigate('/ai-matching')} className="mt-4">
            Back to AI Matching
          </Button>
        </div>
      </DashboardLayout>
    );
  }

  if (jobsLoading || candidatesLoading) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <Brain className="h-12 w-12 text-blue-600 animate-spin mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Loading job and candidate data...</h3>
          <p className="text-gray-600">Please wait while we prepare your matching results</p>
        </div>
      </DashboardLayout>
    );
  }

  if (!job) {
    return (
      <DashboardLayout>
        <div className="text-center py-8">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Job Not Found</h2>
          <p className="text-gray-600 mb-4">The selected job could not be found or may have been deleted.</p>
          <Button onClick={() => navigate('/ai-matching')} className="mt-4">
            Back to AI Matching
          </Button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/ai-matching')}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to AI Matching
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <Brain className="h-6 w-6 text-blue-600" />
              AI Matching Results
            </h1>
            <p className="text-gray-600">
              Matching candidates for: <span className="font-semibold">{job.title}</span>
            </p>
          </div>
        </div>

        {/* Job Details */}
        <Card className="bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200/50">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-semibold text-blue-900">{job.title}</h2>
                <p className="text-blue-700">{job.department} • {job.location}</p>
                <p className="text-blue-600 text-sm mt-1">{job.salary_range}</p>
              </div>
              <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                {rankings.length} Candidates Found
              </Badge>
            </div>
          </CardContent>
        </Card>

        {loading ? (
          <div className="text-center py-12">
            <Brain className="h-12 w-12 text-blue-600 animate-spin mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">AI is analyzing candidates...</h3>
            <p className="text-gray-600">This may take a few moments</p>
          </div>
        ) : (
          <>
            {/* Results Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                  Matching Results ({rankings.length} candidates)
                </CardTitle>
              </CardHeader>
              <CardContent>
                {rankings.length > 0 ? (
                  <TooltipProvider>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-16">Rank</TableHead>
                          <TableHead>Name</TableHead>
                          <TableHead>Key Skills</TableHead>
                          <TableHead>Experience</TableHead>
                          <TableHead>Location</TableHead>
                          <TableHead>Match %</TableHead>
                          <TableHead>Fit Notes</TableHead>
                          <TableHead>Feedback</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {rankings.map((ranking, index) => {
                          const candidate = ranking.candidate;
                          const matchPercentage = Math.round(ranking.overallScore * 100);
                          const candidateFeedback = feedback[candidate.id];
                          
                          return (
                            <TableRow key={candidate.id} className="hover:bg-gray-50">
                              <TableCell className="font-medium">
                                {index === 0 && <Star className="h-4 w-4 text-yellow-500 inline mr-1" />}
                                #{index + 1}
                              </TableCell>
                              
                              <TableCell>
                                <div className="flex items-center gap-3">
                                  <Avatar className="h-8 w-8">
                                    <AvatarFallback className="bg-blue-100 text-blue-600 text-xs">
                                      {candidate.first_name?.[0]}{candidate.last_name?.[0]}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div>
                                    <p className="font-medium text-sm">
                                      {candidate.first_name} {candidate.last_name}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                      {candidate.specialization || 'Healthcare Professional'}
                                    </p>
                                  </div>
                                </div>
                              </TableCell>
                              
                              <TableCell>
                                <div className="flex flex-wrap gap-1">
                                  {candidate.skill_set?.slice(0, 3).map((skill: string, skillIndex: number) => (
                                    <Badge key={skillIndex} variant="secondary" className="text-xs">
                                      {skill}
                                    </Badge>
                                  )) || (
                                    <Badge variant="secondary" className="text-xs">
                                      {candidate.specialization || 'Healthcare'}
                                    </Badge>
                                  )}
                                  {candidate.skill_set && candidate.skill_set.length > 3 && (
                                    <Badge variant="outline" className="text-xs">
                                      +{candidate.skill_set.length - 3}
                                    </Badge>
                                  )}
                                </div>
                              </TableCell>
                              
                              <TableCell>
                                <div className="flex items-center gap-1">
                                  <Clock className="h-3 w-3 text-gray-400" />
                                  <span className="text-sm">
                                    {candidate.experience_years || 0} years
                                  </span>
                                </div>
                              </TableCell>
                              
                              <TableCell>
                                <div className="flex items-center gap-1">
                                  <MapPin className="h-3 w-3 text-gray-400" />
                                  <span className="text-sm">{candidate.location || 'N/A'}</span>
                                </div>
                              </TableCell>
                              
                              <TableCell>
                                <Badge className={`${getMatchColor(ranking.overallScore)}`}>
                                  {matchPercentage}%
                                </Badge>
                              </TableCell>
                              
                              <TableCell>
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <div className="flex items-center gap-1 cursor-help">
                                      <Award className="h-3 w-3 text-blue-500" />
                                      <span className="text-xs text-blue-600 underline">
                                        View Details
                                      </span>
                                    </div>
                                  </TooltipTrigger>
                                  <TooltipContent className="max-w-xs">
                                    <p className="font-medium">AI Fit Analysis:</p>
                                    <p className="text-sm">{getFitNotes(ranking)}</p>
                                    <div className="mt-2 text-xs space-y-1">
                                      <p>Skills: {Math.round(ranking.skillsScore * 100)}%</p>
                                      <p>Experience: {Math.round(ranking.experienceScore * 100)}%</p>
                                      <p>Location: {Math.round(ranking.locationScore * 100)}%</p>
                                    </div>
                                  </TooltipContent>
                                </Tooltip>
                              </TableCell>
                              
                              <TableCell>
                                <div className="flex gap-1">
                                  <Button
                                    size="sm"
                                    variant={candidateFeedback === 'up' ? 'default' : 'outline'}
                                    onClick={() => handleFeedback(candidate.id, 'up')}
                                    className="p-1 h-7 w-7"
                                  >
                                    <ThumbsUp className="h-3 w-3" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant={candidateFeedback === 'down' ? 'destructive' : 'outline'}
                                    onClick={() => handleFeedback(candidate.id, 'down')}
                                    className="p-1 h-7 w-7"
                                  >
                                    <ThumbsDown className="h-3 w-3" />
                                  </Button>
                                </div>
                              </TableCell>
                              
                              <TableCell className="text-right">
                                <div className="flex gap-1 justify-end">
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => handleViewProfile(candidate)}
                                    className="p-1 h-7 w-7"
                                  >
                                    <Eye className="h-3 w-3" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    onClick={() => handleShortlist(candidate.id)}
                                    className="p-1 h-7 w-7"
                                  >
                                    <UserPlus className="h-3 w-3" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="destructive"
                                    onClick={() => handleReject(candidate.id)}
                                    className="p-1 h-7 w-7"
                                  >
                                    <X className="h-3 w-3" />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </TooltipProvider>
                ) : (
                  <div className="text-center py-8">
                    <Brain className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No matches found</h3>
                    <p className="text-gray-600 mb-4">
                      No candidates match the selected job requirements.
                    </p>
                    <div className="space-y-2">
                      <p className="text-sm text-gray-500">
                        Try adjusting the job requirements or check back later for new candidates.
                      </p>
                      <Button 
                        variant="outline" 
                        onClick={() => navigate('/candidates')}
                        className="mr-2"
                      >
                        View All Candidates
                      </Button>
                      <Button onClick={() => navigate('/ai-matching')}>
                        Try Another Job
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </>
        )}
      </div>

      {/* Candidate Profile Dialog */}
      <CandidateProfileDialog
        candidate={selectedCandidate}
        open={showProfileDialog}
        onOpenChange={setShowProfileDialog}
      />
    </DashboardLayout>
  );
};

export default AIMatchingResults;
