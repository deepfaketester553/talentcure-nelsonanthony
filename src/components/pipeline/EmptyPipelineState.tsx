
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Plus, ArrowRight } from 'lucide-react';

interface EmptyPipelineStateProps {
  onAddCandidate: () => void;
  hasActiveJobs: boolean;
}

const EmptyPipelineState = ({ onAddCandidate, hasActiveJobs }: EmptyPipelineStateProps) => {
  return (
    <Card className="bg-gradient-to-br from-gray-50 to-blue-50 border-gray-200">
      <CardContent className="text-center py-16">
        <div className="max-w-lg mx-auto">
          {/* Illustration */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                <Users className="h-12 w-12 text-blue-600" />
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <Plus className="h-4 w-4 text-green-600" />
              </div>
            </div>
          </div>
          
          {/* Content */}
          <div className="space-y-4">
            {hasActiveJobs ? (
              <>
                <h3 className="text-2xl font-bold text-gray-900">
                  🚀 Ready to Build Your Pipeline?
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Your recruitment pipeline is empty and ready for candidates! 
                  Start by adding candidates to track them through your hiring process.
                </p>
                <div className="bg-white rounded-lg p-4 border border-blue-200 mt-6">
                  <h4 className="font-semibold text-gray-900 mb-2">How it works:</h4>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-medium text-xs">1</div>
                      <span>Add candidates to your pipeline</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-medium text-xs">2</div>
                      <span>Drag and drop them between stages</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-medium text-xs">3</div>
                      <span>Track progress until hiring success</span>
                    </div>
                  </div>
                </div>
                <div className="pt-4">
                  <Button 
                    onClick={onAddCandidate}
                    className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-8 py-3"
                    size="lg"
                  >
                    <Plus className="h-5 w-5 mr-2" />
                    Add Your First Candidate
                  </Button>
                </div>
              </>
            ) : (
              <>
                <h3 className="text-2xl font-bold text-gray-900">
                  📋 No Jobs Selected
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Select a job from the dropdown above to start managing your recruitment pipeline, 
                  or create a new job if you haven't already.
                </p>
                <div className="flex items-center justify-center gap-2 text-blue-600 mt-6">
                  <ArrowRight className="h-4 w-4" />
                  <span className="text-sm font-medium">Select a job above to get started</span>
                </div>
              </>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default EmptyPipelineState;
