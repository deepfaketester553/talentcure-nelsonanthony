import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { useJobs, useDeleteJob, useAddJob, type Job } from "@/hooks/useJobs";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import JobsHeaderImproved from "@/components/jobs/JobsHeaderImproved";
import JobsFiltersImproved from "@/components/jobs/JobsFiltersImproved";
import JobsTable from "@/components/jobs/JobsTable";
import EmptyJobsState from "@/components/jobs/EmptyJobsState";
import JobDetailsDialogImproved from "@/components/jobs/JobDetailsDialogImproved";
import PostJobDialog from "@/components/jobs/PostJobDialog";
import JobsPagination from "@/components/jobs/JobsPagination";
import JobEditDialog from "@/components/jobs/JobEditDialog";

const JOBS_PER_PAGE = 20;

const Jobs = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [showPostDialog, setShowPostDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  
  const { user } = useAuth();
  const { data: jobs = [], isLoading, error } = useJobs();
  const deleteJob = useDeleteJob();
  const addJob = useAddJob();
  const { toast } = useToast();

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || job.status === statusFilter;
    const matchesType = typeFilter === "all" || job.job_type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredJobs.length / JOBS_PER_PAGE);
  const startIndex = (currentPage - 1) * JOBS_PER_PAGE;
  const endIndex = startIndex + JOBS_PER_PAGE;
  const paginatedJobs = filteredJobs.slice(startIndex, endIndex);

  // Reset to page 1 when filters change
  const handleFiltersChange = () => {
    setCurrentPage(1);
  };

  const handleView = (job: Job) => {
    setSelectedJob(job);
    setShowViewDialog(true);
  };

  const handleEdit = (job: Job) => {
    setSelectedJob(job);
    setShowEditDialog(true);
  };

  const handleDuplicate = async (job: Job) => {
    try {
      const duplicatedJob = {
        title: `${job.title} (Copy)`,
        department: job.department,
        description: job.description,
        requirements: job.requirements,
        salary_range: job.salary_range,
        location: job.location,
        job_type: job.job_type,
        status: 'draft' as const,
        created_by: user?.id
      };

      await addJob.mutateAsync(duplicatedJob);
    } catch (error) {
      console.error('Failed to duplicate job:', error);
    }
  };

  const handleShare = (job: Job) => {
    const shareUrl = `${window.location.origin}/jobs/${job.id}`;
    
    if (navigator.share) {
      navigator.share({
        title: job.title,
        text: `Check out this job opportunity: ${job.title} at ${job.department}`,
        url: shareUrl,
      });
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl).then(() => {
        toast({
          title: "Link Copied",
          description: "Job link has been copied to clipboard.",
        });
      });
    } else {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = shareUrl;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      toast({
        title: "Link Copied",
        description: "Job link has been copied to clipboard.",
      });
    }
  };

  const handleDelete = async (id: string, jobTitle: string) => {
    if (window.confirm(`Delete "${jobTitle}"?`)) {
      try {
        await deleteJob.mutateAsync(id);
        toast({ title: "Success", description: `${jobTitle} deleted successfully.` });
        
        // Adjust current page if needed after deletion
        const newTotalPages = Math.ceil((filteredJobs.length - 1) / JOBS_PER_PAGE);
        if (currentPage > newTotalPages && newTotalPages > 0) {
          setCurrentPage(newTotalPages);
        }
      } catch (error) {
        toast({ title: "Error", description: "Failed to delete job.", variant: "destructive" });
      }
    }
  };

  const handlePostJob = () => {
    setShowPostDialog(true);
  };

  const handleGenerateSample = () => {
    toast({
      title: "Generate Sample Jobs",
      description: "Sample job generation feature coming soon.",
    });
  };

  if (!user || isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p>Loading jobs...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="p-8 text-center">
            <h2 className="text-xl font-semibold mb-2 text-red-600">Error Loading Jobs</h2>
            <p className="text-gray-600">Please try again.</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const hasFilters = Boolean(searchTerm) || statusFilter !== "all" || typeFilter !== "all";

  return (
    <DashboardLayout>
      <div className="space-y-6 p-6">
        <JobsHeaderImproved 
          jobCount={jobs.length}
          onPostJob={handlePostJob}
          onGenerateSample={handleGenerateSample}
        />

        <JobsFiltersImproved
          searchTerm={searchTerm}
          setSearchTerm={(term) => {
            setSearchTerm(term);
            handleFiltersChange();
          }}
          statusFilter={statusFilter}
          setStatusFilter={(filter) => {
            setStatusFilter(filter);
            handleFiltersChange();
          }}
          typeFilter={typeFilter}
          setTypeFilter={(filter) => {
            setTypeFilter(filter);
            handleFiltersChange();
          }}
        />

        {filteredJobs.length === 0 ? (
          <EmptyJobsState hasFilters={hasFilters} />
        ) : (
          <>
            <JobsTable
              jobs={paginatedJobs}
              onView={handleView}
              onEdit={handleEdit}
              onDuplicate={handleDuplicate}
              onShare={handleShare}
              onDelete={handleDelete}
            />

            {totalPages > 1 && (
              <JobsPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            )}
          </>
        )}

        <JobDetailsDialogImproved
          job={selectedJob}
          open={showViewDialog}
          onOpenChange={setShowViewDialog}
        />

        <JobEditDialog
          job={selectedJob}
          open={showEditDialog}
          onOpenChange={setShowEditDialog}
        />

        <PostJobDialog
          open={showPostDialog}
          onOpenChange={setShowPostDialog}
          onGenerateSample={handleGenerateSample}
        />
      </div>
    </DashboardLayout>
  );
};

export default Jobs;
