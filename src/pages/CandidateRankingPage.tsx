
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Brain, Users, Briefcase, TrendingUp, RefreshCw, Award, Target, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import DashboardLayout from '@/components/DashboardLayout';
import CandidateLeaderboard from '@/components/CandidateLeaderboard';
import { useCandidates } from '@/hooks/useCandidates';
import { useJobs } from '@/hooks/useJobs';
import { rankCandidates, RankingCriteria, defaultRankingCriteria } from '@/utils/candidateRanking';
import { useToast } from '@/hooks/use-toast';

const CandidateRankingPage = () => {
  console.log('CandidateRankingPage component is rendering');
  
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedJobId, setSelectedJobId] = useState<string>(searchParams.get('jobId') || '');
  const [rankingCriteria, setRankingCriteria] = useState<RankingCriteria>(defaultRankingCriteria);
  const [rankings, setRankings] = useState<any[]>([]);
  const [isRanking, setIsRanking] = useState(false);
  
  const { data: candidates = [], isLoading: candidatesLoading } = useCandidates();
  const { data: jobs = [], isLoading: jobsLoading } = useJobs();
  const { toast } = useToast();

  const selectedJob = jobs.find(job => job.id === selectedJobId);

  useEffect(() => {
    console.log('CandidateRankingPage mounted, candidates:', candidates.length, 'jobs:', jobs.length);
    if (selectedJobId && candidates.length > 0 && selectedJob) {
      handleRankCandidates();
    }
  }, [selectedJobId, candidates, selectedJob, rankingCriteria]);

  const handleJobSelect = (jobId: string) => {
    console.log('Job selected:', jobId);
    setSelectedJobId(jobId);
    setSearchParams({ jobId });
    setRankings([]);
  };

  const handleRankCandidates = async () => {
    if (!selectedJob || candidates.length === 0) return;

    setIsRanking(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const rankedCandidates = rankCandidates(candidates, selectedJob, rankingCriteria);
      setRankings(rankedCandidates);
      
      toast({
        title: 'Ranking Complete',
        description: `Successfully ranked ${rankedCandidates.length} candidates for ${selectedJob.title}`,
      });
    } catch (error) {
      console.error('Error ranking candidates:', error);
      toast({
        title: 'Ranking Failed',
        description: 'There was an error ranking the candidates. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsRanking(false);
    }
  };

  const getTopCandidatesStats = () => {
    if (rankings.length === 0) return null;
    
    const avgScore = Math.round(rankings.reduce((sum, r) => sum + r.totalScore, 0) / rankings.length);
    const topScore = rankings[0]?.totalScore || 0;
    const qualifiedCount = rankings.filter(r => r.totalScore >= 70).length;
    
    return { avgScore, topScore, qualifiedCount };
  };

  const stats = getTopCandidatesStats();

  if (candidatesLoading || jobsLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p>Loading data...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <Target className="h-8 w-8 text-blue-600" />
              Candidate Ranking System
            </h1>
            <p className="text-gray-600 text-lg">Intelligent candidate evaluation and scoring system</p>
          </div>
        </div>

        {/* Job Selection */}
        <Card className="healthcare-shadow">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-xl">
              <Briefcase className="h-5 w-5" />
              Select Job Position
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="flex-1">
                <Select value={selectedJobId} onValueChange={handleJobSelect}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Choose a job position to rank candidates for..." />
                  </SelectTrigger>
                  <SelectContent>
                    {jobs.map(job => (
                      <SelectItem key={job.id} value={job.id}>
                        <div className="flex flex-col py-1">
                          <span className="font-medium text-base">{job.title}</span>
                          <span className="text-sm text-gray-500">{job.department} • {job.location}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              {selectedJob && (
                <div className="flex items-center gap-6 text-sm text-gray-600 bg-gray-50 px-4 py-3 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    <span className="font-medium">{candidates.length} candidates</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4" />
                    <span className="font-medium">{rankings.length} ranked</span>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {selectedJob && (
          <div className="space-y-6">
            {/* Analysis Controls */}
            <Card className="healthcare-shadow">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5" />
                  AI Analysis Controls
                </CardTitle>
                <p className="text-muted-foreground">
                  Intelligent candidate evaluation using advanced matching algorithms
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                  <Button 
                    onClick={handleRankCandidates}
                    disabled={isRanking}
                    className="bg-gradient-healthcare hover:opacity-90"
                    size="lg"
                  >
                    {isRanking ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Brain className="h-4 w-4 mr-2" />
                        Re-rank Candidates
                      </>
                    )}
                  </Button>
                  
                  {stats && (
                    <div className="flex gap-3 flex-wrap">
                      <Badge className="bg-blue-100 text-blue-800 px-3 py-1">
                        <Star className="h-3 w-3 mr-1" />
                        Top Score: {stats.topScore}
                      </Badge>
                      <Badge className="bg-green-100 text-green-800 px-3 py-1">
                        <Award className="h-3 w-3 mr-1" />
                        {stats.qualifiedCount} Qualified
                      </Badge>
                      <Badge className="bg-gray-100 text-gray-800 px-3 py-1">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        Avg: {stats.avgScore}
                      </Badge>
                      <Badge variant="outline">
                        {rankings.length} Candidates Analyzed
                      </Badge>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Candidate Leaderboard */}
            <CandidateLeaderboard
              rankings={rankings}
              selectedJob={selectedJob}
              isLoading={isRanking}
            />
          </div>
        )}

        {!selectedJob && jobs.length === 0 && (
          <Card className="healthcare-shadow">
            <CardContent className="p-16 text-center">
              <Briefcase className="h-16 w-16 text-gray-400 mx-auto mb-6" />
              <h3 className="text-xl font-medium text-gray-900 mb-3">No Jobs Available</h3>
              <p className="text-gray-600 text-lg">
                Create job postings first to start ranking candidates.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
};

export default CandidateRankingPage;
