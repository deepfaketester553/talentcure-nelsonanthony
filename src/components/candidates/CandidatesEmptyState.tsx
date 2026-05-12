
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Users, Plus, Upload } from 'lucide-react';
import QuickSampleGenerator from './QuickSampleGenerator';

interface CandidatesEmptyStateProps {
  hasFilters: boolean;
  onAddCandidate: () => void;
}

const CandidatesEmptyState = ({ hasFilters, onAddCandidate }: CandidatesEmptyStateProps) => {
  if (hasFilters) {
    return (
      <Card className="shadow-sm border-gray-200">
        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
          <Users className="h-16 w-16 text-gray-400 mb-6" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No candidates match your filters</h3>
          <p className="text-gray-600 mb-6 max-w-md">
            Try adjusting your search criteria or clearing some filters to see more results.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-sm border-gray-200">
      <CardContent className="flex flex-col items-center justify-center py-16 text-center">
        <Users className="h-16 w-16 text-gray-400 mb-6" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No candidates yet</h3>
        <p className="text-gray-600 mb-8 max-w-md">
          Get started by adding your first candidate or generating sample data for testing.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
          <Card className="border-2 border-dashed border-gray-300 hover:border-blue-400 transition-colors">
            <CardContent className="p-6 text-center">
              <Plus className="h-8 w-8 text-blue-600 mx-auto mb-4" />
              <h4 className="font-semibold mb-2">Add Candidate Manually</h4>
              <p className="text-sm text-gray-600 mb-4">
                Create a new candidate profile from scratch
              </p>
              <Button onClick={onAddCandidate} className="w-full">
                Add New Candidate
              </Button>
            </CardContent>
          </Card>
          
          <QuickSampleGenerator />
        </div>
      </CardContent>
    </Card>
  );
};

export default CandidatesEmptyState;
