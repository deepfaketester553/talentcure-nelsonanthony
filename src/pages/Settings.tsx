
import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Settings as SettingsIcon, 
  User, 
  Bell, 
  Mail,
  Users,
  GitBranch,
  Sliders,
  Shield,
  Building2,
  Palette,
  CreditCard
} from 'lucide-react';
import { useUserRole } from '@/hooks/useRoles';
import PreferencesSettings from '@/components/settings/PreferencesSettings';
import NotificationSettings from '@/components/settings/NotificationSettings';
import AccountSettings from '@/components/settings/AccountSettings';
import UsersSettings from '@/components/settings/UsersSettings';
import PipelineSettings from '@/components/settings/PipelineSettings';
import CardOnFileRegistration from '@/components/CardOnFileRegistration';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';

type SettingsSection = 
  | 'preferences' 
  | 'notifications' 
  | 'account' 
  | 'users' 
  | 'pipelines' 
  | 'billing'
  | 'email-templates'
  | 'approval-rules'
  | 'custom-fields'
  | 'integrations'
  | 'email-settings';

const Settings = () => {
  const { data: userRole, isLoading: roleLoading } = useUserRole();
  const [activeSection, setActiveSection] = useState<SettingsSection>('preferences');
  const [showBillingModal, setShowBillingModal] = useState(false);
  const { toast } = useToast();

  console.log('Settings page loaded, userRole:', userRole);

  if (roleLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div>Loading...</div>
        </div>
      </DashboardLayout>
    );
  }

  const settingsSections = [
    {
      id: 'preferences' as SettingsSection,
      name: 'Preferences',
      icon: Sliders,
      description: 'Theme, view mode, timezone',
      access: ['admin', 'manager', 'user']
    },
    {
      id: 'notifications' as SettingsSection,
      name: 'Notifications',
      icon: Bell,
      description: 'Email and in-app toggles',
      access: ['admin', 'manager', 'user']
    },
    {
      id: 'account' as SettingsSection,
      name: 'Account',
      icon: Building2,
      description: 'Company name, logo, industry',
      access: ['admin']
    },
    {
      id: 'billing' as SettingsSection,
      name: 'Billing',
      icon: CreditCard,
      description: 'Payment methods, invoices',
      access: ['admin']
    },
    {
      id: 'users' as SettingsSection,
      name: 'Users',
      icon: Users,
      description: 'Invite users, assign roles',
      access: ['admin']
    },
    {
      id: 'pipelines' as SettingsSection,
      name: 'Pipelines',
      icon: GitBranch,
      description: 'Define recruitment stages',
      access: ['admin', 'manager']
    },
    {
      id: 'email-templates' as SettingsSection,
      name: 'Email Templates',
      icon: Mail,
      description: 'Saved email templates',
      access: ['admin', 'manager']
    },
    {
      id: 'approval-rules' as SettingsSection,
      name: 'Approval Rules',
      icon: Shield,
      description: 'Internal approval flows',
      access: ['admin']
    },
    {
      id: 'custom-fields' as SettingsSection,
      name: 'Custom Fields',
      icon: Palette,
      description: 'Custom fields for jobs/candidates',
      access: ['admin']
    },
    {
      id: 'integrations' as SettingsSection,
      name: 'Integrations',
      icon: User,
      description: 'ATS, Google Calendar, etc.',
      access: ['admin', 'manager']
    },
    {
      id: 'email-settings' as SettingsSection,
      name: 'Email Settings',
      icon: Mail,
      description: 'SMTP/SendGrid setup',
      access: ['admin']
    }
  ];

  const accessibleSections = settingsSections.filter(section => 
    section.access.includes(userRole || 'user')
  );

  const handleCardAdded = () => {
    setShowBillingModal(false);
    toast({
      title: "Card Added Successfully",
      description: "Your payment method has been saved and account activation request sent.",
    });
  };

  const renderBillingSettings = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Billing Preferences</h2>
        <p className="text-gray-600 mt-1">Manage your payment methods and billing information</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Payment Methods */}
        <Card className="healthcare-shadow">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4">Payment Methods</h3>
            
            {/* Mock saved card */}
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                    <CreditCard className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium">•••• •••• •••• 4242</p>
                    <p className="text-sm text-gray-500">Expires 12/2025</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">Update</Button>
              </div>
              
              <Button 
                variant="outline" 
                onClick={() => setShowBillingModal(true)}
                className="w-full"
              >
                Add New Card
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Subscription Status */}
        <Card className="healthcare-shadow">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4">Subscription Status</h3>
            
            <div className="space-y-4">
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-green-800">Trial Active</p>
                    <p className="text-sm text-green-600">12 days left</p>
                  </div>
                  <Button size="sm" className="bg-gradient-healthcare">
                    Upgrade Plan
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Credits Used:</span>
                  <span>38 / 50</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '76%' }}></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Invoice History */}
        <Card className="healthcare-shadow lg:col-span-2">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4">Invoice History</h3>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 border rounded">
                <div>
                  <p className="font-medium">December 2024</p>
                  <p className="text-sm text-gray-500">Trial Period - No Charge</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm">$0.00</span>
                  <Button variant="ghost" size="sm">Download</Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderSettingsContent = () => {
    switch (activeSection) {
      case 'preferences':
        return <PreferencesSettings />;
      case 'notifications':
        return <NotificationSettings />;
      case 'account':
        return <AccountSettings />;
      case 'users':
        return <UsersSettings />;
      case 'pipelines':
        return <PipelineSettings />;
      case 'billing':
        return renderBillingSettings();
      case 'email-templates':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Email Templates</h2>
              <p className="text-gray-600 mt-1">Manage your email templates</p>
            </div>
            <Card>
              <CardContent className="p-6">
                <p className="text-center text-gray-500 py-8">
                  Email Templates feature coming soon
                </p>
              </CardContent>
            </Card>
          </div>
        );
      case 'approval-rules':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Approval Rules</h2>
              <p className="text-gray-600 mt-1">Setup internal approval workflows</p>
            </div>
            <Card>
              <CardContent className="p-6">
                <p className="text-center text-gray-500 py-8">
                  Approval Rules feature coming soon
                </p>
              </CardContent>
            </Card>
          </div>
        );
      case 'custom-fields':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Custom Fields</h2>
              <p className="text-gray-600 mt-1">Define custom fields for jobs and candidates</p>
            </div>
            <Card>
              <CardContent className="p-6">
                <p className="text-center text-gray-500 py-8">
                  Custom Fields feature coming soon
                </p>
              </CardContent>
            </Card>
          </div>
        );
      case 'integrations':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Integrations</h2>
              <p className="text-gray-600 mt-1">Connect to external services</p>
            </div>
            <Card>
              <CardContent className="p-6">
                <p className="text-center text-gray-500 py-8">
                  Integrations feature coming soon
                </p>
              </CardContent>
            </Card>
          </div>
        );
      case 'email-settings':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Email Settings</h2>
              <p className="text-gray-600 mt-1">Configure SMTP and email delivery</p>
            </div>
            <Card>
              <CardContent className="p-6">
                <p className="text-center text-gray-500 py-8">
                  Email Settings feature coming soon
                </p>
              </CardContent>
            </Card>
          </div>
        );
      default:
        return <PreferencesSettings />;
    }
  };

  return (
    <DashboardLayout>
      <div className="flex h-full">
        {/* Settings Sidebar */}
        <div className="w-80 border-r bg-white p-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 mb-6">
              <SettingsIcon className="h-6 w-6" />
              <h1 className="text-xl font-bold text-gray-900">Settings</h1>
            </div>
            
            <nav className="space-y-1">
              {accessibleSections.map((section) => {
                const Icon = section.icon;
                const isActive = activeSection === section.id;
                
                return (
                  <Button
                    key={section.id}
                    variant={isActive ? "secondary" : "ghost"}
                    className={`w-full justify-start h-auto p-3 ${
                      isActive ? 'bg-blue-50 text-blue-700 border-blue-200' : 'text-gray-700 hover:bg-gray-50'
                    }`}
                    onClick={() => setActiveSection(section.id)}
                  >
                    <Icon className={`h-4 w-4 mr-3 ${isActive ? 'text-blue-700' : 'text-gray-500'}`} />
                    <div className="text-left">
                      <div className="font-medium">{section.name}</div>
                      <div className="text-xs text-gray-500">{section.description}</div>
                    </div>
                  </Button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Settings Content */}
        <div className="flex-1 p-6 overflow-auto">
          {renderSettingsContent()}
        </div>
      </div>

      {/* Add Card Modal */}
      <Dialog open={showBillingModal} onOpenChange={setShowBillingModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add Payment Method</DialogTitle>
          </DialogHeader>
          <CardOnFileRegistration
            onCardAdded={handleCardAdded}
            onSkip={() => setShowBillingModal(false)}
          />
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default Settings;
