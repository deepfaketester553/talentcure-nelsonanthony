
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Briefcase, Loader2, Database, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAddCandidate } from '@/hooks/useCandidates';
import { useAuth } from '@/contexts/AuthContext';
import { generateMultipleEnhancedCandidates } from '@/utils/enhancedCandidateGenerator';
import { generateSampleHealthcareJobs } from '@/utils/healthcareJobsGenerator';
import { useQueryClient } from '@tanstack/react-query';

const SampleDataGenerator = () => {
  const [isGeneratingCandidates, setIsGeneratingCandidates] = useState(false);
  const [isGeneratingJobs, setIsGeneratingJobs] = useState(false);
  const [candidatesGenerated, setCandidatesGenerated] = useState(false);
  const [jobsGenerated, setJobsGenerated] = useState(false);
  const { toast } = useToast();
  const addCandidate = useAddCandidate();
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const handleGenerateCandidates = async () => {
    setIsGeneratingCandidates(true);
    
    try {
      const candidates = generateMultipleEnhancedCandidates(200);
      
      // Add candidates one by one to avoid overwhelming the database
      for (let i = 0; i < candidates.length; i++) {
        // Set the owner to the current user's ID
        const candidateWithOwner = { ...candidates[i], owner: user?.id };
        await addCandidate.mutateAsync(candidateWithOwner);
        // Small delay to prevent rate limiting
        await new Promise(resolve => setTimeout(resolve, 50));
      }

      setCandidatesGenerated(true);
      toast({
        title: 'Success!',
        description: `${candidates.length} healthcare candidates have been generated successfully.`,
      });
    } catch (error) {
      console.error('Error generating candidates:', error);
      toast({
        title: 'Error',
        description: 'Failed to generate candidates. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsGeneratingCandidates(false);
    }
  };

  const handleGenerateJobs = async () => {
    setIsGeneratingJobs(true);
    
    try {
      const result = await generateSampleHealthcareJobs();
      
      // Refresh jobs data
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
      
      setJobsGenerated(true);
      toast({
        title: 'Success!',
        description: `${result.count} healthcare jobs have been generated successfully.`,
      });
    } catch (error) {
      console.error('Error generating jobs:', error);
      toast({
        title: 'Error',
        description: 'Failed to generate jobs. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsGeneratingJobs(false);
    }
  };

  const handleGenerateAll = async () => {
    if (!jobsGenerated) {
      await handleGenerateJobs();
    }
    if (!candidatesGenerated && !isGeneratingJobs) {
      await handleGenerateCandidates();
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Database className="h-6 w-6 text-blue-600" />
          Sample Healthcare Data Generator
        </CardTitle>
        <p className="text-gray-600">
          Generate realistic healthcare professionals and job postings for testing and demo purposes.
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Candidates Generator */}
          <Card className="border-2 border-dashed">
            <CardContent className="p-4 space-y-4">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-green-600" />
                <h3 className="font-semibold">Healthcare Candidates</h3>
                {candidatesGenerated && (
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Generated
                  </Badge>
                )}
              </div>
              
              <p className="text-sm text-gray-600">
                Generate 200 diverse healthcare professionals including doctors, nurses, therapists, and technicians.
              </p>
              
              <ul className="text-xs text-gray-500 space-y-1">
                <li>• Realistic names and contact information</li>
                <li>• Healthcare specializations and certifications</li>
                <li>• Experience levels and salary expectations</li>
                <li>• Skills and professional backgrounds</li>
              </ul>

              <Button 
                onClick={handleGenerateCandidates} 
                disabled={isGeneratingCandidates || candidatesGenerated}
                className="w-full"
                variant={candidatesGenerated ? "outline" : "default"}
              >
                {isGeneratingCandidates && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                {candidatesGenerated ? 'Candidates Generated' : 
                 isGeneratingCandidates ? 'Generating...' : 'Generate Candidates'}
              </Button>
            </CardContent>
          </Card>

          {/* Jobs Generator */}
          <Card className="border-2 border-dashed">
            <CardContent className="p-4 space-y-4">
              <div className="flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-blue-600" />
                <h3 className="font-semibold">Healthcare Jobs</h3>
                {jobsGenerated && (
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Generated
                  </Badge>
                )}
              </div>
              
              <p className="text-sm text-gray-600">
                Generate 10 comprehensive healthcare job postings across various specialties and departments.
              </p>
              
              <ul className="text-xs text-gray-500 space-y-1">
                <li>• Detailed job descriptions and requirements</li>
                <li>• Competitive salary ranges</li>
                <li>• Multiple job types (Full-time, Part-time, Travel)</li>
                <li>• Various healthcare departments</li>
              </ul>

              <Button 
                onClick={handleGenerateJobs} 
                disabled={isGeneratingJobs || jobsGenerated}
                className="w-full"
                variant={jobsGenerated ? "outline" : "default"}
              >
                {isGeneratingJobs && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                {jobsGenerated ? 'Jobs Generated' : 
                 isGeneratingJobs ? 'Generating...' : 'Generate Jobs'}
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Generate All Button */}
        <div className="pt-4 border-t">
          <Button 
            onClick={handleGenerateAll} 
            disabled={isGeneratingCandidates || isGeneratingJobs || (candidatesGenerated && jobsGenerated)}
            className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
            size="lg"
          >
            {(isGeneratingCandidates || isGeneratingJobs) && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
            {(candidatesGenerated && jobsGenerated) ? 'All Data Generated!' :
             (isGeneratingCandidates || isGeneratingJobs) ? 'Generating All Data...' : 'Generate All Sample Data'}
          </Button>
          
          <p className="text-xs text-gray-500 text-center mt-2">
            This will create a complete healthcare recruitment demo environment with 200 candidates
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default SampleDataGenerator;
