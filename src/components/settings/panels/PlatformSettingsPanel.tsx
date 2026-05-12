
import React from 'react';
import { Settings, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const PlatformSettingsPanel = () => {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-[#1E293B] flex items-center gap-2">
          <Settings className="h-5 w-5 text-[#3C88F6]" />
          Platform Settings
        </h3>
        <p className="text-[#64748B] mt-1">Configure system preferences and security settings</p>
      </div>

      <Card className="border-dashed border-2 border-gray-300">
        <CardContent className="p-12 text-center">
          <Settings className="h-12 w-12 text-[#64748B] mx-auto mb-4" />
          <h4 className="text-lg font-medium text-[#1E293B] mb-2">Platform Settings</h4>
          <p className="text-[#64748B] mb-4">Coming soon - System preferences and security options</p>
          <Button className="bg-[#3C88F6] hover:bg-[#3C88F6]/90 text-white" disabled>
            <Plus className="h-4 w-4 mr-2" />
            Configure
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default PlatformSettingsPanel;
