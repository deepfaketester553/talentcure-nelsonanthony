
import { ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { type Integration } from "@/hooks/useIntegrations";

interface PopularJobPortalsProps {
  integrations: Integration[];
  onConnect: () => void;
}

const PopularJobPortals = ({ integrations, onConnect }: PopularJobPortalsProps) => {
  const portals = [
    { 
      name: 'Monster.com', 
      logo: 'https://www.monster.com/favicon.ico',
      loginUrl: 'https://www.monster.com/login',
      connected: false 
    },
    { 
      name: 'Naukri.com', 
      logo: 'https://static.naukimg.com/s/0/0/i/new-homepage/desktop/nnLogo.a97bf80.png',
      loginUrl: 'https://www.naukri.com/login',
      connected: false 
    },
    { 
      name: 'Indeed', 
      logo: 'https://d2q79iu7y748jz.cloudfront.net/s/_squarelogo/256x256/73b9730f65d965d65d277cddc5acfdfb',
      loginUrl: 'https://secure.indeed.com/account/login',
      connected: false 
    },
    { 
      name: 'LinkedIn Jobs', 
      logo: 'https://cdn-icons-png.flaticon.com/512/174/174857.png',
      loginUrl: 'https://www.linkedin.com/login',
      connected: false 
    },
    { 
      name: 'Glassdoor', 
      logo: 'https://www.glassdoor.com/favicon.ico',
      loginUrl: 'https://www.glassdoor.com/profile/login_input.htm',
      connected: false 
    },
    { 
      name: 'JobsDB', 
      logo: 'https://www.jobsdb.com/favicon.ico',
      loginUrl: 'https://www.jobsdb.com/login',
      connected: false 
    },
    { 
      name: 'CareerBuilder', 
      logo: 'https://www.careerbuilder.com/favicon.ico',
      loginUrl: 'https://www.careerbuilder.com/login',
      connected: false 
    },
    { 
      name: 'ZipRecruiter', 
      logo: 'https://www.ziprecruiter.com/favicon.ico',
      loginUrl: 'https://www.ziprecruiter.com/login',
      connected: false 
    },
  ];

  const handlePortalConnect = (portal: typeof portals[0]) => {
    // Open provider's login page in a new window
    window.open(portal.loginUrl, '_blank', 'width=600,height=700');
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <ExternalLink className="h-5 w-5" />
          Popular Job Portals
        </h2>
        <div className="flex items-center gap-4">
          <p className="text-sm text-gray-600">
            Connect to popular job boards
          </p>
          <Button variant="outline" size="sm" onClick={onConnect}>
            <ExternalLink className="h-3 w-3 mr-1" />
            Custom Job Portal
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {portals.map((portal) => {
          const isConnected = integrations.some(
            integration => integration.name.toLowerCase().includes(portal.name.toLowerCase().split('.')[0]) && 
            integration.status === 'active'
          );
          
          return (
            <Card
              key={portal.name}
              className="hover-lift cursor-pointer group"
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 flex items-center justify-center">
                      <img 
                        src={portal.logo} 
                        alt={`${portal.name} logo`}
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
                        {portal.name.charAt(0)}
                      </div>
                    </div>
                    <div>
                      <CardTitle className="text-base">{portal.name}</CardTitle>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className={`text-xs ${isConnected ? 'text-green-600' : 'text-gray-500'}`}>
                  {isConnected ? 'Connected' : 'Click connect to login'}
                </p>

                <Button
                  size="sm"
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  onClick={() => handlePortalConnect(portal)}
                  disabled={isConnected}
                >
                  <ExternalLink className="h-3 w-3 mr-1" />
                  {isConnected ? 'Connected' : 'Connect'}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default PopularJobPortals;
