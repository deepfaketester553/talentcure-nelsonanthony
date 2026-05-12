import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export function useIsAdmin() {
  return useQuery({
    queryKey: ['isAdmin'],
    queryFn: async () => {
      const { data, error } = await supabase.rpc('is_user_admin');
      
      if (error) {
        console.error('Error checking admin status:', error);
        return false;
      }
      
      return data as boolean;
    },
    enabled: true,
  });
}

export function useIsSuperAdmin() {
  return useQuery({
    queryKey: ['isSuperAdmin'],
    queryFn: async () => {
      const { data, error } = await supabase.rpc('is_user_super_admin');
      
      if (error) {
        console.error('Error checking super admin status:', error);
        return false;
      }
      
      return data as boolean;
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
      
      if (error) {
        console.error('Error fetching admin users:', error);
        throw error;
      }
      
      return data;
    },
  });
}