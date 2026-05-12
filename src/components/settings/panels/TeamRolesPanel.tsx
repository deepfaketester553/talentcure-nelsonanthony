
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Plus, Mail, MoreHorizontal, Shield } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useCompanyUsers, useInviteUser } from '@/hooks/useRoles';

const TeamRolesPanel = () => {
  const { data: teamMembers = [], isLoading } = useCompanyUsers();
  const inviteUser = useInviteUser();
  
  const [inviteForm, setInviteForm] = useState({
    email: '',
    role: 'user'
  });

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    inviteUser.mutate({
      email: inviteForm.email,
      roleId: inviteForm.role
    });
    setInviteForm({ email: '', role: 'user' });
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'bg-red-100 text-red-800';
      case 'manager':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
          <div className="h-20 bg-gray-200 rounded"></div>
          <div className="h-20 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold text-[#1E293B] flex items-center gap-2">
              <Users className="h-5 w-5 text-[#3C88F6]" />
              Team & Roles
            </h3>
            <p className="text-[#64748B] mt-1">Manage team members and their access permissions</p>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-[#3C88F6] hover:bg-[#3C88F6]/90 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Invite User
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Invite Team Member</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleInvite} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="invite-email">Email Address</Label>
                  <Input
                    id="invite-email"
                    type="email"
                    placeholder="user@example.com"
                    value={inviteForm.email}
                    onChange={(e) => setInviteForm(prev => ({ ...prev, email: e.target.value }))}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="invite-role">Role</Label>
                  <Select
                    value={inviteForm.role}
                    onValueChange={(value) => setInviteForm(prev => ({ ...prev, role: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="admin">Admin - Full access</SelectItem>
                      <SelectItem value="manager">Manager - Limited admin access</SelectItem>
                      <SelectItem value="user">User - Basic access</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline">Cancel</Button>
                  <Button 
                    type="submit" 
                    disabled={inviteUser.isPending}
                    className="bg-[#3C88F6] hover:bg-[#3C88F6]/90"
                  >
                    {inviteUser.isPending ? 'Sending...' : 'Send Invite'}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="space-y-4">
        {teamMembers.map((member) => (
          <Card key={member.id} className="border-gray-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#3C88F6] rounded-full flex items-center justify-center text-white font-medium">
                    {member.first_name?.[0] || 'U'}
                  </div>
                  <div>
                    <div className="font-medium text-[#1E293B]">
                      {member.first_name} {member.last_name}
                    </div>
                    <div className="text-sm text-[#64748B]">
                      Joined {new Date(member.created_at).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge className={getRoleBadgeColor(member.role)}>
                    {member.role.charAt(0).toUpperCase() + member.role.slice(1)}
                  </Badge>
                  <div className="flex items-center gap-2">
                    <Switch defaultChecked />
                    <span className="text-sm text-[#64748B]">Active</span>
                  </div>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {teamMembers.length === 0 && (
        <div className="text-center py-12">
          <Users className="h-12 w-12 text-[#64748B] mx-auto mb-4" />
          <h4 className="text-lg font-medium text-[#1E293B] mb-2">No team members yet</h4>
          <p className="text-[#64748B] mb-4">Invite your first team member to get started</p>
          <Button className="bg-[#3C88F6] hover:bg-[#3C88F6]/90 text-white">
            <Mail className="h-4 w-4 mr-2" />
            Send Invitation
          </Button>
        </div>
      )}
    </div>
  );
};

export default TeamRolesPanel;
