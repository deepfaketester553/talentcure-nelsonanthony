
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, TrendingUp, Plus, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  status: string;
  job_type: string;
}

interface PipelineHeaderProps {
  selectedJob: Job | null;
  activeJobs: Job[];
  onJobChange: (jobId: string) => void;
  onAddCandidate: () => void;
  onViewAllJobs: () => void;
}

const PipelineHeader = ({ 
  selectedJob, 
  activeJobs, 
  onJobChange, 
  onAddCandidate, 
  onViewAllJobs 
}: PipelineHeaderProps) => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      {/* Navigation Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Recruitment Pipeline</h1>
            <p className="text-gray-600 mt-1">
              {selectedJob ? `Manage candidates for "${selectedJob.title}"` : 'Select a job to start managing your recruitment pipeline'}
            </p>
          </div>
        </div>
        <Button 
          variant="outline"
          onClick={onViewAllJobs}
          className="flex items-center gap-2"
        >
          <Eye className="h-4 w-4" />
          View All Jobs
        </Button>
      </div>

      {/* Job Selection Card */}
      <Card className="bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-blue-900 mb-2">Select Job Position</h3>
                <Select value={selectedJob?.id || ''} onValueChange={onJobChange}>
                  <SelectTrigger className="w-full max-w-md bg-white border-blue-200">
                    <SelectValue placeholder="Choose a job to view its recruitment pipeline" />
                  </SelectTrigger>
                  <SelectContent>
                    {activeJobs.map((job) => (
                      <SelectItem key={job.id} value={job.id}>
                        <div className="flex flex-col">
                          <span className="font-medium">{job.title}</span>
                          <span className="text-sm text-gray-500">{job.department} • {job.location}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {selectedJob && (
              <Button 
                onClick={onAddCandidate}
                className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 flex items-center gap-2"
              >
                <Plus className="h-4 w-4" />
                Add Candidate
              </Button>
            )}
          </div>

          {selectedJob && (
            <div className="mt-4 p-4 bg-white rounded-lg border border-blue-200">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-blue-900">{selectedJob.title}</h4>
                  <p className="text-blue-700">{selectedJob.department} • {selectedJob.location}</p>
                  <p className="text-sm text-blue-600 mt-1">
                    {selectedJob.job_type.replace('_', ' ').toUpperCase()} • {selectedJob.status.toUpperCase()}
                  </p>
                </div>
                <div className="text-right">
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                    Active Pipeline
                  </span>
                </div>
              </div>
            </div>
          )}

          {!selectedJob && activeJobs.length === 0 && (
            <div className="mt-4 text-center py-4">
              <p className="text-blue-700 font-medium">No active jobs available</p>
              <p className="text-blue-600 text-sm mt-1">Create a job first to start your recruitment pipeline</p>
              <Button 
                onClick={onViewAllJobs}
                className="mt-3 bg-blue-600 hover:bg-blue-700"
              >
                Create Your First Job
              </Button>
            </div>
          )}

          {!selectedJob && activeJobs.length > 0 && (
            <div className="mt-3 flex items-center gap-2 text-sm text-blue-700">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
              <span>Select a job above to view and manage its recruitment pipeline</span>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default PipelineHeader;
