import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { CandidateStatus } from '@/types/candidateStatus';

export type Candidate = {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  mobile?: string;
  fax?: string;
  website?: string;
  secondary_email?: string;
  street?: string;
  city?: string;
  province?: string;
  postal_code?: string;
  country?: string;
  experience_years?: number;
  current_job_title?: string;
  current_employer?: string;
  expected_salary?: number;
  current_salary?: number;
  highest_qualification?: string;
  skill_set?: string[];
  skype_id?: string;
  additional_info?: string;
  linkedin_profile?: string;
  facebook_profile?: string;
  twitter_handle?: string;
  source?: string;
  owner?: string;
  email_opt_out?: boolean;
  specialization?: string;
  experience?: string;
  status?: CandidateStatus;
  certifications?: string[];
  location?: string;
  applied_date?: string;
  resume_url?: string;
  cover_letter_url?: string;
  other_attachments?: string[];
  created_at: string;
  updated_at: string;
};

export function useCandidates() {
  return useQuery({
    queryKey: ['candidates'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('candidates')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data as Candidate[];
    },
  });
}

export function useAddCandidate() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (candidate: Omit<Candidate, 'id' | 'created_at' | 'updated_at'>) => {
      console.log('Adding candidate with owner:', candidate.owner);
      
      // Check if user is authenticated
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) {
        throw new Error('You must be logged in to add candidates');
      }
      
      console.log('User is authenticated:', session.user.id);
      
      // Ensure status has a default value
      const candidateData = {
        ...candidate,
        status: candidate.status || 'new' as const,
        owner: candidate.owner || session.user.id, // Ensure owner is set
      };

      console.log('Inserting candidate data:', candidateData);

      const { data, error } = await supabase
        .from('candidates')
        .insert([candidateData])
        .select()
        .single();
      
      if (error) {
        console.error('Insert error:', error);
        throw error;
      }
      
      console.log('Successfully added candidate:', data);
      return data;
    },
    onSuccess: (data) => {
      console.log('Mutation success, invalidating queries');
      queryClient.invalidateQueries({ queryKey: ['candidates'] });
      toast({
        title: 'Success',
        description: 'Candidate added successfully',
      });
    },
    onError: (error) => {
      console.error('Mutation error:', error);
      toast({
        title: 'Error',
        description: `Failed to add candidate: ${error.message}`,
        variant: 'destructive',
      });
    },
  });
}

export function useUpdateCandidate() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ id, ...updates }: Partial<Candidate> & { id: string }) => {
      const { data, error } = await supabase
        .from('candidates')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['candidates'] });
      toast({
        title: 'Success',
        description: 'Candidate updated successfully',
      });
    },
    onError: (error) => {
      toast({
        title: 'Error',
        description: `Failed to update candidate: ${error.message}`,
        variant: 'destructive',
      });
    },
  });
}

export function useDeleteCandidate() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (id: string) => {
      console.log('Deleting candidate with ID:', id);
      
      const { data, error } = await supabase
        .from('candidates')
        .delete()
        .eq('id', id);
      
      if (error) {
        console.error('Supabase delete error:', error);
        throw error;
      }

      console.log('Delete successful for ID:', id);
      return data;
    },
    onSuccess: (data, id) => {
      console.log('Delete mutation succeeded for ID:', id);
      queryClient.invalidateQueries({ queryKey: ['candidates'] });
    },
    onError: (error, id) => {
      console.error('Delete mutation failed for ID:', id, 'Error:', error);
    },
  });
}
