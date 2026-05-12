
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useNotificationSettings, useUpdateNotificationSettings } from '@/hooks/useSettings';
import SettingsLayout from './SettingsLayout';

const NotificationSettings = () => {
  const { data: settings, isLoading } = useNotificationSettings();
  const updateSettings = useUpdateNotificationSettings();
  
  const [formData, setFormData] = useState({
    email_notifications: true,
    interview_reminders: true,
    new_candidate_alerts: false,
    pipeline_updates: true
  });

  useEffect(() => {
    if (settings) {
      setFormData({
        email_notifications: settings.email_notifications,
        interview_reminders: settings.interview_reminders,
        new_candidate_alerts: settings.new_candidate_alerts,
        pipeline_updates: settings.pipeline_updates
      });
    }
  }, [settings]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings.mutate(formData);
  };

  const handleSwitchChange = (field: string, value: boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (isLoading) {
    return <div>Loading notification settings...</div>;
  }

  return (
    <SettingsLayout 
      title="Notifications" 
      description="Manage your notification preferences"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Email Notifications</Label>
              <p className="text-sm text-gray-500">Receive email updates about candidates and interviews</p>
            </div>
            <Switch
              checked={formData.email_notifications}
              onCheckedChange={(checked) => handleSwitchChange('email_notifications', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Interview Reminders</Label>
              <p className="text-sm text-gray-500">Get notified 30 minutes before scheduled interviews</p>
            </div>
            <Switch
              checked={formData.interview_reminders}
              onCheckedChange={(checked) => handleSwitchChange('interview_reminders', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>New Candidate Alerts</Label>
              <p className="text-sm text-gray-500">Instant notifications when new candidates apply</p>
            </div>
            <Switch
              checked={formData.new_candidate_alerts}
              onCheckedChange={(checked) => handleSwitchChange('new_candidate_alerts', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Pipeline Updates</Label>
              <p className="text-sm text-gray-500">Notifications when candidates move through the pipeline</p>
            </div>
            <Switch
              checked={formData.pipeline_updates}
              onCheckedChange={(checked) => handleSwitchChange('pipeline_updates', checked)}
            />
          </div>
        </div>

        <Button 
          type="submit" 
          disabled={updateSettings.isPending}
          className="bg-gradient-healthcare hover:opacity-90"
        >
          {updateSettings.isPending ? 'Saving...' : 'Save Settings'}
        </Button>
      </form>
    </SettingsLayout>
  );
};

export default NotificationSettings;
