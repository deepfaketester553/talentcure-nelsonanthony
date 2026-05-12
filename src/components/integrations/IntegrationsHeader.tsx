import { Plus, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
interface IntegrationsHeaderProps {
  onAddIntegration: () => void;
  onSyncAll: () => void;
}
const IntegrationsHeader = ({
  onAddIntegration,
  onSyncAll
}: IntegrationsHeaderProps) => {
  return <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Integrations</h1>
        <p className="text-gray-600">Connect with job boards and other tools to source candidates automatically</p>
      </div>
      <div className="flex gap-2">
        <Button variant="outline" onClick={onSyncAll}>
          <RefreshCw className="h-4 w-4 mr-2" />
          Sync All
        </Button>
        <Button onClick={onAddIntegration} className="bg-gradient-healthcare hover:opacity-90">
          <Plus className="h-4 w-4 mr-2" />
          Add Integration
        </Button>
      </div>
    </div>;
};
export default IntegrationsHeader;