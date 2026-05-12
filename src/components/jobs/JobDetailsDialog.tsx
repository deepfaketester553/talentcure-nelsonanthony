
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { X, MapPin, Calendar, DollarSign, Users, Briefcase } from "lucide-react";
import { type Job } from "@/hooks/useJobs";

interface JobDetailsDialogProps {
  job: Job | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const JobDetailsDialog = ({ job, open, onOpenChange }: JobDetailsDialogProps) => {
  const getStatusColor = (status: string) => {
    const colors = {
      active: "bg-green-100 text-green-800 border-green-200",
      draft: "bg-yellow-100 text-yellow-800 border-yellow-200",
      closed: "bg-gray-100 text-gray-800 border-gray-200"
    };
    return colors[status] || "bg-gray-100 text-gray-800 border-gray-200";
  };

  const getJobTypeColor = (type: string) => {
    const colors = {
      full_time: "bg-blue-100 text-blue-800 border-blue-200",
      part_time: "bg-purple-100 text-purple-800 border-purple-200",
      contract: "bg-orange-100 text-orange-800 border-orange-200",
      travel: "bg-green-100 text-green-800 border-green-200"
    };
    return colors[type] || "bg-gray-100 text-gray-800 border-gray-200";
  };

  const formatJobType = (type: string) => {
    const typeMap = {
      full_time: "Full-Time",
      part_time: "Part-Time",
      contract: "Contract",
      travel: "Travel"
    };
    return typeMap[type] || type;
  };

  const formatStatus = (status: string) => {
    const statusMap = {
      active: "Active",
      draft: "Draft",
      closed: "Closed"
    };
    return statusMap[status] || status;
  };

  if (!job) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden p-0 bg-white">
        <div className="w-full h-full flex flex-col">
          {/* Header */}
          <DialogHeader className="p-6 pb-4 border-b border-gray-100">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <DialogTitle className="text-2xl font-bold text-gray-900 mb-2">
                  {job.title}
                </DialogTitle>
                <div className="flex items-center gap-4 text-gray-600">
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4" />
                    <span>{job.department}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>{job.location}</span>
                  </div>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={() => onOpenChange(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>
            
            <div className="flex items-center gap-3 mt-4">
              <Badge variant="outline" className={getStatusColor(job.status)}>
                {formatStatus(job.status)}
              </Badge>
              <Badge variant="outline" className={getJobTypeColor(job.job_type)}>
                {formatJobType(job.job_type)}
              </Badge>
            </div>
          </DialogHeader>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="space-y-8">
              {/* Quick Info */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {job.salary_range && (
                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <DollarSign className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Salary Range</p>
                      <p className="font-semibold text-gray-900">{job.salary_range}</p>
                    </div>
                  </div>
                )}
                
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Calendar className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Posted Date</p>
                    <p className="font-semibold text-gray-900">
                      {new Date(job.created_at).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <Users className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Candidates</p>
                    <p className="font-semibold text-gray-900">0 Applied</p>
                  </div>
                </div>
              </div>

              {/* Job Description */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Job Description</h3>
                <div className="prose prose-gray max-w-none">
                  <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                    {job.description}
                  </p>
                </div>
              </div>
              
              {/* Requirements */}
              {job.requirements && job.requirements.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Requirements</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {job.requirements.map((req, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{req}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Footer Info */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-100 text-sm text-gray-500">
                <span>Created: {new Date(job.created_at).toLocaleDateString()}</span>
                <span>Last Updated: {new Date(job.updated_at).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default JobDetailsDialog;
