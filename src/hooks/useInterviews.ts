
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export type Interview = {
  id: string;
  name?: string;
  candidate_id: string;
  job_id: string;
  department_id?: string;
  interviewer_id?: string;
  interviewers?: string[];
  owner?: string;
  location?: string;
  comments?: string;
  assessment_id?: string;
  scheduled_at: string;
  interview_type?: 'phone' | 'video' | 'in_person';
  status: 'scheduled' | 'completed' | 'cancelled' | 'rescheduled' | 'in_progress';
  notes?: string;
  feedback?: string;
  attachments?: string[];
  created_at: string;
  updated_at: string;
};

export function useInterviews() {
  return useQuery({
    queryKey: ['interviews'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('interviews')
        .select(`
          *,
          candidates(first_name, last_name, email),
          jobs(title, department)
        `)
        .order('scheduled_at', { ascending: true });
      
      if (error) throw error;
      return data;
    },
  });
}

export function useScheduleInterview() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (interview: Omit<Interview, 'id' | 'created_at' | 'updated_at'>) => {
      // Ensure required fields are included
      const interviewData = {
        ...interview,
        status: interview.status || 'scheduled' as const,
      };

      const { data, error } = await supabase
        .from('interviews')
        .insert([interviewData])
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['interviews'] });
      toast({
        title: 'Success',
        description: 'Interview scheduled successfully',
      });
    },
    onError: (error) => {
      toast({
        title: 'Error',
        description: `Failed to schedule interview: ${error.message}`,
        variant: 'destructive',
      });
    },
  });
}
