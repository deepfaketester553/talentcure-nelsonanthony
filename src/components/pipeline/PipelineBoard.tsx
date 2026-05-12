
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useApplications, useUpdateApplicationStatus } from "@/hooks/useApplications";
import { useCandidates, type Candidate } from "@/hooks/useCandidates";
import { useToast } from "@/hooks/use-toast";
import CandidateForm from "@/components/forms/CandidateForm";
import AddCandidateDialog from "@/components/AddCandidateDialog";
import PipelineStage from "./PipelineStage";
import { 
  Users, 
  Phone, 
  Calendar, 
  Target, 
  CheckCircle 
} from "lucide-react";

interface PipelineBoardProps {
  jobId: string;
  onAddCandidate: () => void;
  showAddDialog: boolean;
  setShowAddDialog: (show: boolean) => void;
}

const PipelineBoard = ({ jobId, onAddCandidate, showAddDialog, setShowAddDialog }: PipelineBoardProps) => {
  const { data: candidates = [] } = useCandidates();
  const { data: applications = [] } = useApplications();
  const updateApplicationStatus = useUpdateApplicationStatus();
  const { toast } = useToast();

  const [draggedApplication, setDraggedApplication] = useState<any>(null);
  const [editingCandidate, setEditingCandidate] = useState<Candidate | null>(null);
  const [showEditDialog, setShowEditDialog] = useState(false);

  const stages = [
    { 
      id: 'applied', 
      name: 'New Applications', 
      color: 'bg-blue-500',
      lightColor: 'bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200',
      textColor: 'text-blue-900',
      badgeColor: 'bg-blue-100 text-blue-800',
      icon: Users,
      emoji: '📋'
    },
    { 
      id: 'screening', 
      name: 'Phone Screening', 
      color: 'bg-yellow-500',
      lightColor: 'bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200',
      textColor: 'text-yellow-900',
      badgeColor: 'bg-yellow-100 text-yellow-800',
      icon: Phone,
      emoji: '📞'
    },
    { 
      id: 'interview', 
      name: 'Interview Stage', 
      color: 'bg-purple-500',
      lightColor: 'bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200',
      textColor: 'text-purple-900',
      badgeColor: 'bg-purple-100 text-purple-800',
      icon: Calendar,
      emoji: '🗣️'
    },
    { 
      id: 'offer', 
      name: 'Offer Extended', 
      color: 'bg-orange-500',
      lightColor: 'bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200',
      textColor: 'text-orange-900',
      badgeColor: 'bg-orange-100 text-orange-800',
      icon: Target,
      emoji: '💼'
    },
    { 
      id: 'hired', 
      name: 'Successfully Hired', 
      color: 'bg-green-500',
      lightColor: 'bg-gradient-to-br from-green-50 to-green-100 border-green-200',
      textColor: 'text-green-900',
      badgeColor: 'bg-green-100 text-green-800',
      icon: CheckCircle,
      emoji: '🎉'
    }
  ];

  // Get applications for this specific job and enrich with candidate data
  const jobApplications = applications
    .filter(app => app.job_id === jobId)
    .map(app => {
      const candidate = candidates.find(c => c.id === app.candidate_id);
      return candidate ? { ...app, candidate } : null;
    })
    .filter(Boolean);

  const getApplicationsByStage = (stageId: string) => {
    return jobApplications.filter(app => app.status === stageId);
  };

  const handleDragStart = (e: React.DragEvent, application: any) => {
    setDraggedApplication(application);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', ''); // Required for some browsers
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, targetStage: string) => {
    e.preventDefault();
    
    if (draggedApplication && draggedApplication.status !== targetStage) {
      const stageNames = {
        applied: 'New Applications',
        screening: 'Phone Screening', 
        interview: 'Interview Stage',
        offer: 'Offer Extended',
        hired: 'Successfully Hired'
      };

      updateApplicationStatus.mutate({
        id: draggedApplication.id,
        status: targetStage as any,
        notes: `Moved to ${stageNames[targetStage as keyof typeof stageNames]} stage`
      }, {
        onSuccess: () => {
          toast({
            title: 'Candidate Moved',
            description: `${draggedApplication.candidate.first_name} ${draggedApplication.candidate.last_name} moved to ${stageNames[targetStage as keyof typeof stageNames]}`,
          });
        },
        onError: (error) => {
          toast({
            title: 'Error',
            description: 'Failed to move candidate. Please try again.',
            variant: 'destructive',
          });
        }
      });
    }
    
    setDraggedApplication(null);
  };

  const handleEditCandidate = (candidate: Candidate) => {
    setEditingCandidate(candidate);
    setShowEditDialog(true);
  };

  const handleEditSuccess = () => {
    setShowEditDialog(false);
    setEditingCandidate(null);
  };

  const handleEditCancel = () => {
    setShowEditDialog(false);
    setEditingCandidate(null);
  };

  const handleAddCandidateSuccess = () => {
    setShowAddDialog(false);
  };

  return (
    <>
      {/* Pipeline Board */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 min-h-[600px]">
        {stages.map((stage, index) => {
          const stageApplications = getApplicationsByStage(stage.id);
          
          return (
            <PipelineStage
              key={stage.id}
              stage={stage}
              applications={stageApplications}
              onDragStart={handleDragStart}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onEditCandidate={handleEditCandidate}
              animationDelay={`${index * 100}ms`}
            />
          );
        })}
      </div>

      {/* Edit Candidate Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Candidate Details</DialogTitle>
          </DialogHeader>
          {editingCandidate && (
            <CandidateForm 
              candidate={editingCandidate}
              onSuccess={handleEditSuccess}
              onCancel={handleEditCancel}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Add Candidate Dialog */}
      <AddCandidateDialog
        open={showAddDialog}
        onOpenChange={setShowAddDialog}
        jobId={jobId}
        onSuccess={handleAddCandidateSuccess}
      />
    </>
  );
};

export default PipelineBoard;
