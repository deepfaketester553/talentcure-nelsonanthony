
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  TrendingUp,
  Plus,
  Phone,
  Calendar,
  Target,
  CheckCircle,
  Clock
} from "lucide-react";
import { useCandidates } from "@/hooks/useCandidates";
import { useApplications, useUpdateApplicationStatus } from "@/hooks/useApplications";
import { useState } from "react";
import { Candidate } from "@/hooks/useCandidates";
import CandidateForm from "@/components/forms/CandidateForm";
import AddCandidateDialog from "@/components/AddCandidateDialog";
import CandidateCard from "@/components/CandidateCard";

interface KanbanPipelineProps {
  jobId: string;
}

const KanbanPipeline = ({ jobId }: KanbanPipelineProps) => {
  const { data: candidates = [] } = useCandidates();
  const { data: applications = [] } = useApplications();
  const updateApplicationStatus = useUpdateApplicationStatus();
  const [draggedApplication, setDraggedApplication] = useState<any>(null);
  const [editingCandidate, setEditingCandidate] = useState<Candidate | null>(null);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showAddCandidateDialog, setShowAddCandidateDialog] = useState(false);

  const stages = [
    { 
      id: 'applied', 
      name: 'New Applicants', 
      color: 'bg-blue-500',
      lightColor: 'bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200',
      textColor: 'text-blue-900',
      badgeColor: 'bg-blue-100 text-blue-800',
      icon: Users,
      emoji: '🟦'
    },
    { 
      id: 'screening', 
      name: 'Phone Screen', 
      color: 'bg-yellow-500',
      lightColor: 'bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200',
      textColor: 'text-yellow-900',
      badgeColor: 'bg-yellow-100 text-yellow-800',
      icon: Phone,
      emoji: '☎️'
    },
    { 
      id: 'interview', 
      name: 'Interview Scheduled', 
      color: 'bg-purple-500',
      lightColor: 'bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200',
      textColor: 'text-purple-900',
      badgeColor: 'bg-purple-100 text-purple-800',
      icon: Calendar,
      emoji: '📅'
    },
    { 
      id: 'offer', 
      name: 'Offer Sent', 
      color: 'bg-orange-500',
      lightColor: 'bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200',
      textColor: 'text-orange-900',
      badgeColor: 'bg-orange-100 text-orange-800',
      icon: Target,
      emoji: '🎯'
    },
    { 
      id: 'hired', 
      name: 'Hired', 
      color: 'bg-green-500',
      lightColor: 'bg-gradient-to-br from-green-50 to-green-100 border-green-200',
      textColor: 'text-green-900',
      badgeColor: 'bg-green-100 text-green-800',
      icon: CheckCircle,
      emoji: '✅'
    }
  ];

  // Get applications for this specific job
  const jobApplications = applications.filter(app => app.job_id === jobId);

  const getApplicationsByStage = (stageId: string) => {
    return jobApplications
      .filter(app => app.status === stageId)
      .map(app => {
        const candidate = candidates.find(c => c.id === app.candidate_id);
        return candidate ? { ...app, candidate } : null;
      })
      .filter(Boolean);
  };

  const handleDragStart = (e: React.DragEvent, application: any) => {
    setDraggedApplication(application);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, targetStage: string) => {
    e.preventDefault();
    
    if (draggedApplication && draggedApplication.status !== targetStage) {
      updateApplicationStatus.mutate({
        id: draggedApplication.id,
        status: targetStage as any,
        notes: `Moved to ${targetStage} stage`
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
    setShowAddCandidateDialog(false);
  };

  return (
    <div className="space-y-6">
      {/* Pipeline Header */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-healthcare rounded-lg flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Candidate Pipeline</h2>
                <p className="text-gray-600 text-sm">Drag and drop candidates between stages</p>
              </div>
            </div>
            <Button 
              onClick={() => setShowAddCandidateDialog(true)}
              className="bg-gradient-healthcare hover:opacity-90 flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
              Add Candidate
            </Button>
          </div>
        </CardContent>
      </Card>

      {jobApplications.length === 0 ? (
        <Card className="bg-gradient-to-br from-gray-50 to-blue-50 border-gray-200">
          <CardContent className="text-center py-12">
            <div className="max-w-sm mx-auto">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No candidates in pipeline</h3>
              <p className="text-gray-600 mb-4">Add candidates to start managing this job's recruitment pipeline</p>
              <Button 
                onClick={() => setShowAddCandidateDialog(true)}
                className="bg-gradient-healthcare hover:opacity-90"
              >
                Add First Candidate
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        /* Stage Cards */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 min-h-[600px]">
          {stages.map((stage) => {
            const stageApplications = getApplicationsByStage(stage.id);
            const StageIcon = stage.icon;
            
            return (
              <div
                key={stage.id}
                className="flex flex-col animate-fade-in"
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, stage.id)}
                style={{ animationDelay: `${stages.indexOf(stage) * 100}ms` }}
              >
                {/* Stage Header */}
                <Card className={`${stage.lightColor} border-2 mb-4`}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className={`${stage.color} text-white p-2 rounded-lg shadow-sm`}>
                          <StageIcon className="h-4 w-4" />
                        </div>
                        <div>
                          <h3 className={`font-semibold text-sm ${stage.textColor}`}>
                            {stage.emoji} {stage.name}
                          </h3>
                        </div>
                      </div>
                      <Badge className={stage.badgeColor}>
                        {stageApplications.length}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>

                {/* Applications List */}
                <div className="flex-1 space-y-3 max-h-96 overflow-y-auto">
                  {stageApplications.map((application: any) => (
                    <div
                      key={application.id}
                      className="cursor-move transform transition-transform hover:scale-105"
                      draggable
                      onDragStart={(e) => handleDragStart(e, application)}
                    >
                      <CandidateCard
                        candidate={application.candidate}
                        onEdit={handleEditCandidate}
                      />
                    </div>
                  ))}
                  
                  {stageApplications.length === 0 && (
                    <div className="text-center py-8 text-gray-400">
                      <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Clock className="h-6 w-6" />
                      </div>
                      <p className="text-xs">No candidates</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Edit Candidate Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Candidate</DialogTitle>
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
        open={showAddCandidateDialog}
        onOpenChange={setShowAddCandidateDialog}
        jobId={jobId}
        onSuccess={handleAddCandidateSuccess}
      />
    </div>
  );
};

export default KanbanPipeline;
