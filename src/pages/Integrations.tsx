
import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { 
  Calendar, 
  Phone, 
  Briefcase, 
  Settings,
  CheckCircle,
  AlertCircle,
  XCircle,
  Plus,
  RefreshCw
} from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const Integrations = () => {
  const { toast } = useToast();
  const [selectedIntegration, setSelectedIntegration] = useState<string | null>(null);

  // Job Board Integrations
  const jobBoards = [
    {
      name: 'Indeed',
      description: 'Post jobs and receive applications from the world\'s largest job site',
      status: 'connected' as const,
      type: 'oauth' as const,
      icon: <Briefcase className="h-6 w-6" />,
      lastSync: '2 hours ago'
    },
    {
      name: 'LinkedIn Jobs',
      description: 'Connect with professional healthcare talent on LinkedIn',
      status: 'not_connected' as const,
      type: 'oauth' as const,
      icon: <Briefcase className="h-6 w-6" />
    },
    {
      name: 'Monster',
      description: 'Access Monster\'s healthcare professional database',
      status: 'sync_failed' as const,
      type: 'api_key' as const,
      icon: <Briefcase className="h-6 w-6" />
    }
  ];

  // Calendar Integrations
  const calendars = [
    {
      name: 'Google Calendar',
      description: 'Sync interviews and events with Google Calendar',
      status: 'connected' as const,
      type: 'oauth' as const,
      icon: <Calendar className="h-6 w-6" />,
      lastSync: '1 hour ago'
    },
    {
      name: 'Outlook Calendar',
      description: 'Integrate with Microsoft Outlook for scheduling',
      status: 'not_connected' as const,
      type: 'oauth' as const,
      icon: <Calendar className="h-6 w-6" />
    },
    {
      name: 'Calendly',
      description: 'Allow candidates to book interviews automatically',
      status: 'not_connected' as const,
      type: 'api_key' as const,
      icon: <Calendar className="h-6 w-6" />
    }
  ];

  // VoIP Integrations
  const voipServices = [
    {
      name: 'Zoom',
      description: 'Conduct video interviews with Zoom integration',
      status: 'connected' as const,
      type: 'oauth' as const,
      icon: <Phone className="h-6 w-6" />,
      lastSync: '30 minutes ago'
    },
    {
      name: 'Microsoft Teams',
      description: 'Schedule Teams meetings for interviews',
      status: 'not_connected' as const,
      type: 'oauth' as const,
      icon: <Phone className="h-6 w-6" />
    },
    {
      name: 'RingCentral',
      description: 'Make calls directly from the platform',
      status: 'not_connected' as const,
      type: 'api_key' as const,
      icon: <Phone className="h-6 w-6" />
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'connected':
        return <Badge className="bg-green-100 text-green-800"><CheckCircle className="h-3 w-3 mr-1" />Connected</Badge>;
      case 'sync_failed':
        return <Badge variant="destructive"><XCircle className="h-3 w-3 mr-1" />Sync Failed</Badge>;
      default:
        return <Badge variant="secondary"><AlertCircle className="h-3 w-3 mr-1" />Not Connected</Badge>;
    }
  };

  const getActionButton = (integration: any) => {
    switch (integration.status) {
      case 'connected':
        return (
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-1" />
              Sync Now
            </Button>
            <Button variant="outline" size="sm">
              Disconnect
            </Button>
          </div>
        );
      case 'sync_failed':
        return (
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-1" />
            Reconnect
          </Button>
        );
      default:
        return (
          <Button size="sm" className="bg-gradient-healthcare hover:opacity-90">
            <Plus className="h-4 w-4 mr-1" />
            Connect
          </Button>
        );
    }
  };

  const IntegrationCard = ({ integration, category }: { integration: any; category: string }) => (
    <Card className="hover:shadow-md transition-all duration-200">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-4">
            <div className="p-2 bg-blue-50 rounded-lg">
              {integration.icon}
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1">{integration.name}</h3>
              <p className="text-sm text-gray-600 mb-3">{integration.description}</p>
              <div className="flex items-center gap-3">
                {getStatusBadge(integration.status)}
                {integration.status === 'connected' && integration.lastSync && (
                  <span className="text-xs text-gray-500">Last sync: {integration.lastSync}</span>
                )}
              </div>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            {getActionButton(integration)}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <DashboardLayout>
      <Helmet>
        <title>Integrations - TalentCure Healthcare Recruitment</title>
        <meta name="description" content="Connect TalentCure with your favorite tools and platforms to streamline your healthcare recruitment workflow." />
      </Helmet>
      
      <div className="space-y-8 px-4 sm:px-6 lg:px-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Integrations</h1>
          <p className="text-gray-600 mt-1">Connect your favorite tools to streamline your workflow</p>
        </div>

        {/* Job Boards */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Job Boards</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {jobBoards.map((integration, index) => (
              <IntegrationCard 
                key={index} 
                integration={integration} 
                category="job_boards" 
              />
            ))}
          </div>
        </div>

        {/* Calendar Systems */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Calendar Systems</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {calendars.map((integration, index) => (
              <IntegrationCard 
                key={index} 
                integration={integration} 
                category="calendars" 
              />
            ))}
          </div>
        </div>

        {/* VoIP & Video Conferencing */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">VoIP & Video Conferencing</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {voipServices.map((integration, index) => (
              <IntegrationCard 
                key={index} 
                integration={integration} 
                category="voip" 
              />
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <Card className="bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200">
          <CardContent className="p-8 text-center">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Need a Custom Integration?</h3>
            <p className="text-gray-600 mb-4">
              Contact our team to discuss custom integrations for your healthcare recruitment needs.
            </p>
            <Button className="bg-gradient-healthcare hover:opacity-90">
              Contact Support
            </Button>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Integrations;
