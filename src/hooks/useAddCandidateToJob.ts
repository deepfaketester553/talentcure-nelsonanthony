
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export function useAddCandidateToJob() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ 
      candidateId, 
      jobId, 
      status = 'applied' 
    }: { 
      candidateId: string; 
      jobId: string; 
      status?: string 
    }) => {
      console.log('Adding candidate to job:', { candidateId, jobId, status });
      
      const { data, error } = await supabase.rpc('add_candidate_to_job', {
        p_candidate_id: candidateId,
        p_job_id: jobId,
        p_status: status
      });
      
      if (error) {
        console.error('Error adding candidate to job:', error);
        throw error;
      }
      
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
      toast({
        title: 'Success',
        description: 'Candidate added to job pipeline successfully',
      });
    },
    onError: (error) => {
      console.error('Error in mutation:', error);
      toast({
        title: 'Error',
        description: `Failed to add candidate to job: ${error.message}`,
        variant: 'destructive',
      });
    },
  });
}
