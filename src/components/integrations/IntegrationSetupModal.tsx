
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

interface IntegrationSetupModalProps {
  integrationName: string;
  type: 'api_key' | 'oauth' | 'webhook';
  onSuccess: () => void;
  onCancel: () => void;
}

const IntegrationSetupModal = ({ integrationName, type, onSuccess, onCancel }: IntegrationSetupModalProps) => {
  const [formData, setFormData] = useState({
    apiKey: '',
    webhookUrl: '',
    autoSync: true,
    syncFrequency: '24'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast({
        title: "Integration Connected",
        description: `${integrationName} has been successfully connected.`,
      });
      
      onSuccess();
    } catch (error) {
      toast({
        title: "Connection Failed",
        description: "Failed to connect integration. Please check your credentials.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderSetupFields = () => {
    switch (type) {
      case 'api_key':
        return (
          <>
            <div className="space-y-2">
              <Label htmlFor="apiKey">API Key *</Label>
              <Input
                id="apiKey"
                type="password"
                placeholder="Enter your API key"
                value={formData.apiKey}
                onChange={(e) => setFormData({...formData, apiKey: e.target.value})}
              />
              <p className="text-xs text-gray-500">
                You can find your API key in your {integrationName} dashboard settings.
              </p>
            </div>
          </>
        );
      case 'webhook':
        return (
          <>
            <div className="space-y-2">
              <Label htmlFor="webhookUrl">Webhook URL</Label>
              <Textarea
                id="webhookUrl"
                placeholder="This URL will be provided after setup"
                value={formData.webhookUrl}
                onChange={(e) => setFormData({...formData, webhookUrl: e.target.value})}
                readOnly
                rows={3}
              />
            </div>
          </>
        );
      default:
        return (
          <div className="text-center py-8">
            <p className="text-gray-600">
              You will be redirected to {integrationName} to authorize the connection.
            </p>
          </div>
        );
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold mb-2">Connect {integrationName}</h3>
          <p className="text-sm text-gray-600">
            This integration will sync data with your {integrationName} account and enhance your recruiting workflow.
          </p>
        </div>

        {renderSetupFields()}

        <div className="space-y-4 pt-4 border-t">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="autoSync">Enable Auto-Sync</Label>
              <p className="text-xs text-gray-500">Automatically sync data every {formData.syncFrequency} hours</p>
            </div>
            <Switch
              id="autoSync"
              checked={formData.autoSync}
              onCheckedChange={(checked) => setFormData({...formData, autoSync: checked})}
            />
          </div>

          {formData.autoSync && (
            <div className="space-y-2">
              <Label htmlFor="syncFrequency">Sync Frequency (hours)</Label>
              <Input
                id="syncFrequency"
                type="number"
                min="1"
                max="168"
                value={formData.syncFrequency}
                onChange={(e) => setFormData({...formData, syncFrequency: e.target.value})}
              />
            </div>
          )}
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-medium text-blue-800 mb-2">What data will sync:</h4>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Job postings and applications</li>
            <li>• Candidate profiles and status updates</li>
            <li>• Interview scheduling and feedback</li>
          </ul>
        </div>
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button 
          type="submit" 
          disabled={isSubmitting}
          className="bg-gradient-healthcare hover:opacity-90"
        >
          {isSubmitting ? "Connecting..." : `Connect ${integrationName}`}
        </Button>
      </div>
    </form>
  );
};

export default IntegrationSetupModal;
