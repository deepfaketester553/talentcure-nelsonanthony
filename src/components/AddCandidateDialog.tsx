
import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Search, User, Plus, X } from "lucide-react";
import { useCandidates, type Candidate } from "@/hooks/useCandidates";
import { useAddCandidateToJob } from "@/hooks/useAddCandidateToJob";
import CandidateForm from "@/components/forms/CandidateForm";

interface AddCandidateDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  jobId: string;
  onSuccess: () => void;
}

const AddCandidateDialog = ({ open, onOpenChange, jobId, onSuccess }: AddCandidateDialogProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showNewCandidateForm, setShowNewCandidateForm] = useState(false);
  const { data: candidates = [] } = useCandidates();
  const addCandidateToJob = useAddCandidateToJob();

  const filteredCandidates = candidates.filter(candidate =>
    `${candidate.first_name} ${candidate.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    candidate.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    candidate.specialization?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddExistingCandidate = async (candidateId: string) => {
    try {
      await addCandidateToJob.mutateAsync({
        candidateId,
        jobId,
        status: 'applied'
      });
      onSuccess();
      onOpenChange(false);
    } catch (error) {
      console.error('Error adding candidate:', error);
    }
  };

  const handleNewCandidateSuccess = async (newCandidate: Candidate) => {
    try {
      await addCandidateToJob.mutateAsync({
        candidateId: newCandidate.id,
        jobId,
        status: 'applied'
      });
      onSuccess();
      onOpenChange(false);
      setShowNewCandidateForm(false);
    } catch (error) {
      console.error('Error adding new candidate:', error);
    }
  };

  const handleClose = () => {
    onOpenChange(false);
    setShowNewCandidateForm(false);
  };

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  if (showNewCandidateForm) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden p-0">
          <div className="w-full h-full flex flex-col">
            {/* Sticky Header with Close Button */}
            <div className="sticky top-0 z-50 bg-white p-6 border-b flex justify-between items-center">
              <h2 className="text-xl font-semibold">Add New Candidate to Pipeline</h2>
              <Button variant="ghost" size="icon" onClick={handleClose}>
                <X className="h-5 w-5" />
              </Button>
            </div>

            {/* Scrollable Content Area */}
            <div className="flex-1 overflow-y-auto">
              <CandidateForm 
                onSuccess={handleNewCandidateSuccess}
                onCancel={() => setShowNewCandidateForm(false)}
              />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden p-0">
        <div className="w-full h-full flex flex-col">
          {/* Sticky Header with Close Button */}
          <div className="sticky top-0 z-50 bg-white p-6 border-b flex justify-between items-center">
            <h2 className="text-xl font-semibold">Add Candidate to Pipeline</h2>
            <Button variant="ghost" size="icon" onClick={handleClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Scrollable Content Area */}
          <div className="flex-1 overflow-y-auto p-6">
            <Tabs defaultValue="existing" className="flex flex-col h-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="existing">Existing Candidates</TabsTrigger>
                <TabsTrigger value="new">Create New</TabsTrigger>
              </TabsList>
              
              <TabsContent value="existing" className="flex-1 flex flex-col space-y-4">
                <div className="relative">
                  <Search className="h-4 w-4 absolute left-3 top-3 text-gray-400" />
                  <Input
                    placeholder="Search candidates by name, email, or specialization..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <div className="flex-1 overflow-y-auto space-y-2 max-h-[400px]">
                  {filteredCandidates.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <User className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <h3 className="text-lg font-medium mb-2">No candidates found</h3>
                      <p>Try adjusting your search or create a new candidate.</p>
                    </div>
                  ) : (
                    filteredCandidates.map((candidate) => (
                      <Card key={candidate.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <Avatar className="h-10 w-10">
                                <AvatarFallback className="bg-blue-100 text-blue-800">
                                  {getInitials(candidate.first_name, candidate.last_name)}
                                </AvatarFallback>
                              </Avatar>
                              
                              <div>
                                <h4 className="font-medium">
                                  {candidate.first_name} {candidate.last_name}
                                </h4>
                                <p className="text-sm text-gray-600">{candidate.email}</p>
                                {candidate.specialization && (
                                  <p className="text-xs text-gray-500">{candidate.specialization}</p>
                                )}
                                {candidate.current_job_title && (
                                  <p className="text-xs text-gray-500">{candidate.current_job_title}</p>
                                )}
                              </div>
                            </div>
                            
                            <Button
                              onClick={() => handleAddExistingCandidate(candidate.id)}
                              disabled={addCandidateToJob.isPending}
                              size="sm"
                            >
                              {addCandidateToJob.isPending ? 'Adding...' : 'Add to Pipeline'}
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </TabsContent>
              
              <TabsContent value="new" className="flex-1 flex flex-col items-center justify-center space-y-4">
                <div className="text-center py-8">
                  <Plus className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                  <h3 className="text-lg font-medium mb-2">Create New Candidate</h3>
                  <p className="text-gray-600 mb-4">Add a new candidate directly to this job's pipeline</p>
                  <Button onClick={() => setShowNewCandidateForm(true)}>
                    Create New Candidate
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddCandidateDialog;
