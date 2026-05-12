import React, { useState } from 'react';
import { Brain, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useJobs } from '@/hooks/useJobs';
import { useNavigate } from 'react-router-dom';

const AIMatchingDropdown = () => {
  const { data: jobs = [] } = useJobs();
  const navigate = useNavigate();
  const activeJobs = jobs.filter(job => job.status === 'active');

  const handleJobSelect = (jobId: string) => {
    navigate(`/candidate-ranking?jobId=${jobId}`);
  };

  if (activeJobs.length === 0) {
    return null; // Don't show the button if no active jobs
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="flex items-center gap-2">
          <Brain className="h-4 w-4" />
          AI Matching
          <ChevronDown className="h-3 w-3" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72 bg-background border shadow-lg">
        <div className="p-3 border-b">
          <p className="text-sm font-medium text-foreground">Select a job to find matching candidates</p>
          <p className="text-xs text-muted-foreground">AI will analyze and rank candidates for the selected position</p>
        </div>
        {activeJobs.map((job) => (
          <DropdownMenuItem
            key={job.id}
            onClick={() => handleJobSelect(job.id)}
            className="cursor-pointer p-3 hover:bg-accent/50 focus:bg-accent/50"
          >
            <div className="flex flex-col gap-1 w-full">
              <div className="flex items-center justify-between">
                <span className="font-medium text-foreground">{job.title}</span>
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                  {job.status}
                </span>
              </div>
              <span className="text-sm text-muted-foreground">
                {job.department} • {job.location}
              </span>
            </div>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default AIMatchingDropdown;