
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Users, Briefcase, Calendar, ArrowRight, Lightbulb } from 'lucide-react';

interface DashboardEmptyStateProps {
  onAddCandidate: () => void;
  onPostJob: () => void;
  onScheduleInterview: () => void;
}

const DashboardEmptyState = ({ onAddCandidate, onPostJob, onScheduleInterview }: DashboardEmptyStateProps) => {
  return (
    <TooltipProvider>
      <Card className="border-2 border-dashed border-blue-200 bg-blue-50/30">
        <CardContent className="p-8 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Lightbulb className="h-8 w-8 text-blue-600" />
            </div>
            
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Welcome to Your Recruitment Hub! 🚀
            </h3>
            <p className="text-gray-600 mb-8">
              You're all set to start building your healthcare team. Follow these guided steps to get started.
            </p>

            <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button onClick={onAddCandidate} variant="outline">
                      <Users className="h-4 w-4 mr-2" />
                      Add Candidates
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Start by adding healthcare professionals to your candidate database</p>
                  </TooltipContent>
                </Tooltip>
              </div>

              <ArrowRight className="h-4 w-4 text-gray-400 hidden md:block" />

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button onClick={onPostJob} variant="outline">
                      <Briefcase className="h-4 w-4 mr-2" />
                      Post Jobs
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Create job openings to match with your candidates</p>
                  </TooltipContent>
                </Tooltip>
              </div>

              <ArrowRight className="h-4 w-4 text-gray-400 hidden md:block" />

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button onClick={onScheduleInterview} variant="outline">
                      <Calendar className="h-4 w-4 mr-2" />
                      Schedule Interviews
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Book interview slots with your top candidates</p>
                  </TooltipContent>
                </Tooltip>
              </div>
            </div>

            <div className="mt-8 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <p className="text-sm text-yellow-800">
                💡 <strong>Pro Tip:</strong> Start with adding a few candidates, then post your first job opening to see the magic happen!
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </TooltipProvider>
  );
};

export default DashboardEmptyState;
