
import { useMutation } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export interface AIMatchRequest {
  job_title: string;
  location: string;
  specialty: string;
  license: string;
  employment_type: string;
  zipcode: string;
}

export interface AIMatchResult {
  id: string;
  full_name: string;
  title: string;
  location: string;
  similarity: number;
  distance_miles: number;
}

export function useAIMatch() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (request: AIMatchRequest): Promise<AIMatchResult[]> => {
      const { data, error } = await supabase.functions.invoke('ai-match', {
        body: request
      });

      if (error) {
        console.error('AI Match Error:', error);
        throw error;
      }

      return data || [];
    },
    onSuccess: (data) => {
      toast({
        title: 'AI Matching Complete',
        description: `Found ${data.length} matching candidates`,
      });
    },
    onError: (error) => {
      console.error('AI Match failed:', error);
      toast({
        title: 'AI Matching Failed',
        description: 'Unable to find matching candidates. Please try again.',
        variant: 'destructive',
      });
    },
  });
}
