
import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import CandidateForm from "@/components/forms/CandidateForm";
import { Candidate } from "@/hooks/useCandidates";

interface CandidatesEditDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  candidate: Candidate | null;
  onSuccess: () => void;
  onCancel: () => void;
}

const CandidatesEditDialog = ({ 
  open, 
  onOpenChange, 
  candidate, 
  onSuccess, 
  onCancel 
}: CandidatesEditDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Candidate</DialogTitle>
          <DialogDescription>Update candidate information</DialogDescription>
        </DialogHeader>
        {candidate && (
          <CandidateForm 
            candidate={candidate}
            onSuccess={onSuccess}
            onCancel={onCancel}
          />
        )}
      </DialogContent>
    </Dialog>
  );
};

export default CandidatesEditDialog;
