
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { encryptApiKey, decryptApiKey, isEncrypted } from '@/utils/apiKeyEncryption';

export type Integration = {
  id: string;
  name: string;
  type: 'job_portal' | 'ats' | 'crm' | 'email' | 'voip' | 'virtual_meeting';
  status: 'active' | 'inactive' | 'error';
  api_endpoint?: string;
  api_key?: string;
  username?: string;
  config?: string;
  created_at: string;
  updated_at: string;
};

export function useIntegrations() {
  return useQuery({
    queryKey: ['integrations'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('integrations')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        // If user doesn't have permission to view integrations (non-admin), return empty array
        if (error.code === 'PGRST301' || error.message.includes('permission')) {
          return [];
        }
        throw new Error(error.message);
      }

      return data.map(integration => ({
        ...integration,
        config: integration.config ? JSON.stringify(integration.config) : undefined,
        api_key: integration.api_key ? decryptApiKey(integration.api_key) : undefined
      })) as Integration[];
    },
  });
}

export function useAddIntegration() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (integration: Omit<Integration, 'id' | 'created_at' | 'updated_at'>) => {
      const integrationData = {
        ...integration,
        config: integration.config ? JSON.parse(integration.config) : null,
        api_key: integration.api_key ? encryptApiKey(integration.api_key) : null
      };

      const { data, error } = await supabase
        .from('integrations')
        .insert([integrationData])
        .select()
        .single();

      if (error) {
        throw new Error(error.message);
      }

      return {
        ...data,
        config: data.config ? JSON.stringify(data.config) : undefined,
        api_key: data.api_key ? decryptApiKey(data.api_key) : undefined
      } as Integration;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['integrations'] });
      toast({
        title: 'Success',
        description: 'Integration added successfully',
      });
    },
    onError: (error) => {
      toast({
        title: 'Error',
        description: `Failed to add integration: ${error.message}`,
        variant: 'destructive',
      });
    },
  });
}

export function useUpdateIntegration() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ id, ...updates }: Partial<Integration> & { id: string }) => {
      const updateData = {
        ...updates,
        config: updates.config ? JSON.parse(updates.config) : null,
        api_key: updates.api_key ? encryptApiKey(updates.api_key) : undefined
      };

      const { data, error } = await supabase
        .from('integrations')
        .update(updateData)
        .eq('id', id)
        .select()
        .single();

      if (error) {
        throw new Error(error.message);
      }

      return {
        ...data,
        config: data.config ? JSON.stringify(data.config) : undefined,
        api_key: data.api_key ? decryptApiKey(data.api_key) : undefined
      } as Integration;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['integrations'] });
      toast({
        title: 'Success',
        description: 'Integration updated successfully',
      });
    },
    onError: (error) => {
      toast({
        title: 'Error',
        description: `Failed to update integration: ${error.message}`,
        variant: 'destructive',
      });
    },
  });
}

export function useDeleteIntegration() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('integrations')
        .delete()
        .eq('id', id);

      if (error) {
        throw new Error(error.message);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['integrations'] });
      toast({
        title: 'Success',
        description: 'Integration deleted successfully',
      });
    },
    onError: (error) => {
      toast({
        title: 'Error',
        description: `Failed to delete integration: ${error.message}`,
        variant: 'destructive',
      });
    },
  });
}
