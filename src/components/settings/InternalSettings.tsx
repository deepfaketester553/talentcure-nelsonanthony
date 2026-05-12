
import React, { useState } from 'react';
import { X, Building2, Mail, Users, User, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import CompanyDetailsPanel from './panels/CompanyDetailsPanel';
import EmailTemplatesPanel from './panels/EmailTemplatesPanel';
import TeamRolesPanel from './panels/TeamRolesPanel';
import BillingPreferencesPanel from './panels/BillingPreferencesPanel';
import ProfileInfoPanel from './panels/ProfileInfoPanel';

type SettingsSection = 
  | 'profile-info'
  | 'company-details'
  | 'email-templates'
  | 'team-roles'
  | 'billing-preferences';

interface InternalSettingsProps {
  onClose: () => void;
}

const InternalSettings = ({ onClose }: InternalSettingsProps) => {
  const [activeSection, setActiveSection] = useState<SettingsSection>('profile-info');

  const settingsSections = [
    {
      id: 'profile-info' as SettingsSection,
      name: 'Profile Info',
      icon: User,
      description: 'Update your personal information'
    },
    {
      id: 'company-details' as SettingsSection,
      name: 'Company Details',
      icon: Building2,
      description: 'Edit company/facility info'
    },
    {
      id: 'email-templates' as SettingsSection,
      name: 'Email Templates',
      icon: Mail,
      description: 'Manage email templates'
    },
    {
      id: 'team-roles' as SettingsSection,
      name: 'Team & Roles',
      icon: Users,
      description: 'Invite users and manage roles'
    },
    {
      id: 'billing-preferences' as SettingsSection,
      name: 'Billing Preferences',
      icon: CreditCard,
      description: 'Plan and payment info'
    }
  ];

  const renderActivePanel = () => {
    switch (activeSection) {
      case 'profile-info':
        return <ProfileInfoPanel />;
      case 'company-details':
        return <CompanyDetailsPanel />;
      case 'email-templates':
        return <EmailTemplatesPanel />;
      case 'team-roles':
        return <TeamRolesPanel />;
      case 'billing-preferences':
        return <BillingPreferencesPanel />;
      default:
        return <ProfileInfoPanel />;
    }
  };

  return (
    <div className="flex h-full bg-white">
      {/* Settings Sub-Sidebar */}
      <div className="w-80 bg-[#F8FAFC] border-r border-gray-200 p-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-[#1E293B]">Settings</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="h-8 w-8 p-0 hover:bg-gray-200"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <nav className="space-y-1">
          {settingsSections.map((section) => {
            const Icon = section.icon;
            const isActive = activeSection === section.id;
            
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`w-full flex items-start p-3 rounded-lg text-left transition-all duration-200 ${
                  isActive 
                    ? 'bg-[#E6F0FF] text-[#3C88F6] border border-[#3C88F6]/20' 
                    : 'text-[#64748B] hover:bg-gray-100 hover:text-[#1E293B]'
                }`}
              >
                <Icon className={`h-5 w-5 mr-3 mt-0.5 flex-shrink-0 ${isActive ? 'text-[#3C88F6]' : 'text-[#64748B]'}`} />
                <div>
                  <div className={`font-medium ${isActive ? 'text-[#3C88F6]' : 'text-[#1E293B]'}`}>
                    {section.name}
                  </div>
                  <div className="text-xs text-[#64748B] mt-0.5">
                    {section.description}
                  </div>
                </div>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Settings Content Panel */}
      <div className="flex-1 overflow-auto">
        <div className="animate-in fade-in-0 slide-in-from-right-2 duration-300">
          {renderActivePanel()}
        </div>
      </div>
    </div>
  );
};

export default InternalSettings;
