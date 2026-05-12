
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export type Company = {
  id: string;
  name: string;
  industry?: string;
  size?: string;
  website?: string;
  logo_url?: string;
  created_at: string;
  updated_at: string;
};

export function useUserCompany() {
  return useQuery({
    queryKey: ['userCompany'],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      // Get user's profile to find company_id
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('company_id')
        .eq('id', user.id)
        .single();

      if (profileError) throw profileError;
      if (!profile?.company_id) return null;

      // Get company details
      const { data: company, error: companyError } = await supabase
        .from('companies')
        .select('*')
        .eq('id', profile.company_id)
        .single();

      if (companyError) throw companyError;
      return company as Company;
    },
  });
}

export function useUpdateCompany() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (updates: Partial<Company>) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      // Get user's company_id
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('company_id')
        .eq('id', user.id)
        .single();

      if (profileError) throw profileError;
      if (!profile?.company_id) throw new Error('No company associated with user');

      // Update company
      const { data: company, error: companyError } = await supabase
        .from('companies')
        .update(updates)
        .eq('id', profile.company_id)
        .select()
        .single();

      if (companyError) throw companyError;
      return company;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userCompany'] });
      toast({
        title: 'Success',
        description: 'Company updated successfully.',
      });
    },
    onError: (error: any) => {
      console.error('Error updating company:', error);
      toast({
        title: 'Error',
        description: `Failed to update company: ${error.message}`,
        variant: 'destructive',
      });
    },
  });
}

export function useCreateCompany() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ name, industry, size, website }: {
      name: string;
      industry?: string;
      size?: string;
      website?: string;
    }) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      // Create the company
      const { data: company, error: companyError } = await supabase
        .from('companies')
        .insert({
          name,
          industry,
          size,
          website
        })
        .select()
        .single();

      if (companyError) throw companyError;

      // Update user's profile to link to this company
      const { error: profileError } = await supabase
        .from('profiles')
        .update({ company_id: company.id })
        .eq('id', user.id);

      if (profileError) throw profileError;

      return company;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });
      queryClient.invalidateQueries({ queryKey: ['userCompany'] });
      queryClient.invalidateQueries({ queryKey: ['companyUsers'] });
      toast({
        title: 'Success',
        description: 'Company created successfully.',
      });
    },
    onError: (error: any) => {
      console.error('Error creating company:', error);
      toast({
        title: 'Error',
        description: `Failed to create company: ${error.message}`,
        variant: 'destructive',
      });
    },
  });
}
