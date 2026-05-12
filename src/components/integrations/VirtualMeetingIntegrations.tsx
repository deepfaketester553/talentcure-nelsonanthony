
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Video, Settings, ExternalLink } from "lucide-react";

const MEETING_PROVIDERS = [
  {
    id: 'zoom',
    name: 'Zoom',
    description: 'Video conferencing and webinars',
    logo: 'https://st1.zoom.us/zoom.ico',
    features: ['HD video calls', 'Screen sharing', 'Recording'],
    isPopular: true,
    oauthUrl: 'https://marketplace.zoom.us/develop/create',
  },
  {
    id: 'teams',
    name: 'Microsoft Teams',
    description: 'Collaboration and meeting platform',
    logo: 'https://res-1.cdn.office.net/files/fabric-cdn-prod_20230815.002/assets/brand-icons/product/svg/teams_48x1.svg',
    features: ['Video meetings', 'Chat', 'File sharing'],
    isPopular: true,
    oauthUrl: 'https://portal.azure.com/',
  },
  {
    id: 'meet',
    name: 'Google Meet',
    description: 'Secure video meetings',
    logo: 'https://fonts.gstatic.com/s/i/productlogos/meet_2020q4/v6/web-512dp/logo_meet_2020q4_color_2x_web_512dp.png',
    features: ['HD video', 'Live captions', 'Calendar integration'],
    isPopular: true,
    oauthUrl: 'https://console.developers.google.com/',
  },
  {
    id: 'hangouts',
    name: 'Google Hangouts',
    description: 'Video calls and messaging',
    logo: 'https://ssl.gstatic.com/ui/v1/icons/mail/rfr/hangouts_96px.png',
    features: ['Group video calls', 'Screen sharing', 'Chat'],
    isPopular: false,
    oauthUrl: 'https://console.developers.google.com/',
  },
  {
    id: 'webex',
    name: 'Cisco Webex',
    description: 'Enterprise video conferencing',
    logo: 'https://www.webex.com/content/dam/wbx/global/images/webex-app-logo.png',
    features: ['HD video', 'Whiteboarding', 'AI assistant'],
    isPopular: false,
    oauthUrl: 'https://developer.webex.com/',
  },
  {
    id: 'gotomeeting',
    name: 'GoToMeeting',
    description: 'Professional video conferencing',
    logo: 'https://images.gotomeeting.com/images/favicons/favicon-96x96.png',
    features: ['HD video', 'Cloud recording', 'Mobile apps'],
    isPopular: false,
    oauthUrl: 'https://developer.goto.com/',
  },
];

interface VirtualMeetingIntegrationsProps {
  onConnect: () => void;
}

const VirtualMeetingIntegrations = ({ onConnect }: VirtualMeetingIntegrationsProps) => {
  const handleProviderConnect = (provider: typeof MEETING_PROVIDERS[0]) => {
    // Open provider's OAuth/login page in a new window
    window.open(provider.oauthUrl, '_blank', 'width=600,height=700');
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <Video className="h-5 w-5" />
          Virtual Meeting Integrations
        </h2>
        <div className="flex items-center gap-4">
          <p className="text-sm text-gray-600">
            Schedule and conduct video interviews
          </p>
          <Button variant="outline" size="sm" onClick={onConnect}>
            <Settings className="h-3 w-3 mr-1" />
            Custom Integration
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {MEETING_PROVIDERS.map((provider) => (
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
                      className="w-8 h-8 bg-blue-600 text-white rounded flex items-center justify-center text-sm font-bold"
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
                    <div className="w-1 h-1 bg-blue-500 rounded-full mr-2"></div>
                    {feature}
                  </div>
                ))}
              </div>

              <Button
                size="sm"
                className="w-full bg-blue-600 hover:bg-blue-700"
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

export default VirtualMeetingIntegrations;
