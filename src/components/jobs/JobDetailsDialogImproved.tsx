
import React from 'react';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MapPin, Calendar, DollarSign, Users, Edit, Eye, Share, Building, Clock, FileText } from 'lucide-react';
import { Job } from '@/hooks/useJobs';

interface JobDetailsDialogImprovedProps {
  job: Job | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const JobDetailsDialogImproved = ({ job, open, onOpenChange }: JobDetailsDialogImprovedProps) => {
  if (!job) return null;

  const handleViewCandidates = () => {
    window.location.href = `/pipeline?jobId=${job.id}`;
  };

  const handleEditJob = () => {
    console.log('Edit job:', job.id);
  };

  const handleShareJob = () => {
    console.log('Share job:', job.id);
  };

  const getStatusColor = (status: string) => {
    const colors = {
      active: "bg-green-100 text-green-800 border-green-200",
      draft: "bg-yellow-100 text-yellow-800 border-yellow-200",
      paused: "bg-orange-100 text-orange-800 border-orange-200",
      closed: "bg-gray-100 text-gray-800 border-gray-200"
    };
    return colors[status] || "bg-gray-100 text-gray-800 border-gray-200";
  };

  const getJobTypeColor = (type: string) => {
    const colors = {
      full_time: "bg-blue-100 text-blue-800 border-blue-200",
      part_time: "bg-purple-100 text-purple-800 border-purple-200",
      contract: "bg-indigo-100 text-indigo-800 border-indigo-200",
      travel: "bg-teal-100 text-teal-800 border-teal-200"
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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl h-[90vh] flex flex-col p-0 overflow-hidden">
        {/* Fixed Header */}
        <DialogHeader className="px-6 py-4 border-b bg-white flex-shrink-0">
          <div className="space-y-3">
            <DialogTitle className="text-2xl font-bold text-gray-900 pr-8">{job.title}</DialogTitle>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <Building className="h-4 w-4" />
                <span>{job.department}</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                <span>{job.location}</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>Posted {new Date(job.created_at).toLocaleDateString()}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Badge 
                variant="outline" 
                className={`${getStatusColor(job.status)} font-medium`}
              >
                {job.status.toUpperCase()}
              </Badge>
              <Badge 
                variant="outline" 
                className={`${getJobTypeColor(job.job_type)} font-medium`}
              >
                {formatJobType(job.job_type)}
              </Badge>
            </div>
          </div>
        </DialogHeader>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <div className="px-6 py-6 space-y-8">
              {/* Key Information Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl border border-blue-200">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-500 rounded-lg">
                      <DollarSign className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-blue-700">Salary Range</p>
                      <p className="font-bold text-blue-900">
                        {job.salary_range || 'Not specified'}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-xl border border-purple-200">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-500 rounded-lg">
                      <Clock className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-purple-700">Job Type</p>
                      <p className="font-bold text-purple-900">
                        {formatJobType(job.job_type)}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-xl border border-green-200">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-500 rounded-lg">
                      <Users className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-green-700">Applications</p>
                      <p className="font-bold text-green-900">0 Received</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Job Description Section */}
              <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <FileText className="h-5 w-5 text-gray-600" />
                  <h3 className="text-xl font-semibold text-gray-900">Job Description</h3>
                </div>
                <div className="prose prose-gray max-w-none">
                  <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                    {job.description || 'No description provided for this position. Please contact HR for more details about the role and responsibilities.'}
                  </p>
                </div>
              </div>

              {/* Requirements Section */}
              {job.requirements && job.requirements.length > 0 && (
                <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Requirements</h3>
                  <div className="space-y-3">
                    {job.requirements.map((requirement, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{requirement}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Additional Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Department</h3>
                  <p className="text-gray-700">{job.department}</p>
                </div>
                
                <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Location</h3>
                  <p className="text-gray-700">{job.location}</p>
                </div>
              </div>

              {/* Posted Date */}
              <div className="bg-gray-50 rounded-xl border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Posted Date</h3>
                    <p className="text-gray-600">{new Date(job.created_at).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">Last updated</p>
                    <p className="text-gray-600">{new Date(job.updated_at || job.created_at).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollArea>
        </div>

        {/* Fixed Footer */}
        <DialogFooter className="px-6 py-4 border-t bg-gray-50 flex-shrink-0">
          <div className="flex justify-between items-center w-full">
            <div className="flex gap-2">
              <Button variant="outline" onClick={handleShareJob} className="hover:bg-blue-50 hover:text-blue-700 hover:border-blue-300">
                <Share className="h-4 w-4 mr-2" />
                Share Job
              </Button>
              <Button variant="outline" onClick={handleEditJob} className="hover:bg-amber-50 hover:text-amber-700 hover:border-amber-300">
                <Edit className="h-4 w-4 mr-2" />
                Edit Job
              </Button>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => onOpenChange(false)}>
                Close
              </Button>
              <Button 
                onClick={handleViewCandidates} 
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white"
              >
                <Eye className="h-4 w-4 mr-2" />
                View Candidates
              </Button>
            </div>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default JobDetailsDialogImproved;
