
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Plus, UserPlus, Briefcase, Calendar, Building, Link as LinkIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import CandidateForm from '@/components/forms/CandidateForm';
import InterviewForm from '@/components/forms/InterviewForm';

const QuickActions = () => {
  const navigate = useNavigate();
  const [showAddCandidateDialog, setShowAddCandidateDialog] = useState(false);
  const [showScheduleInterviewDialog, setShowScheduleInterviewDialog] = useState(false);

  const handleAddCandidate = () => {
    setShowAddCandidateDialog(true);
  };

  const handlePostJob = () => {
    navigate('/jobs');
  };

  const handleSetupIntegration = () => {
    navigate('/integrations');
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

  const actions = [
    {
      title: 'Add Candidate',
      description: 'Register a new candidate',
      icon: UserPlus,
      action: handleAddCandidate,
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      title: 'Post Job',
      description: 'Create a new job posting',
      icon: Briefcase,
      action: handlePostJob,
      color: 'bg-green-600 hover:bg-green-700'
    },
    {
      title: 'Setup Integration',
      description: 'Connect to job portals',
      icon: LinkIcon,
      action: handleSetupIntegration,
      color: 'bg-purple-600 hover:bg-purple-700'
    },
    {
      title: 'Schedule Interview',
      description: 'Book an interview slot',
      icon: Calendar,
      action: handleScheduleInterview,
      color: 'bg-orange-600 hover:bg-orange-700'
    }
  ];

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Quick Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {actions.map((action, index) => (
              <Button
                key={index}
                variant="outline"
                className="w-full h-auto p-4 flex flex-col items-start space-y-2 hover:shadow-md transition-all"
                onClick={action.action}
              >
                <div className="flex items-center gap-2 w-full">
                  <div className={`p-2 rounded-lg ${action.color}`}>
                    <action.icon className="h-4 w-4 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="font-medium text-sm">{action.title}</div>
                    <div className="text-xs text-gray-500">{action.description}</div>
                  </div>
                </div>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add Candidate Dialog */}
      <Dialog open={showAddCandidateDialog} onOpenChange={setShowAddCandidateDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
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
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Schedule Interview</DialogTitle>
          </DialogHeader>
          <InterviewForm 
            onSuccess={handleInterviewSuccess}
            onCancel={() => setShowScheduleInterviewDialog(false)}
          />
        </DialogContent>
      </Dialog>
    </>
  );
};

export default QuickActions;
