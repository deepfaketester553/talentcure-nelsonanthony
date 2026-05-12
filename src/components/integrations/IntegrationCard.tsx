
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Settings, ExternalLink, RefreshCw } from 'lucide-react';

interface IntegrationCardProps {
  name: string;
  description: string;
  logo?: string;
  status: 'connected' | 'not_connected' | 'setup_required' | 'sync_failed';
  lastSync?: string;
  onConnect: () => void;
  onDisconnect?: () => void;
  onConfigure?: () => void;
  features?: string[];
  autoSync?: boolean;
  onToggleAutoSync?: (enabled: boolean) => void;
}

const IntegrationCard = ({
  name,
  description,
  logo,
  status,
  lastSync,
  onConnect,
  onDisconnect,
  onConfigure,
  features = [],
  autoSync = false,
  onToggleAutoSync
}: IntegrationCardProps) => {
  const getStatusBadge = () => {
    switch (status) {
      case 'connected':
        return <Badge className="bg-green-100 text-green-800">Connected</Badge>;
      case 'setup_required':
        return <Badge className="bg-yellow-100 text-yellow-800">Setup Required</Badge>;
      case 'sync_failed':
        return <Badge className="bg-red-100 text-red-800">Sync Failed</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">Not Connected</Badge>;
    }
  };

  const getActionButton = () => {
    switch (status) {
      case 'connected':
        return (
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={onConfigure}>
              <Settings className="h-4 w-4 mr-1" />
              Configure
            </Button>
            {onDisconnect && (
              <Button variant="outline" size="sm" onClick={onDisconnect}>
                Disconnect
              </Button>
            )}
          </div>
        );
      case 'setup_required':
      case 'sync_failed':
        return (
          <Button size="sm" onClick={onConnect} className="bg-gradient-healthcare">
            <RefreshCw className="h-4 w-4 mr-1" />
            Reconnect
          </Button>
        );
      default:
        return (
          <Button size="sm" onClick={onConnect} className="bg-gradient-healthcare">
            Connect
          </Button>
        );
    }
  };

  return (
    <Card className="hover-lift healthcare-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            {logo && (
              <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                <img src={logo} alt={name} className="w-6 h-6" />
              </div>
            )}
            <div>
              <h3 className="font-semibold text-gray-900">{name}</h3>
              <p className="text-sm text-gray-600">{description}</p>
            </div>
          </div>
          {getStatusBadge()}
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {status === 'connected' && lastSync && (
          <div className="text-xs text-gray-500">
            Last sync: {lastSync}
          </div>
        )}

        {status === 'connected' && features.length > 0 && (
          <div className="space-y-2">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <span>{feature}</span>
                {onToggleAutoSync && (
                  <Switch
                    checked={autoSync}
                    onCheckedChange={onToggleAutoSync}
                  />
                )}
              </div>
            ))}
          </div>
        )}

        <div className="pt-2">
          {getActionButton()}
        </div>
      </CardContent>
    </Card>
  );
};

export default IntegrationCard;
