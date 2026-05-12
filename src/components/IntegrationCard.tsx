
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Settings, RefreshCw, Trash2, ExternalLink, CheckCircle, XCircle, Clock } from "lucide-react";
import { useUpdateIntegration, useDeleteIntegration, type Integration } from "@/hooks/useIntegrations";
import { useToast } from "@/hooks/use-toast";

interface IntegrationCardProps {
  integration: Integration;
  onConfigure: (integration: Integration) => void;
  onSync: (integration: Integration) => void;
}

const IntegrationCard = ({ integration, onConfigure, onSync }: IntegrationCardProps) => {
  const [isUpdating, setIsUpdating] = useState(false);
  const updateIntegration = useUpdateIntegration();
  const deleteIntegration = useDeleteIntegration();
  const { toast } = useToast();

  const getStatusIcon = () => {
    switch (integration.status) {
      case 'active':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'error':
        return <XCircle className="h-4 w-4 text-red-600" />;
      case 'inactive':
        return <Clock className="h-4 w-4 text-gray-400" />;
      default:
        return <XCircle className="h-4 w-4 text-gray-400" />;
    }
  };

  const getStatusColor = () => {
    switch (integration.status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'error':
        return 'bg-red-100 text-red-800';
      case 'inactive':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleToggle = async (enabled: boolean) => {
    setIsUpdating(true);
    try {
      await updateIntegration.mutateAsync({
        id: integration.id,
        status: enabled ? 'active' : 'inactive'
      });
    } catch (error) {
      console.error('Error toggling integration:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to remove this integration?')) {
      await deleteIntegration.mutateAsync(integration.id);
    }
  };

  const handleSync = async () => {
    setIsUpdating(true);
    try {
      await onSync(integration);
      await updateIntegration.mutateAsync({
        id: integration.id,
        updated_at: new Date().toISOString()
      });
    } catch (error) {
      console.error('Error syncing integration:', error);
      toast({
        title: 'Sync Error',
        description: 'Failed to sync with job portal',
        variant: 'destructive',
      });
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <Card className="hover-lift">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
              <ExternalLink className="h-5 w-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-lg">{integration.name}</CardTitle>
              <p className="text-sm text-gray-600 capitalize">{integration.type.replace('_', ' ')}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {getStatusIcon()}
            <Badge className={getStatusColor()}>
              {integration.status.charAt(0).toUpperCase() + integration.status.slice(1)}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Enable Integration</span>
          <Switch
            checked={integration.status === 'active'}
            onCheckedChange={handleToggle}
            disabled={isUpdating}
          />
        </div>

        <div className="text-xs text-gray-500">
          Last updated: {new Date(integration.updated_at).toLocaleString()}
        </div>

        <div className="flex gap-2 pt-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => onConfigure(integration)}
            className="flex-1"
          >
            <Settings className="h-3 w-3 mr-1" />
            Configure
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={handleSync}
            disabled={integration.status !== 'active' || isUpdating}
            className="flex-1"
          >
            <RefreshCw className={`h-3 w-3 mr-1 ${isUpdating ? 'animate-spin' : ''}`} />
            Sync
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={handleDelete}
            className="text-red-600 hover:text-red-700"
          >
            <Trash2 className="h-3 w-3" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default IntegrationCard;
