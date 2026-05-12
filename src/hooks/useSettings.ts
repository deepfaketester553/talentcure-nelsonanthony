import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export type NotificationSettings = {
  id: string;
  user_id: string;
  email_notifications: boolean;
  interview_reminders: boolean;
  new_candidate_alerts: boolean;
  pipeline_updates: boolean;
  created_at: string;
  updated_at: string;
};

export type UserPreferences = {
  id: string;
  user_id: string;
  theme: string;
  view_mode: string;
  timezone: string;
  language: string;
  created_at: string;
  updated_at: string;
};

export type PipelineStage = {
  id: string;
  company_id: string;
  name: string;
  description?: string;
  order_index: number;
  color: string;
  is_default: boolean;
  created_at: string;
  updated_at: string;
};

// Notification Settings
export function useNotificationSettings() {
  return useQuery({
    queryKey: ['notificationSettings'],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return null;

      const { data, error } = await supabase
        .from('notification_settings')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching notification settings:', error);
        throw error;
      }

      // If no settings exist, create default ones
      if (!data) {
        const { data: newSettings, error: insertError } = await supabase
          .from('notification_settings')
          .insert({
            user_id: user.id,
            email_notifications: true,
            interview_reminders: true,
            new_candidate_alerts: false,
            pipeline_updates: true
          })
          .select()
          .single();

        if (insertError) throw insertError;
        return newSettings as NotificationSettings;
      }

      return data as NotificationSettings;
    },
  });
}

export function useUpdateNotificationSettings() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (settings: Partial<NotificationSettings>) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('notification_settings')
        .update(settings)
        .eq('user_id', user.id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notificationSettings'] });
      toast({
        title: 'Success',
        description: 'Notification settings updated successfully.',
      });
    },
    onError: (error: any) => {
      console.error('Error updating notification settings:', error);
      toast({
        title: 'Error',
        description: `Failed to update settings: ${error.message}`,
        variant: 'destructive',
      });
    },
  });
}

// User Preferences
export function useUserPreferences() {
  return useQuery({
    queryKey: ['userPreferences'],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return null;

      const { data, error } = await supabase
        .from('user_preferences')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching user preferences:', error);
        throw error;
      }

      // If no preferences exist, create default ones
      if (!data) {
        const { data: newPreferences, error: insertError } = await supabase
          .from('user_preferences')
          .insert({
            user_id: user.id,
            theme: 'light',
            view_mode: 'grid',
            timezone: 'UTC',
            language: 'en'
          })
          .select()
          .single();

        if (insertError) throw insertError;
        return newPreferences as UserPreferences;
      }

      return data as UserPreferences;
    },
  });
}

export function useUpdateUserPreferences() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (preferences: Partial<UserPreferences>) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('user_preferences')
        .update(preferences)
        .eq('user_id', user.id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userPreferences'] });
      toast({
        title: 'Success',
        description: 'Preferences updated successfully.',
      });
    },
    onError: (error: any) => {
      console.error('Error updating user preferences:', error);
      toast({
        title: 'Error',
        description: `Failed to update preferences: ${error.message}`,
        variant: 'destructive',
      });
    },
  });
}

// Pipeline Stages
export function usePipelineStages() {
  return useQuery({
    queryKey: ['pipelineStages'],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return [];

      const { data: profile } = await supabase
        .from('profiles')
        .select('company_id')
        .eq('id', user.id)
        .single();

      if (!profile?.company_id) return [];

      const { data, error } = await supabase
        .from('pipeline_stages')
        .select('*')
        .eq('company_id', profile.company_id)
        .order('order_index');

      if (error) {
        console.error('Error fetching pipeline stages:', error);
        throw error;
      }
      
      return data as PipelineStage[];
    },
  });
}

export function useUpdatePipelineStages() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (stages: Partial<PipelineStage>[]) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data: profile } = await supabase
        .from('profiles')
        .select('company_id')
        .eq('id', user.id)
        .single();

      if (!profile?.company_id) throw new Error('No company associated with user');

      // Delete existing stages and insert new ones
      await supabase
        .from('pipeline_stages')
        .delete()
        .eq('company_id', profile.company_id);

      // Fix the TypeScript error by ensuring all required fields are present
      const stagesToInsert = stages.map((stage, index) => ({
        company_id: profile.company_id,
        name: stage.name || `Stage ${index + 1}`,
        description: stage.description || null,
        order_index: index,
        color: stage.color || '#3B82F6',
        is_default: stage.is_default || false,
      }));

      const { data, error } = await supabase
        .from('pipeline_stages')
        .insert(stagesToInsert)
        .select();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pipelineStages'] });
      toast({
        title: 'Success',
        description: 'Pipeline stages updated successfully.',
      });
    },
    onError: (error: any) => {
      console.error('Error updating pipeline stages:', error);
      toast({
        title: 'Error',
        description: `Failed to update pipeline: ${error.message}`,
        variant: 'destructive',
      });
    },
  });
}
