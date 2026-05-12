import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export function useAdminStatus() {
  return useQuery({
    queryKey: ['adminStatus'],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return { isAdmin: false, isSuperAdmin: false };

      // Check admin status using the secure database function
      const { data: isAdminResult, error: adminError } = await supabase
        .rpc('is_user_admin');

      const { data: isSuperAdminResult, error: superAdminError } = await supabase
        .rpc('is_user_super_admin');

      if (adminError || superAdminError) {
        console.error('Error checking admin status:', adminError || superAdminError);
        return { isAdmin: false, isSuperAdmin: false };
      }

      return {
        isAdmin: Boolean(isAdminResult),
        isSuperAdmin: Boolean(isSuperAdminResult)
      };
    },
    enabled: true,
  });
}

export function useAdminUsers() {
  return useQuery({
    queryKey: ['adminUsers'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('admin_users')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data;
    },
  });
}