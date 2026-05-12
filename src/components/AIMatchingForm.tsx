
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Loader2, Briefcase, Users, Rocket, Info, Sparkles } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useJobs } from '@/hooks/useJobs';
import { useCandidates } from '@/hooks/useCandidates';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { useAIMatch } from '@/hooks/useAIMatch';

const AIMatchingForm = () => {
  const [selectedJobId, setSelectedJobId] = useState('');
  
  const { data: jobs = [], isLoading: jobsLoading } = useJobs();
  const { data: candidates = [] } = useCandidates();
  const navigate = useNavigate();
  const { toast } = useToast();
  const aiMatch = useAIMatch();

  const selectedJob = jobs.find(job => job.id === selectedJobId);
  
  // Get job applicants count (mock data for now)
  const getJobApplicantsCount = (jobId: string) => {
    return Math.floor(Math.random() * 50) + 5; // Mock: 5-55 applicants
  };

  const handleStartMatching = async () => {
    if (!selectedJobId) {
      toast({
        title: "Please select a job",
        description: "Choose a job position to find matching candidates.",
        variant: "destructive"
      });
      return;
    }

    if (!selectedJob) {
      toast({
        title: "Job not found",
        description: "The selected job could not be found. Please try selecting another job.",
        variant: "destructive"
      });
      return;
    }

    // Extract location info for zipcode (using first 5 digits if it's a full location string)
    const locationParts = selectedJob.location.split(',');
    const zipcode = locationParts[locationParts.length - 1]?.trim().match(/\d{5}/)?.[0] || '10001';
    
    try {
      // Call the real AI matching function
      await aiMatch.mutateAsync({
        job_title: selectedJob.title,
        location: selectedJob.location,
        specialty: selectedJob.requirements?.[0] || '',
        license: selectedJob.requirements?.find(r => r.toLowerCase().includes('license')) || '',
        employment_type: selectedJob.job_type || 'full_time',
        zipcode: zipcode
      });
      
      // Navigate to results page
      navigate(`/ai-matching-results?jobId=${selectedJobId}`);
      
      toast({
        title: "🎯 AI Matching Complete!",
        description: "Found the best healthcare professionals using Cura AI.",
      });
    } catch (error) {
      console.error('AI matching error:', error);
      toast({
        title: "AI Matching Error",
        description: "There was an issue with AI matching. Please try again.",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Job Stats Section */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardContent className="p-6">
          <div className="flex items-center justify-center gap-8 text-center">
            <div className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-blue-600" />
              <span className="text-lg font-semibold text-gray-900">{jobs.length}</span>
              <span className="text-gray-600">Jobs</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-green-600" />
              <span className="text-lg font-semibold text-gray-900">{candidates.length}</span>
              <span className="text-gray-600">Candidates</span>
            </div>
            <div className="flex items-center gap-2">
              <Rocket className="h-5 w-5 text-purple-600" />
              <span className="text-gray-600">Start Matching</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Job Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Briefcase className="h-5 w-5" />
            Select Job Position
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {jobsLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin mr-2" />
              <span>Loading jobs...</span>
            </div>
          ) : jobs.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600 mb-4">No jobs available for AI matching.</p>
              <Button 
                onClick={() => navigate('/jobs')} 
                variant="outline"
              >
                Create Your First Job
              </Button>
            </div>
          ) : (
            <>
              <Select value={selectedJobId} onValueChange={setSelectedJobId}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Choose a job position to find matching candidates..." />
                </SelectTrigger>
                <SelectContent>
                  {jobs.map((job) => (
                    <SelectItem key={job.id} value={job.id}>
                      <div className="flex items-center justify-between w-full">
                        <span>{job.title} - {job.department}</span>
                        <Badge variant="secondary" className="ml-2">
                          {job.location}
                        </Badge>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Job Summary */}
              {selectedJob && (
                <Card className="bg-gray-50 border-gray-200">
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-gray-900">{selectedJob.title}</h3>
                          <p className="text-gray-600">{selectedJob.department}</p>
                        </div>
                        <Badge variant="outline">
                          {getJobApplicantsCount(selectedJob.id)} applicants
                        </Badge>
                      </div>
                      
                      {selectedJob.requirements && selectedJob.requirements.length > 0 && (
                        <div>
                          <p className="text-sm font-medium text-gray-700 mb-2">Top Skills Required:</p>
                          <div className="flex flex-wrap gap-2">
                            {selectedJob.requirements.slice(0, 3).map((skill, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                            {selectedJob.requirements.length > 3 && (
                              <Badge variant="outline" className="text-xs">
                                +{selectedJob.requirements.length - 3} more
                              </Badge>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}
            </>
          )}
        </CardContent>
      </Card>

      {/* AI Matching Button */}
      {jobs.length > 0 && (
        <Card>
          <CardContent className="p-6 text-center">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    onClick={handleStartMatching}
                    disabled={!selectedJobId || aiMatch.isPending || jobsLoading}
                    size="lg"
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 text-lg font-semibold"
                  >
                    {aiMatch.isPending ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Real AI is analyzing candidates...
                      </>
                    ) : (
                      <>
                        <Sparkles className="mr-2 h-5 w-5" />
                        Start AI Matching with Cura AI
                      </>
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4" />
                    <span>Uses Cura AI to intelligently match healthcare professionals to your job requirements</span>
                  </div>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            
            {aiMatch.isPending && (
              <div className="mt-4 space-y-2">
                <p className="text-gray-600 flex items-center justify-center gap-2">
                  <Sparkles className="h-4 w-4 text-purple-500 animate-pulse" />
                  Cura AI is analyzing healthcare professionals...
                </p>
                <p className="text-sm text-gray-500">
                  Evaluating qualifications, experience, licenses, and location matches
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default AIMatchingForm;
