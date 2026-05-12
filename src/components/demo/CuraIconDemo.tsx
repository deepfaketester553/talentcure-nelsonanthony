
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CuraIcon from '../icons/CuraIcon';
import CuraLogo from '../branding/CuraLogo';
import PoweredByCura from '../branding/PoweredByCura';

const CuraIconDemo: React.FC = () => {
  return (
    <div className="p-8 space-y-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold mb-2">Cura Icon System</h1>
        <p className="text-gray-600">AI engine branding for TalentCure</p>
      </div>

      {/* Icon Variations */}
      <Card>
        <CardHeader>
          <CardTitle>Icon Variations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold mb-4">Light Mode</h3>
              <div className="flex items-center gap-4 p-4 bg-white border rounded">
                <CuraIcon size={24} variant="light" />
                <CuraIcon size={32} variant="light" />
                <CuraIcon size={48} variant="light" />
                <CuraIcon size={64} variant="light" />
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Dark Mode</h3>
              <div className="flex items-center gap-4 p-4 bg-gray-900 border rounded">
                <CuraIcon size={24} variant="dark" />
                <CuraIcon size={32} variant="dark" />
                <CuraIcon size={48} variant="dark" />
                <CuraIcon size={64} variant="dark" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Logo Combinations */}
      <Card>
        <CardHeader>
          <CardTitle>Logo Combinations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-3">Different Sizes</h3>
              <div className="space-y-3 p-4 bg-white border rounded">
                <CuraLogo size="sm" variant="light" />
                <CuraLogo size="md" variant="light" />
                <CuraLogo size="lg" variant="light" />
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Dark Background</h3>
              <div className="space-y-3 p-4 bg-gray-900 border rounded">
                <CuraLogo size="sm" variant="dark" />
                <CuraLogo size="md" variant="dark" />
                <CuraLogo size="lg" variant="dark" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Powered By Usage */}
      <Card>
        <CardHeader>
          <CardTitle>"Powered By" Usage Examples</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-white border rounded">
              <h3 className="text-lg font-semibold mb-2">AI Candidate Matching</h3>
              <p className="text-gray-600 mb-3">Find the perfect healthcare professionals with advanced AI algorithms.</p>
              <PoweredByCura variant="light" size="sm" />
            </div>
            
            <div className="p-4 bg-gray-900 border rounded">
              <h3 className="text-lg font-semibold mb-2 text-white">Smart Resume Analysis</h3>
              <p className="text-gray-300 mb-3">Intelligent parsing and ranking of candidate profiles.</p>
              <PoweredByCura variant="dark" size="sm" />
            </div>
            
            <div className="p-4 bg-blue-50 border border-blue-200 rounded">
              <h4 className="font-medium text-blue-900 mb-2">Dashboard Ranking System</h4>
              <div className="flex justify-between items-center">
                <span className="text-blue-700">Advanced candidate scoring</span>
                <PoweredByCura variant="light" size="sm" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Usage Guidelines */}
      <Card>
        <CardHeader>
          <CardTitle>Usage Guidelines</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 text-sm">
            <div>
              <h4 className="font-semibold text-green-700 mb-2">✓ Do</h4>
              <ul className="space-y-1 text-gray-600 ml-4">
                <li>• Use appropriate variant (light/dark) based on background</li>
                <li>• Maintain consistent sizing within the same context</li>
                <li>• Use "Powered by Cura" for AI-related features</li>
                <li>• Ensure adequate spacing around the icon</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-red-700 mb-2">✗ Don't</h4>
              <ul className="space-y-1 text-gray-600 ml-4">
                <li>• Modify the icon colors or proportions</li>
                <li>• Use on backgrounds with insufficient contrast</li>
                <li>• Scale below 16px for readability</li>
                <li>• Use gradients or effects not in the original design</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CuraIconDemo;
