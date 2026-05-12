
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export type Experience = {
  id: string;
  candidate_id: string;
  company: string;
  position: string;
  start_date: string;
  end_date?: string;
  description?: string;
  created_at: string;
  updated_at: string;
};

export function useExperienceByCandidate(candidateId: string) {
  return useQuery({
    queryKey: ['experience', candidateId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('experience')
        .select('*')
        .eq('candidate_id', candidateId)
        .order('start_date', { ascending: false });
      
      if (error) throw error;
      return data as Experience[];
    },
    enabled: !!candidateId,
  });
}

export function useAddExperience() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (experience: Omit<Experience, 'id' | 'created_at' | 'updated_at'>) => {
      const { data, error } = await supabase
        .from('experience')
        .insert([experience])
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['experience', data.candidate_id] });
      toast({
        title: 'Success',
        description: 'Experience record added successfully',
      });
    },
    onError: (error) => {
      toast({
        title: 'Error',
        description: `Failed to add experience: ${error.message}`,
        variant: 'destructive',
      });
    },
  });
}
