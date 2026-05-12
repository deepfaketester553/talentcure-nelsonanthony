
import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { useCandidates, useDeleteCandidate, useAddCandidate } from '@/hooks/useCandidates';
import { Candidate } from '@/hooks/useCandidates';
import { Card, CardContent } from '@/components/ui/card';
import CandidatesTable from '@/components/candidates/CandidatesTable';
import CandidatesViewDialog from '@/components/candidates/CandidatesViewDialog';
import CandidatesEditDialog from '@/components/candidates/CandidatesEditDialog';
import AddCandidateDialog from '@/components/AddCandidateDialog';
import CandidatesCardView from '@/components/candidates/CandidatesCardView';
import CandidatesHeader from '@/components/candidates/CandidatesHeader';
import SimplifiedFilters from '@/components/candidates/SimplifiedFilters';
import CandidatesEmptyState from '@/components/candidates/CandidatesEmptyState';
import { UnlockProfileDialog } from '@/components/candidates/UnlockProfileDialog';
import { useToast } from '@/hooks/use-toast';
import { generateMultipleEnhancedCandidates } from '@/utils/enhancedCandidateGenerator';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

const Candidates = () => {
  const { data: candidates = [], isLoading } = useCandidates();
  const deleteCandidate = useDeleteCandidate();
  const addCandidate = useAddCandidate();
  const { toast } = useToast();
  
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showUnlockDialog, setShowUnlockDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [candidateToDelete, setCandidateToDelete] = useState<{id: string, name: string} | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [experienceFilter, setExperienceFilter] = useState('all');
  const [specialtyFilter, setSpecialtyFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');
  const [salaryRangeFilter, setSalaryRangeFilter] = useState('all');
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');

  const filteredCandidates = candidates.filter(candidate => {
    const matchesSearch = 
      candidate.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidate.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidate.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (candidate.specialization && candidate.specialization.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = statusFilter === 'all' || candidate.status === statusFilter;
    const matchesSpecialty = specialtyFilter === 'all' || candidate.specialization === specialtyFilter;
    const matchesLocation = locationFilter === 'all' || candidate.location === locationFilter;
    
    return matchesSearch && matchesStatus && matchesSpecialty && matchesLocation;
  });

  const uniqueSpecialties = [...new Set(candidates.map(c => c.specialization).filter(Boolean))];
  const uniqueLocations = [...new Set(candidates.map(c => c.location).filter(Boolean))];

  const hasFilters = searchTerm !== '' || statusFilter !== 'all' || experienceFilter !== 'all' || 
                    specialtyFilter !== 'all' || locationFilter !== 'all' || salaryRangeFilter !== 'all';

  const clearAllFilters = () => {
    setSearchTerm('');
    setStatusFilter('all');
    setExperienceFilter('all');
    setSpecialtyFilter('all');
    setLocationFilter('all');
    setSalaryRangeFilter('all');
  };

  const handleView = (candidate: Candidate) => {
    setSelectedCandidate(candidate);
    setShowViewDialog(true);
  };

  const handleEdit = (candidate: Candidate) => {
    setSelectedCandidate(candidate);
    setShowEditDialog(true);
  };

  const handleUnlockFromView = (candidate: Candidate) => {
    setShowViewDialog(false);
    setSelectedCandidate(candidate);
    setShowUnlockDialog(true);
  };

  const handleUnlockSuccess = () => {
    setShowUnlockDialog(false);
    if (selectedCandidate) {
      setTimeout(() => {
        setShowViewDialog(true);
      }, 100);
    }
  };

  const handleDelete = (id: string, name: string) => {
    setCandidateToDelete({ id, name });
    setShowDeleteDialog(true);
  };

  const confirmDelete = async () => {
    if (!candidateToDelete) return;
    
    try {
      await deleteCandidate.mutateAsync(candidateToDelete.id);
      toast({
        title: "Candidate deleted",
        description: `${candidateToDelete.name} has been successfully deleted.`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete candidate. Please try again.",
        variant: "destructive",
      });
    } finally {
      setShowDeleteDialog(false);
      setCandidateToDelete(null);
    }
  };

  const handleVideoInterview = (candidate: Candidate) => {
    toast({
      title: "Video Interview",
      description: `Video interview feature coming soon for ${candidate.first_name} ${candidate.last_name}`,
    });
  };

  const handleCreateOffer = (candidate: Candidate) => {
    toast({
      title: "Create Offer",
      description: `Offer creation feature coming soon for ${candidate.first_name} ${candidate.last_name}`,
    });
  };

  const handleCreateAppointment = (candidate: Candidate) => {
    toast({
      title: "Create Appointment",
      description: `Appointment scheduling feature coming soon for ${candidate.first_name} ${candidate.last_name}`,
    });
  };

  const handleEditSuccess = () => {
    setShowEditDialog(false);
    setSelectedCandidate(null);
  };

  const handleEditCancel = () => {
    setShowEditDialog(false);
    setSelectedCandidate(null);
  };

  const handleAddSuccess = () => {
    setShowAddDialog(false);
  };

  const handleShowUploader = () => {
    toast({
      title: "Resume Upload",
      description: "Resume upload feature coming soon",
    });
  };

  const handleShowGenerator = async () => {
    setIsGenerating(true);
    
    try {
      console.log('Starting candidate generation...');
      const sampleCandidates = generateMultipleEnhancedCandidates(50);
      console.log('Generated candidates:', sampleCandidates.length);
      
      let successCount = 0;
      let errorCount = 0;

      // Add candidates one by one to avoid overwhelming the database
      for (let i = 0; i < sampleCandidates.length; i++) {
        try {
          console.log(`Adding candidate ${i + 1}/${sampleCandidates.length}`);
          await addCandidate.mutateAsync(sampleCandidates[i]);
          successCount++;
          // Small delay to prevent rate limiting
          await new Promise(resolve => setTimeout(resolve, 100));
        } catch (error) {
          console.error(`Failed to add candidate ${i + 1}:`, error);
          errorCount++;
          // Continue with next candidate even if one fails
        }
      }

      if (successCount > 0) {
        toast({
          title: 'Success!',
          description: `${successCount} healthcare candidates have been generated successfully.${errorCount > 0 ? ` ${errorCount} failed to generate.` : ''}`,
        });
      } else {
        toast({
          title: 'Error',
          description: 'Failed to generate any candidates. Please check the console for details.',
          variant: 'destructive',
        });
      }
    } catch (error) {
      console.error('Error generating candidates:', error);
      toast({
        title: 'Error',
        description: `Failed to generate candidates: ${error instanceof Error ? error.message : 'Unknown error'}`,
        variant: 'destructive',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading candidates...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="p-6">
        <CandidatesHeader 
          candidateCount={candidates.length}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          onShowAddForm={() => setShowAddDialog(true)}
          onShowUploader={handleShowUploader}
          onShowGenerator={handleShowGenerator}
        />

        <SimplifiedFilters
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          experienceFilter={experienceFilter}
          setExperienceFilter={setExperienceFilter}
          specialtyFilter={specialtyFilter}
          setSpecialtyFilter={setSpecialtyFilter}
          locationFilter={locationFilter}
          setLocationFilter={setLocationFilter}
          salaryRangeFilter={salaryRangeFilter}
          setSalaryRangeFilter={setSalaryRangeFilter}
          uniqueSpecialties={uniqueSpecialties}
          uniqueLocations={uniqueLocations}
          clearAllFilters={clearAllFilters}
        />

        {filteredCandidates.length === 0 ? (
          <CandidatesEmptyState 
            hasFilters={hasFilters}
            onAddCandidate={() => setShowAddDialog(true)} 
          />
        ) : (
          <Card className="shadow-sm border-gray-200">
            <CardContent className="p-0">
              {viewMode === 'table' ? (
                <CandidatesTable
                  candidates={filteredCandidates}
                  onView={handleView}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onVideoInterview={handleVideoInterview}
                  onCreateOffer={handleCreateOffer}
                  onCreateAppointment={handleCreateAppointment}
                />
              ) : (
                <CandidatesCardView
                  candidates={filteredCandidates}
                  onView={handleView}
                  onEdit={handleEdit}
                  onVideoInterview={handleVideoInterview}
                  onCreateOffer={handleCreateOffer}
                  onCreateAppointment={handleCreateAppointment}
                  onUnlockProfile={handleUnlockFromView}
                />
              )}
            </CardContent>
          </Card>
        )}
      </div>

      <CandidatesViewDialog
        open={showViewDialog}
        onOpenChange={setShowViewDialog}
        candidate={selectedCandidate}
        onUnlockClick={handleUnlockFromView}
      />

      <CandidatesEditDialog
        open={showEditDialog}
        onOpenChange={setShowEditDialog}
        candidate={selectedCandidate}
        onSuccess={handleEditSuccess}
        onCancel={handleEditCancel}
      />

      <AddCandidateDialog
        open={showAddDialog}
        onOpenChange={setShowAddDialog}
        jobId="default"
        onSuccess={handleAddSuccess}
      />

      <UnlockProfileDialog
        open={showUnlockDialog}
        onOpenChange={setShowUnlockDialog}
        candidate={selectedCandidate}
        onSuccess={handleUnlockSuccess}
      />

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete {candidateToDelete?.name} from your candidates database. 
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={confirmDelete}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete Candidate
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </DashboardLayout>
  );
};

export default Candidates;
