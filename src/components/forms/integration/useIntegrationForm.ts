
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useState } from 'react';
import { useAddIntegration, useUpdateIntegration, type Integration } from '@/hooks/useIntegrations';
import { JOB_PORTALS } from './JobPortalSelector';

const integrationSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  type: z.enum(['email', 'job_portal', 'ats', 'crm', 'voip', 'virtual_meeting']),
  status: z.enum(['active', 'inactive', 'error']).optional(),
  username: z.string().optional(),
  api_endpoint: z.string().optional(),
  api_key: z.string().optional(),
  config: z.string().optional(),
});

export type IntegrationFormData = z.infer<typeof integrationSchema>;

interface UseIntegrationFormProps {
  integration?: Integration;
  onSuccess: () => void;
}

export function useIntegrationForm({ integration, onSuccess }: UseIntegrationFormProps = { onSuccess: () => {} }) {
  const [selectedPortal, setSelectedPortal] = useState<string>('');
  const isEditing = !!integration;

  const addIntegration = useAddIntegration();
  const updateIntegration = useUpdateIntegration();

  const form = useForm<IntegrationFormData>({
    resolver: zodResolver(integrationSchema),
    defaultValues: {
      name: integration?.name || '',
      type: integration?.type || 'job_portal',
      status: integration?.status || 'active',
      username: integration?.username || '',
      api_endpoint: integration?.api_endpoint || '',
      api_key: integration?.api_key || '',
      config: integration?.config || '',
    },
  });

  const handlePortalSelect = (portalId: string) => {
    setSelectedPortal(portalId);
    const portal = JOB_PORTALS.find(p => p.id === portalId);
    
    if (portal) {
      form.setValue('name', portal.name);
      form.setValue('type', 'job_portal');
      if (portal.endpoint) {
        form.setValue('api_endpoint', portal.endpoint);
      }
    }
  };

  const onSubmit = async (data: IntegrationFormData) => {
    try {
      // Ensure required fields are present
      const integrationData = {
        name: data.name,
        type: data.type,
        status: data.status || 'active',
        username: data.username || '',
        api_endpoint: data.api_endpoint || '',
        api_key: data.api_key || '',
        config: data.config || '',
      };

      if (isEditing && integration) {
        await updateIntegration.mutateAsync({ 
          id: integration.id, 
          ...integrationData 
        });
      } else {
        await addIntegration.mutateAsync(integrationData);
      }
      
      form.reset();
      onSuccess();
    } catch (error) {
      console.error('Error saving integration:', error);
    }
  };

  const isLoading = addIntegration.isPending || updateIntegration.isPending;

  return {
    form,
    selectedPortal,
    handlePortalSelect,
    onSubmit,
    isEditing,
    isLoading,
  };
}
