
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export type Education = {
  id: string;
  candidate_id: string;
  institution: string;
  degree: string;
  field_of_study?: string;
  start_date?: string;
  end_date?: string;
  grade?: string;
  created_at: string;
  updated_at: string;
};

export function useEducationByCandidate(candidateId: string) {
  return useQuery({
    queryKey: ['education', candidateId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('education')
        .select('*')
        .eq('candidate_id', candidateId)
        .order('start_date', { ascending: false });
      
      if (error) throw error;
      return data as Education[];
    },
    enabled: !!candidateId,
  });
}

export function useAddEducation() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (education: Omit<Education, 'id' | 'created_at' | 'updated_at'>) => {
      const { data, error } = await supabase
        .from('education')
        .insert([education])
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['education', data.candidate_id] });
      toast({
        title: 'Success',
        description: 'Education record added successfully',
      });
    },
    onError: (error) => {
      toast({
        title: 'Error',
        description: `Failed to add education: ${error.message}`,
        variant: 'destructive',
      });
    },
  });
}
