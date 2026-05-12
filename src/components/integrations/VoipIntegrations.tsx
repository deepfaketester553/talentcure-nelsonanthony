
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Phone, Settings, ExternalLink } from "lucide-react";

const VOIP_PROVIDERS = [
  {
    id: 'twilio',
    name: 'Twilio',
    description: 'Cloud communications platform',
    logo: 'https://www.twilio.com/content/dam/twilio-com/global/en/blog/legacy/2017/Twilio-Mark-Red.png',
    features: ['Voice calls', 'SMS', 'Video calls'],
    isPopular: true,
    oauthUrl: 'https://www.twilio.com/console',
  },
  {
    id: 'vonage',
    name: 'Vonage',
    description: 'Business communications API',
    logo: 'https://www.vonage.com/content/dam/vonage/us-en/api/illustrations/favicon.png',
    features: ['Voice API', 'SMS API', 'Video API'],
    isPopular: true,
    oauthUrl: 'https://dashboard.nexmo.com/',
  },
  {
    id: 'ringcentral',
    name: 'RingCentral',
    description: 'Unified communications platform',
    logo: 'https://netstorage.ringcentral.com/dpw/common/favicon/favicon-96x96.png',
    features: ['Voice', 'Video', 'Team messaging'],
    isPopular: false,
    oauthUrl: 'https://service.ringcentral.com/',
  },
  {
    id: 'dialpad',
    name: 'Dialpad',
    description: 'AI-powered business communications',
    logo: 'https://www.dialpad.com/favicon.ico',
    features: ['Voice intelligence', 'Video meetings', 'Messages'],
    isPopular: false,
    oauthUrl: 'https://dialpad.com/login/',
  },
];

interface VoipIntegrationsProps {
  onConnect: () => void;
}

const VoipIntegrations = ({ onConnect }: VoipIntegrationsProps) => {
  const handleProviderConnect = (provider: typeof VOIP_PROVIDERS[0]) => {
    // Open provider's OAuth/login page in a new window
    window.open(provider.oauthUrl, '_blank', 'width=600,height=700');
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <Phone className="h-5 w-5" />
          VoIP Integrations
        </h2>
        <div className="flex items-center gap-4">
          <p className="text-sm text-gray-600">
            Enable direct calling from candidate profiles
          </p>
          <Button variant="outline" size="sm" onClick={onConnect}>
            <Settings className="h-3 w-3 mr-1" />
            Custom Integration
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {VOIP_PROVIDERS.map((provider) => (
          <Card key={provider.id} className="hover-lift cursor-pointer group">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 flex items-center justify-center">
                    <img 
                      src={provider.logo} 
                      alt={`${provider.name} logo`}
                      className="w-8 h-8 object-contain"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        const fallback = e.currentTarget.nextElementSibling as HTMLDivElement;
                        if (fallback) fallback.style.display = 'flex';
                      }}
                    />
                    <div 
                      className="w-8 h-8 bg-green-600 text-white rounded flex items-center justify-center text-sm font-bold"
                      style={{ display: 'none' }}
                    >
                      {provider.name.charAt(0)}
                    </div>
                  </div>
                  <div>
                    <CardTitle className="text-base">{provider.name}</CardTitle>
                    {provider.isPopular && (
                      <Badge variant="secondary" className="text-xs mt-1">
                        Popular
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-gray-600">{provider.description}</p>
              
              <div className="space-y-1">
                {provider.features.slice(0, 2).map((feature, index) => (
                  <div key={index} className="text-xs text-gray-500 flex items-center">
                    <div className="w-1 h-1 bg-green-500 rounded-full mr-2"></div>
                    {feature}
                  </div>
                ))}
              </div>

              <Button
                size="sm"
                className="w-full bg-green-600 hover:bg-green-700"
                onClick={() => handleProviderConnect(provider)}
              >
                <ExternalLink className="h-3 w-3 mr-1" />
                Connect
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default VoipIntegrations;
