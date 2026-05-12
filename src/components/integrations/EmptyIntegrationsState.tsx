
import { ExternalLink, Plus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface EmptyIntegrationsStateProps {
  onAddIntegration: () => void;
}

const EmptyIntegrationsState = ({ onAddIntegration }: EmptyIntegrationsStateProps) => {
  return (
    <Card className="healthcare-shadow">
      <CardContent className="p-12 text-center">
        <ExternalLink className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No integrations configured</h3>
        <p className="text-gray-600 mb-4">
          Connect with job portals to automatically source candidates and expand your talent pool.
        </p>
        <Button onClick={onAddIntegration} className="bg-gradient-healthcare hover:opacity-90">
          <Plus className="h-4 w-4 mr-2" />
          Add Your First Integration
        </Button>
      </CardContent>
    </Card>
  );
};

export default EmptyIntegrationsState;
