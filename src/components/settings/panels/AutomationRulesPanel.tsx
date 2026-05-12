
import React from 'react';
import { Zap, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const AutomationRulesPanel = () => {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-[#1E293B] flex items-center gap-2">
          <Zap className="h-5 w-5 text-[#3C88F6]" />
          Automation Rules
        </h3>
        <p className="text-[#64748B] mt-1">Create automated workflows for your recruitment process</p>
      </div>

      <Card className="border-dashed border-2 border-gray-300">
        <CardContent className="p-12 text-center">
          <Zap className="h-12 w-12 text-[#64748B] mx-auto mb-4" />
          <h4 className="text-lg font-medium text-[#1E293B] mb-2">Automation Rules</h4>
          <p className="text-[#64748B] mb-4">Coming soon - Build workflow automation rules</p>
          <Button className="bg-[#3C88F6] hover:bg-[#3C88F6]/90 text-white" disabled>
            <Plus className="h-4 w-4 mr-2" />
            Create Rule
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default AutomationRulesPanel;
