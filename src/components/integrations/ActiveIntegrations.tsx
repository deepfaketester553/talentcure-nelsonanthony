
import IntegrationCard from "@/components/IntegrationCard";
import { type Integration } from "@/hooks/useIntegrations";

interface ActiveIntegrationsProps {
  integrations: Integration[];
  onConfigure: (integration: Integration) => void;
  onSync: (integration: Integration) => void;
}

const ActiveIntegrations = ({ integrations, onConfigure, onSync }: ActiveIntegrationsProps) => {
  if (integrations.length === 0) return null;

  return (
    <>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Active Integrations</h2>
        <p className="text-sm text-gray-600">
          {integrations.filter(i => i.status === 'active').length} of {integrations.length} connected
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {integrations.map((integration) => (
          <IntegrationCard
            key={integration.id}
            integration={integration}
            onConfigure={onConfigure}
            onSync={onSync}
          />
        ))}
      </div>
    </>
  );
};

export default ActiveIntegrations;
