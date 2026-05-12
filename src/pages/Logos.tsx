
import { useState } from 'react';
import { Download, Copy, Check } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import TalentCureLogo from '@/components/branding/TalentCureLogo';

const Logos = () => {
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const logoVariations = [
    {
      name: 'New Horizontal Logo',
      filename: 'talentcure-logo-new.svg',
      description: 'Modern chevron design for headers and business cards',
      usage: 'Headers, business cards, letterheads'
    },
    {
      name: 'New White Version',
      filename: 'talentcure-logo-new-white.svg',
      description: 'White version for dark backgrounds',
      usage: 'Dark backgrounds, presentations, overlays'
    },
    {
      name: 'New Icon Only',
      filename: 'talentcure-icon-new.svg',
      description: 'Clean chevron icon without text',
      usage: 'Favicons, app icons, small spaces'
    },
    {
      name: 'Horizontal Logo (Legacy)',
      filename: 'talentcure-logo-horizontal.svg',
      description: 'Legacy heart design for website headers',
      usage: 'Legacy systems, business cards, letterheads'
    },
    {
      name: 'Vertical Logo (Legacy)',
      filename: 'talentcure-logo-vertical.svg',
      description: 'Legacy heart design for mobile apps',
      usage: 'Mobile apps, social media profiles, square banners'
    },
    {
      name: 'Icon Only (Legacy)',
      filename: 'talentcure-icon-only.svg',
      description: 'Legacy heart icon without text',
      usage: 'Legacy favicons, app icons, small spaces'
    },
    {
      name: 'White Version (Legacy)',
      filename: 'talentcure-logo-white.svg',
      description: 'Legacy heart design for dark backgrounds',
      usage: 'Dark backgrounds, presentations, overlays'
    },
    {
      name: 'Monochrome (Legacy)',
      filename: 'talentcure-logo-monochrome.svg',
      description: 'Legacy single color version for print',
      usage: 'Print materials, black & white documents'
    }
  ];

  const copyUrl = async (filename: string) => {
    const url = `${window.location.origin}/logos/${filename}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(filename);
      toast.success('Logo URL copied to clipboard!');
      setTimeout(() => setCopiedUrl(null), 2000);
    } catch (err) {
      toast.error('Failed to copy URL');
    }
  };

  const downloadLogo = (filename: string) => {
    const link = document.createElement('a');
    link.href = `/logos/${filename}`;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <TalentCureLogo size="xl" variant="light" showText={true} />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              TalentCure Logo Downloads
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Download high-quality SVG logo files for your projects. All logos are vector-based and scalable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {logoVariations.map((logo, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">
                    {logo.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {/* Logo Preview */}
                  <div className="mb-6 p-6 bg-white border rounded-lg flex items-center justify-center min-h-[100px]">
                    {logo.filename.includes('new') ? (
                      <TalentCureLogo 
                        size="md" 
                        variant={logo.filename.includes('white') ? 'white' : 'light'} 
                        showText={!logo.filename.includes('icon')}
                      />
                    ) : (
                      <img 
                        src={`/logos/${logo.filename}`} 
                        alt={logo.name}
                        className="max-h-12 max-w-full"
                        style={{ 
                          filter: logo.filename.includes('white') ? 'drop-shadow(0 0 10px rgba(0,0,0,0.3))' : 'none' 
                        }}
                      />
                    )}
                  </div>

                  {/* Logo Info */}
                  <div className="mb-4">
                    <p className="text-gray-600 mb-2 text-sm">{logo.description}</p>
                    <p className="text-xs text-gray-500">
                      <strong>Best for:</strong> {logo.usage}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 mb-3">
                    <Button 
                      onClick={() => downloadLogo(logo.filename)}
                      className="flex-1 text-sm"
                      size="sm"
                    >
                      <Download className="h-3 w-3 mr-1" />
                      Download
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={() => copyUrl(logo.filename)}
                      className="px-2"
                      size="sm"
                    >
                      {copiedUrl === logo.filename ? (
                        <Check className="h-3 w-3 text-green-600" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                    </Button>
                  </div>

                  {/* Direct link for right-click save */}
                  <div className="pt-2 border-t">
                    <p className="text-xs text-gray-500 mb-1">Or right-click to save:</p>
                    <a 
                      href={`/logos/${logo.filename}`}
                      className="text-xs text-blue-600 hover:text-blue-800 break-all"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      /logos/{logo.filename}
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Usage Guidelines */}
          <Card className="mt-12">
            <CardHeader>
              <CardTitle>Logo Usage Guidelines</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2 text-green-600">✓ Do:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Use the new chevron logo for modern applications</li>
                    <li>• Maintain proper spacing around the logo</li>
                    <li>• Use high contrast backgrounds</li>
                    <li>• Scale proportionally</li>
                    <li>• Choose appropriate variant for your background</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-red-600">✗ Don't:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Modify colors or proportions</li>
                    <li>• Add effects or distortions</li>
                    <li>• Use on busy backgrounds</li>
                    <li>• Stretch or skew the logo</li>
                    <li>• Mix old and new logo versions</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Logos;
