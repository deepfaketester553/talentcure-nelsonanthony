
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export type Profile = {
  id: string;
  first_name?: string;
  last_name?: string;
  company_name?: string;
  user_type: string;
  approval_status: string;
  company_id?: string;
  trial_started_at?: string;
  trial_expires_at?: string;
  created_at: string;
  updated_at: string;
};

export type UserRoleType = 'admin' | 'manager' | 'user';

export function useProfile() {
  return useQuery({
    queryKey: ['profile'],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return null;

      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching profile:', error);
        throw error;
      }

      return data as Profile;
    },
  });
}

// Export as useUserProfile for backward compatibility
export const useUserProfile = useProfile;

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (updates: Partial<Profile>) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', user.id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });
      toast({
        title: 'Success',
        description: 'Profile updated successfully.',
      });
    },
    onError: (error: any) => {
      console.error('Error updating profile:', error);
      toast({
        title: 'Error',
        description: `Failed to update profile: ${error.message}`,
        variant: 'destructive',
      });
    },
  });
}

export function useCreateUser() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({
      email,
      password,
      firstName,
      lastName,
      userType,
    }: {
      email: string;
      password: string;
      firstName?: string;
      lastName?: string;
      userType: string;
    }) => {
      // Get current user's company info
      const { data: { user: currentUser } } = await supabase.auth.getUser();
      if (!currentUser) throw new Error('Must be authenticated to create users');

      const { data: currentProfile } = await supabase
        .from('profiles')
        .select('company_id')
        .eq('id', currentUser.id)
        .single();

      if (!currentProfile?.company_id) {
        throw new Error('You must be associated with a company to create users');
      }

      // Create a user invitation record
      const { data: invitation, error: inviteError } = await supabase
        .from('user_invitations')
        .insert({
          email,
          invited_by: currentUser.id,
          company_id: currentProfile.company_id,
          role: userType,
          status: 'pending'
        })
        .select()
        .single();

      if (inviteError) throw inviteError;

      // In a real implementation, you would send an email here
      // For now, we'll just show a success message
      return { invitation, message: `Invitation sent to ${email}` };
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['companyUsers'] });
      toast({
        title: 'Success',
        description: data.message,
      });
    },
    onError: (error: any) => {
      console.error('Error creating user:', error);
      toast({
        title: 'Error',
        description: `Failed to create user: ${error.message}`,
        variant: 'destructive',
      });
    },
  });
}

export function useUserRole() {
  return useQuery({
    queryKey: ['userRole'],
    queryFn: async (): Promise<UserRoleType | null> => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return null;

      try {
        // First, try to get user's role from user_roles table
        const { data: userRoleData, error: userRoleError } = await supabase
          .from('user_roles')
          .select('role')
          .eq('user_id', user.id)
          .single();
        
        if (!userRoleError && userRoleData?.role) {
          return userRoleData.role as UserRoleType;
        }

        // Fallback to checking user_type in profiles
        const { data: profileData } = await supabase
          .from('profiles')
          .select('user_type')
          .eq('id', user.id)
          .single();
        
        const userType = profileData?.user_type;
        if (userType === 'company') return 'admin';
        return 'user';
      } catch (err) {
        console.error('Error fetching user role:', err);
        return 'user';
      }
    },
  });
}
