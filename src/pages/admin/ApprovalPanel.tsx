
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { Check, X, Mail, Clock, Shield } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

interface PendingUser {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  created_at: string;
  approval_status: string;
  is_admin?: boolean;
  is_super_admin?: boolean;
}

const ApprovalPanel = () => {
  const [pendingUsers, setPendingUsers] = useState<PendingUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    fetchPendingUsers();
  }, []);

  const fetchPendingUsers = async () => {
    try {
      // Get users with their admin status from profiles and admin_users tables
      const { data, error } = await supabase
        .from('profiles')
        .select(`
          id,
          first_name,
          last_name,
          created_at,
          approval_status
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;

      // Get admin status and emails for each user
      const usersWithDetails = await Promise.all(
        (data || []).map(async (profile) => {
          try {
            // Get auth user data for email
            const { data: authUser } = await supabase.auth.admin.getUserById(profile.id);
            const email = authUser.user?.email || 'No email found';
            
            // Check admin status from admin_users table
            const { data: adminData } = await supabase
              .from('admin_users')
              .select('is_super_admin')
              .eq('user_id', profile.id)
              .single();
            
            return {
              ...profile,
              email,
              is_admin: adminData ? true : false,
              is_super_admin: adminData?.is_super_admin || false
            };
          } catch (error) {
            console.error('Error fetching user details:', error);
            return {
              ...profile,
              email: 'Email unavailable',
              is_admin: false,
              is_super_admin: false
            };
          }
        })
      );

      setPendingUsers(usersWithDetails);
    } catch (error) {
      console.error('Error fetching users:', error);
      toast({
        title: 'Error',
        description: 'Failed to load users',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleApproveUser = async (userId: string) => {
    setActionLoading(userId);
    try {
      // Call the approve_user function
      const { data, error } = await supabase.rpc('approve_user', {
        user_uuid: userId
      });

      if (error) throw error;

      toast({
        title: 'User Approved',
        description: 'User has been approved and will receive welcome credits.',
      });

      // Refresh the user list
      await fetchPendingUsers();

    } catch (error) {
      console.error('Error approving user:', error);
      toast({
        title: 'Error',
        description: 'Failed to approve user. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setActionLoading(null);
    }
  };

  const handleRejectUser = async (userId: string) => {
    setActionLoading(userId);
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ approval_status: 'rejected' })
        .eq('id', userId);

      if (error) throw error;

      toast({
        title: 'User Rejected',
        description: 'User application has been rejected.',
      });

      // Refresh the user list
      await fetchPendingUsers();

    } catch (error) {
      console.error('Error rejecting user:', error);
      toast({
        title: 'Error',
        description: 'Failed to reject user. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setActionLoading(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading users...</p>
        </div>
      </div>
    );
  }

  const pendingUsersOnly = pendingUsers.filter(user => user.approval_status === 'pending');
  const approvedUsers = pendingUsers.filter(user => user.approval_status === 'approved');
  const rejectedUsers = pendingUsers.filter(user => user.approval_status === 'rejected');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 p-6">
      <Helmet>
        <title>Admin Approval Panel - TalentCure</title>
        <meta name="description" content="Approve or reject pending user registrations for TalentCure." />
      </Helmet>

      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">User Management Panel</h1>
          <p className="text-gray-600 mt-2">Review and manage user registrations</p>
        </div>

        <div className="grid gap-6">
          {/* Pending Users */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-yellow-600" />
                Pending Approval ({pendingUsersOnly.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {pendingUsersOnly.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Check className="h-12 w-12 text-green-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">All caught up!</h3>
                  <p className="text-gray-600">No pending user approvals at this time.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {pendingUsersOnly.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg bg-yellow-50">
                      <div className="flex items-start space-x-4">
                        <div className="p-2 bg-yellow-100 rounded-full">
                          <Mail className="h-5 w-5 text-yellow-600" />
                        </div>
                        <div>
                           <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                             {user.first_name} {user.last_name}
                             {user.is_super_admin && (
                               <Badge className="bg-purple-100 text-purple-800">
                                 <Shield className="h-3 w-3 mr-1" />
                                 Super Admin
                               </Badge>
                             )}
                             {user.is_admin && !user.is_super_admin && (
                               <Badge className="bg-blue-100 text-blue-800">
                                 <Shield className="h-3 w-3 mr-1" />
                                 Admin
                               </Badge>
                             )}
                           </h3>
                          <p className="text-gray-600">{user.email}</p>
                          <span className="text-xs text-gray-500">
                            Registered: {new Date(user.created_at).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          onClick={() => handleRejectUser(user.id)}
                          variant="outline"
                          size="sm"
                          disabled={actionLoading === user.id}
                        >
                          <X className="h-4 w-4 mr-1" />
                          Reject
                        </Button>
                        <Button
                          onClick={() => handleApproveUser(user.id)}
                          size="sm"
                          className="bg-green-600 hover:bg-green-700"
                          disabled={actionLoading === user.id}
                        >
                          <Check className="h-4 w-4 mr-1" />
                          {actionLoading === user.id ? 'Approving...' : 'Approve'}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Approved Users */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-600" />
                Approved Users ({approvedUsers.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {approvedUsers.map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-3 border rounded-lg bg-green-50">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-green-100 rounded-full">
                        <Check className="h-4 w-4 text-green-600" />
                      </div>
                      <div>
                         <div className="font-medium flex items-center gap-2">
                           {user.first_name} {user.last_name}
                           {user.is_super_admin && (
                             <Badge className="bg-purple-100 text-purple-800">
                               <Shield className="h-3 w-3 mr-1" />
                               Super Admin
                             </Badge>
                           )}
                           {user.is_admin && !user.is_super_admin && (
                             <Badge className="bg-blue-100 text-blue-800">
                               <Shield className="h-3 w-3 mr-1" />
                               Admin
                             </Badge>
                           )}
                         </div>
                        <div className="text-sm text-gray-600">{user.email}</div>
                      </div>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Approved</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Rejected Users */}
          {rejectedUsers.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <X className="h-5 w-5 text-red-600" />
                  Rejected Users ({rejectedUsers.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {rejectedUsers.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-3 border rounded-lg bg-red-50">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-red-100 rounded-full">
                          <X className="h-4 w-4 text-red-600" />
                        </div>
                        <div>
                          <div className="font-medium">{user.first_name} {user.last_name}</div>
                          <div className="text-sm text-gray-600">{user.email}</div>
                        </div>
                      </div>
                      <Badge className="bg-red-100 text-red-800">Rejected</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default ApprovalPanel;
