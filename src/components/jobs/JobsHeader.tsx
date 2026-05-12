
import { Plus, Database } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { generateSampleHealthcareJobs } from "@/utils/healthcareJobsGenerator";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

interface JobsHeaderProps {
  jobCount: number;
}

const JobsHeader = ({ jobCount }: JobsHeaderProps) => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [showJobFormDialog, setShowJobFormDialog] = useState(false);

  const handleGenerateSampleJobs = async () => {
    try {
      toast({
        title: "Generating Jobs",
        description: "Creating sample healthcare jobs...",
      });

      const result = await generateSampleHealthcareJobs();
      
      // Refresh the jobs data
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
      
      toast({
        title: "Success",
        description: `${result.count} sample healthcare jobs have been created!`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate sample jobs. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handlePostNewJob = () => {
    setShowJobFormDialog(true);
  };

  return (
    <>
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Jobs</h1>
          <p className="text-gray-600">Manage your job postings and requirements</p>
        </div>
        <div className="flex gap-3">
          <Button 
            variant="outline" 
            onClick={handleGenerateSampleJobs}
            className="bg-white hover:bg-gray-50 border-gray-200 text-gray-700 font-medium"
          >
            <Database className="h-4 w-4 mr-2" />
            Generate Sample Jobs
          </Button>
          <Button 
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-sm"
            onClick={handlePostNewJob}
          >
            <Plus className="h-4 w-4 mr-2" />
            Post New Job
          </Button>
        </div>
      </div>

      {/* Job Form Dialog */}
      <Dialog open={showJobFormDialog} onOpenChange={setShowJobFormDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Post New Job</DialogTitle>
          </DialogHeader>
          <div className="p-6">
            <div className="text-center text-gray-600 py-12">
              <div className="mb-4">
                <Plus className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Job Posting Form</h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                The job posting form will be available soon. For now, you can use the "Generate Sample Jobs" button to add jobs to your system.
              </p>
              <Button onClick={() => setShowJobFormDialog(false)} variant="outline">
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default JobsHeader;
