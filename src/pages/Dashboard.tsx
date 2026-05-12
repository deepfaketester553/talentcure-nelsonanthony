
import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import CandidateForm from '@/components/forms/CandidateForm';
import InterviewForm from '@/components/forms/InterviewForm';
import CuraFloatingWidget from '@/components/branding/CuraFloatingWidget';
import { useNavigate } from 'react-router-dom';
import { useCandidates } from '@/hooks/useCandidates';
import { useJobs } from '@/hooks/useJobs';
import { useInterviews } from '@/hooks/useInterviews';

// Import the new dashboard components
import DashboardWelcome from '@/components/dashboard/DashboardWelcome';
import PrimaryActions from '@/components/dashboard/PrimaryActions';
import DashboardEmptyState from '@/components/dashboard/DashboardEmptyState';
import QuickListings from '@/components/dashboard/QuickListings';
import DashboardStats from '@/components/DashboardStats';

const Dashboard = () => {
  const navigate = useNavigate();
  const [showAddCandidateDialog, setShowAddCandidateDialog] = useState(false);
  const [showScheduleInterviewDialog, setShowScheduleInterviewDialog] = useState(false);
  
  const { data: candidates = [] } = useCandidates();
  const { data: jobs = [] } = useJobs();
  const { data: interviews = [] } = useInterviews();

  const hasData = candidates.length > 0 || jobs.length > 0 || interviews.length > 0;

  const handleAddCandidate = () => {
    setShowAddCandidateDialog(true);
  };

  const handlePostJob = () => {
    navigate('/jobs');
  };

  const handleScheduleInterview = () => {
    setShowScheduleInterviewDialog(true);
  };

  const handleCandidateSuccess = () => {
    setShowAddCandidateDialog(false);
  };

  const handleInterviewSuccess = () => {
    setShowScheduleInterviewDialog(false);
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 px-4 sm:px-6 lg:px-8">
        {/* Personalized Welcome Section */}
        <DashboardWelcome />

        {hasData ? (
          <>
            {/* Stats Overview */}
            <DashboardStats />

            {/* Quick Listings - Main content */}
            <QuickListings 
              candidates={candidates}
              jobs={jobs}
              interviews={interviews}
            />

            {/* Primary Actions - Secondary position when there's data */}
            <PrimaryActions 
              onAddCandidate={handleAddCandidate}
              onPostJob={handlePostJob}
              onScheduleInterview={handleScheduleInterview}
            />
          </>
        ) : (
          <>
            {/* Empty State with Guided Steps */}
            <DashboardEmptyState 
              onAddCandidate={handleAddCandidate}
              onPostJob={handlePostJob}
              onScheduleInterview={handleScheduleInterview}
            />

            {/* Primary Actions - Prominent position for new users */}
            <PrimaryActions 
              onAddCandidate={handleAddCandidate}
              onPostJob={handlePostJob}
              onScheduleInterview={handleScheduleInterview}
            />
          </>
        )}
      </div>

      {/* Add Candidate Dialog */}
      <Dialog open={showAddCandidateDialog} onOpenChange={setShowAddCandidateDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white/95 backdrop-blur-sm">
          <DialogHeader>
            <DialogTitle>Add New Candidate</DialogTitle>
          </DialogHeader>
          <CandidateForm 
            onSuccess={handleCandidateSuccess}
            onCancel={() => setShowAddCandidateDialog(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Schedule Interview Dialog */}
      <Dialog open={showScheduleInterviewDialog} onOpenChange={setShowScheduleInterviewDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white/95 backdrop-blur-sm">
          <DialogHeader>
            <DialogTitle>Schedule Interview</DialogTitle>
          </DialogHeader>
          <InterviewForm 
            onSuccess={handleInterviewSuccess}
            onCancel={() => setShowScheduleInterviewDialog(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Floating Cura Widget */}
      <CuraFloatingWidget />
    </DashboardLayout>
  );
};

export default Dashboard;
