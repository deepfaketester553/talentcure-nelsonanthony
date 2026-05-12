
import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Briefcase, MoreVertical, Zap } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface JobsHeaderImprovedProps {
  jobCount: number;
  onPostJob: () => void;
  onGenerateSample: () => void;
}

const JobsHeaderImproved = ({ 
  jobCount, 
  onPostJob,
  onGenerateSample
}: JobsHeaderImprovedProps) => {
  return (
    <div className="mb-8">
      <div className="flex justify-between items-start mb-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <Briefcase className="h-8 w-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900">Jobs</h1>
          </div>
          <div className="flex items-center gap-3 ml-11">
            <p className="text-gray-600">Manage your job postings and requirements</p>
          </div>
          <div className="flex items-center gap-3 ml-11">
            <Badge variant="secondary" className="bg-blue-100 text-blue-800 border-blue-200">
              {jobCount} active positions
            </Badge>
            <span className="text-gray-400">•</span>
            <span className="text-sm text-gray-600">Ready to hire</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* More Options Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="border-gray-200">
                <MoreVertical className="h-4 w-4 mr-2" />
                More Options
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem onClick={onGenerateSample}>
                <Zap className="h-4 w-4 mr-2" />
                Generate Sample Jobs
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          
          <Button className="bg-gradient-healthcare hover:opacity-90" onClick={onPostJob}>
            <Plus className="h-4 w-4 mr-2" />
            Post New Job
          </Button>
        </div>
      </div>
    </div>
  );
};

export default JobsHeaderImproved;
