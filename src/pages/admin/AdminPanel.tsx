import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useAdminStatus, useAdminUsers } from '@/hooks/useAdminStatus';
import { Shield, UserPlus, Users, Mail } from 'lucide-react';

interface AdminUser {
  id: string;
  user_id: string;
  email: string;
  is_super_admin: boolean;
  created_at: string;
}

const AdminPanel = () => {
  const { toast } = useToast();
  const { data: adminStatus } = useAdminStatus();
  const { data: adminUsers, refetch } = useAdminUsers();
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [loading, setLoading] = useState(false);

  // Only super admins can access this panel
  if (!adminStatus?.isSuperAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-red-500" />
              Access Denied
            </CardTitle>
            <CardDescription>
              You don't have permission to access this admin panel.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  const handleAddAdmin = async () => {
    if (!newAdminEmail.trim()) {
      toast({
        title: 'Error',
        description: 'Please enter an email address',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);
    try {
      // Call the secure RPC function to add admin by email
      const { data: result, error } = await supabase
        .rpc('add_admin_by_email', {
          admin_email: newAdminEmail.trim(),
          make_super_admin: false
        });

      if (error) {
        console.error('RPC error:', error);
        toast({
          title: 'Error',
          description: 'Failed to add admin user',
          variant: 'destructive',
        });
        return;
      }

      // Parse the JSON result from the function
      const response = result as { success: boolean; error?: string; message?: string };

      if (!response.success) {
        toast({
          title: 'Error',
          description: response.error || 'Failed to add admin user', 
          variant: 'destructive',
        });
        return;
      }

      toast({
        title: 'Success',
        description: `${newAdminEmail} has been added as an admin`,
      });

      setNewAdminEmail('');
      refetch();
    } catch (error) {
      console.error('Error adding admin:', error);
      toast({
        title: 'Error',
        description: 'An unexpected error occurred',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);  
    }
  };

  const handleRemoveAdmin = async (adminUser: AdminUser) => {
    if (adminUser.is_super_admin) {
      toast({
        title: 'Error',
        description: 'Cannot remove super admin users',
        variant: 'destructive',
      });
      return;
    }

    try {
      const { error } = await supabase
        .from('admin_users')
        .delete()
        .eq('id', adminUser.id);

      if (error) throw error;

      toast({
        title: 'Success',
        description: `${adminUser.email} has been removed from admin role`,
      });

      refetch();
    } catch (error) {
      console.error('Error removing admin:', error);
      toast({
        title: 'Error',
        description: 'Failed to remove admin user',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="container mx-auto py-8 space-y-6">
      <div className="flex items-center gap-2 mb-6">
        <Shield className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold">Admin Management Panel</h1>
      </div>

      {/* Add New Admin */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserPlus className="h-5 w-5" />
            Add New Admin
          </CardTitle>
          <CardDescription>
            Add a new user to the admin role. The user must already have an account.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-1">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="user@example.com"
                value={newAdminEmail}
                onChange={(e) => setNewAdminEmail(e.target.value)}
              />
            </div>
            <div className="flex items-end">
              <Button 
                onClick={handleAddAdmin} 
                disabled={loading}
                className="flex items-center gap-2"
              >
                <UserPlus className="h-4 w-4" />
                Add Admin
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Current Admins */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Current Admins
          </CardTitle>
          <CardDescription>
            Manage existing admin users and their permissions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {adminUsers?.map((admin) => (
              <div
                key={admin.id}
                className="flex items-center justify-between p-4 border rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{admin.email}</p>
                    <p className="text-sm text-muted-foreground">
                      Added on {new Date(admin.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={admin.is_super_admin ? 'destructive' : 'secondary'}>
                    {admin.is_super_admin ? 'Super Admin' : 'Admin'}
                  </Badge>
                  {!admin.is_super_admin && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleRemoveAdmin(admin)}
                    >
                      Remove
                    </Button>
                  )}
                </div>
              </div>
            ))}
            {!adminUsers?.length && (
              <p className="text-center text-muted-foreground py-8">
                No admin users found.
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminPanel;