
import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import DashboardLayout from '@/components/DashboardLayout';
import PipelineHeader from '@/components/pipeline/PipelineHeader';
import PipelineBoard from '@/components/pipeline/PipelineBoard';
import EmptyPipelineState from '@/components/pipeline/EmptyPipelineState';
import { useJobs } from '@/hooks/useJobs';
import { useApplications } from '@/hooks/useApplications';

const Pipeline = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { data: jobs = [] } = useJobs();
  const { data: applications = [] } = useApplications();
  
  const jobId = searchParams.get('jobId');
  const [selectedJobId, setSelectedJobId] = useState<string>(jobId || '');
  const [showAddCandidateDialog, setShowAddCandidateDialog] = useState(false);
  
  const selectedJob = jobs.find(job => job.id === selectedJobId);
  const activeJobs = jobs.filter(job => job.status === 'active');

  // Get applications for the selected job to check if pipeline has candidates
  const jobApplications = applications.filter(app => app.job_id === selectedJobId);

  useEffect(() => {
    if (jobId && jobId !== selectedJobId) {
      setSelectedJobId(jobId);
    }
  }, [jobId, selectedJobId]);

  const handleJobChange = (newJobId: string) => {
    setSelectedJobId(newJobId);
    setSearchParams({ jobId: newJobId });
  };

  const handleAddCandidate = () => {
    setShowAddCandidateDialog(true);
  };

  const handleViewAllJobs = () => {
    navigate('/jobs');
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 p-6">
        <PipelineHeader 
          selectedJob={selectedJob}
          activeJobs={activeJobs}
          onJobChange={handleJobChange}
          onAddCandidate={handleAddCandidate}
          onViewAllJobs={handleViewAllJobs}
        />

        {selectedJob ? (
          jobApplications.length === 0 ? (
            <EmptyPipelineState 
              onAddCandidate={handleAddCandidate}
              hasActiveJobs={activeJobs.length > 0}
            />
          ) : (
            <div className="animate-fade-in">
              <PipelineBoard 
                jobId={selectedJobId}
                onAddCandidate={handleAddCandidate}
                showAddDialog={showAddCandidateDialog}
                setShowAddDialog={setShowAddCandidateDialog}
              />
            </div>
          )
        ) : (
          <EmptyPipelineState 
            onAddCandidate={() => {}} // No-op when no job selected
            hasActiveJobs={false}
          />
        )}
      </div>
    </DashboardLayout>
  );
};

export default Pipeline;
