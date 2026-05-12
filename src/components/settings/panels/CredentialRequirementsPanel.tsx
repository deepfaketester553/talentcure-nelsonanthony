
import React from 'react';
import { Shield, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const CredentialRequirementsPanel = () => {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-[#1E293B] flex items-center gap-2">
          <Shield className="h-5 w-5 text-[#3C88F6]" />
          Credential Requirements
        </h3>
        <p className="text-[#64748B] mt-1">Define required licenses and certifications by job role</p>
      </div>

      <Card className="border-dashed border-2 border-gray-300">
        <CardContent className="p-12 text-center">
          <Shield className="h-12 w-12 text-[#64748B] mx-auto mb-4" />
          <h4 className="text-lg font-medium text-[#1E293B] mb-2">Credential Requirements</h4>
          <p className="text-[#64748B] mb-4">Coming soon - Define required licenses for each position</p>
          <Button className="bg-[#3C88F6] hover:bg-[#3C88F6]/90 text-white" disabled>
            <Plus className="h-4 w-4 mr-2" />
            Add Requirement
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default CredentialRequirementsPanel;
