
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAddCandidate } from '@/hooks/useCandidates';
import { useAuth } from '@/contexts/AuthContext';
import { generateMultipleEnhancedCandidates } from '@/utils/enhancedCandidateGenerator';

const QuickSampleGenerator = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();
  const addCandidate = useAddCandidate();
  const { user } = useAuth();

  const handleGenerate100 = async () => {
    setIsGenerating(true);
    
    try {
      console.log('Starting generation of 100 sample candidates...');
      const sampleCandidates = generateMultipleEnhancedCandidates(100);
      console.log('Generated candidates:', sampleCandidates.length);
      
      let successCount = 0;
      let errorCount = 0;

      // Add candidates one by one to avoid overwhelming the database
      for (let i = 0; i < sampleCandidates.length; i++) {
        try {
          console.log(`Adding candidate ${i + 1}/${sampleCandidates.length}`);
          // Set the owner to the current user's ID
          const candidateWithOwner = { ...sampleCandidates[i], owner: user?.id };
          await addCandidate.mutateAsync(candidateWithOwner);
          successCount++;
          // Small delay to prevent rate limiting
          await new Promise(resolve => setTimeout(resolve, 50));
        } catch (error) {
          console.error(`Failed to add candidate ${i + 1}:`, error);
          errorCount++;
          // Continue with next candidate even if one fails
        }
      }

      if (successCount > 0) {
        toast({
          title: 'Success!',
          description: `${successCount} healthcare candidates have been generated successfully.${errorCount > 0 ? ` ${errorCount} failed to generate.` : ''}`,
        });
      } else {
        toast({
          title: 'Error',
          description: 'Failed to generate any candidates. Please check the console for details.',
          variant: 'destructive',
        });
      }
    } catch (error) {
      console.error('Error generating candidates:', error);
      toast({
        title: 'Error',
        description: `Failed to generate candidates: ${error instanceof Error ? error.message : 'Unknown error'}`,
        variant: 'destructive',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5" />
          Quick Sample Data
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-gray-600">
          Generate 100 diverse healthcare professionals for testing purposes.
        </p>
        
        <Button 
          onClick={handleGenerate100} 
          disabled={isGenerating}
          className="w-full"
        >
          {isGenerating && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
          {isGenerating ? 'Generating 100 Candidates...' : 'Generate 100 Sample Candidates'}
        </Button>
      </CardContent>
    </Card>
  );
};

export default QuickSampleGenerator;
