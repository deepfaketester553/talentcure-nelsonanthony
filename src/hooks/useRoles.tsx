
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export type Role = {
  id: string;
  name: string;
  description?: string;
  created_at: string;
};

export type UserRole = {
  id: string;
  user_id: string;
  role: string;
  created_at: string;
};

export type UserRoleType = 'admin' | 'manager' | 'user';

export type CompanyUser = {
  id: string;
  first_name?: string;
  last_name?: string;
  user_type: string;
  created_at: string;
  role: string;
};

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

export function useCompanyUsers() {
  return useQuery({
    queryKey: ['companyUsers'],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return [];

      try {
        // Get user's company from profiles
        const { data: profile } = await supabase
          .from('profiles')
          .select('company_id')
          .eq('id', user.id)
          .single();

        if (!profile?.company_id) return [];

        // Get all users with the same company_id
        const { data: profiles, error: profilesError } = await supabase
          .from('profiles')
          .select('id, first_name, last_name, user_type, created_at')
          .eq('company_id', profile.company_id);

        if (profilesError) throw profilesError;
        if (!profiles) return [];

        // Get user roles for these users
        const userIds = profiles.map(p => p.id);
        const { data: userRoles, error: userRolesError } = await supabase
          .from('user_roles')
          .select('user_id, role')
          .in('user_id', userIds);

        if (userRolesError) {
          console.warn('Error fetching user roles:', userRolesError);
        }

        // Combine the data
        const result = profiles.map(profile => ({
          ...profile,
          role: (userRoles || []).find(ur => ur.user_id === profile.id)?.role || 'user'
        }));

        return result as unknown as CompanyUser[];
      } catch (error) {
        console.error('Error fetching company users:', error);
        return [];
      }
    },
  });
}

export function useRoles() {
  return useQuery({
    queryKey: ['roles'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('roles')
        .select('*')
        .order('name');

      if (error) {
        console.error('Error fetching roles:', error);
        // Return default roles if database query fails
        return [
          { id: '1', name: 'admin', description: 'Administrator', created_at: new Date().toISOString() },
          { id: '2', name: 'manager', description: 'Manager', created_at: new Date().toISOString() },
          { id: '3', name: 'user', description: 'User', created_at: new Date().toISOString() }
        ] as Role[];
      }

      return data as Role[];
    },
  });
}

export function useInviteUser() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ email, roleId }: { email: string; roleId: string }) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      // Get current user's company info
      const { data: currentProfile } = await supabase
        .from('profiles')
        .select('company_id')
        .eq('id', user.id)
        .single();

      if (!currentProfile?.company_id) {
        throw new Error('You must be associated with a company to invite users');
      }

      // Create invitation record
      const { data, error } = await supabase
        .from('user_invitations')
        .insert({
          email,
          invited_by: user.id,
          company_id: currentProfile.company_id,
          role: roleId,
          status: 'pending'
        })
        .select()
        .single();

      if (error) throw error;

      return { success: true, data };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['companyUsers'] });
      toast({
        title: 'Success',
        description: 'Invitation sent successfully. The user will receive an email with signup instructions.',
      });
    },
    onError: (error: any) => {
      console.error('Error inviting user:', error);
      toast({
        title: 'Error',
        description: `Failed to invite user: ${error.message}`,
        variant: 'destructive',
      });
    },
  });
}

export function useCreateCompanyUser() {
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
      const { data: { user: currentUser } } = await supabase.auth.getUser();
      if (!currentUser) throw new Error('Must be authenticated to create users');

      // Get current user's company info
      const { data: currentProfile } = await supabase
        .from('profiles')
        .select('company_id')
        .eq('id', currentUser.id)
        .single();

      if (!currentProfile?.company_id) {
        throw new Error('You must be associated with a company to create users');
      }

      // For now, create an invitation instead of directly creating a user
      // In a production app, you'd need admin API access to create users directly
      const { data, error } = await supabase
        .from('user_invitations')
        .insert({
          email,
          invited_by: currentUser.id,
          company_id: currentProfile.company_id,
          role: userType,
          status: 'pending',
          first_name: firstName,
          last_name: lastName
        })
        .select()
        .single();

      if (error) throw error;

      return { success: true, message: `User invitation created for ${email}` };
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
