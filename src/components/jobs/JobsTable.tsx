
import { Eye, Edit, Copy, Share2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { type Job } from "@/hooks/useJobs";

interface JobsTableProps {
  jobs: Job[];
  onView: (job: Job) => void;
  onEdit: (job: Job) => void;
  onDuplicate: (job: Job) => void;
  onShare: (job: Job) => void;
  onDelete: (id: string, title: string) => void;
}

const JobsTable = ({ jobs, onView, onEdit, onDuplicate, onShare, onDelete }: JobsTableProps) => {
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

  const handleActionClick = (e: React.MouseEvent, action: () => void) => {
    e.stopPropagation();
    console.log('Job action button clicked');
    action();
  };

  return (
    <Card className="shadow-sm border-0 bg-white">
      <Table>
        <TableHeader>
          <TableRow className="border-b border-gray-100">
            <TableHead className="font-semibold text-gray-900">Job Title</TableHead>
            <TableHead className="font-semibold text-gray-900">Department</TableHead>
            <TableHead className="font-semibold text-gray-900">Type</TableHead>
            <TableHead className="font-semibold text-gray-900">Location</TableHead>
            <TableHead className="font-semibold text-gray-900">Posted Date</TableHead>
            <TableHead className="font-semibold text-gray-900">Status</TableHead>
            <TableHead className="font-semibold text-gray-900 w-40">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {jobs.map((job) => (
            <TableRow key={job.id} className="border-b border-gray-50 hover:bg-gray-50/50">
              <TableCell className="font-medium">
                <button
                  onClick={(e) => handleActionClick(e, () => onView(job))}
                  className="text-left hover:text-blue-600 hover:underline font-semibold text-gray-900 transition-colors"
                >
                  {job.title}
                </button>
              </TableCell>
              <TableCell className="text-gray-600">{job.department}</TableCell>
              <TableCell>
                <Badge 
                  variant="outline" 
                  className={`${getJobTypeColor(job.job_type)} font-medium`}
                >
                  {formatJobType(job.job_type)}
                </Badge>
              </TableCell>
              <TableCell className="text-gray-600">{job.location}</TableCell>
              <TableCell className="text-gray-600">
                {new Date(job.created_at).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </TableCell>
              <TableCell>
                <Badge 
                  variant="outline" 
                  className={`${getStatusColor(job.status)} font-medium`}
                >
                  {formatStatus(job.status)}
                </Badge>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-1">
                  <Button 
                    size="sm" 
                    variant="ghost"
                    onClick={(e) => handleActionClick(e, () => onView(job))}
                    title="View Job Details"
                    className="h-8 w-8 p-0 hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 hover:scale-105"
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="ghost"
                    onClick={(e) => handleActionClick(e, () => onEdit(job))}
                    title="Edit Job"
                    className="h-8 w-8 p-0 hover:bg-amber-50 hover:text-amber-600 transition-all duration-200 hover:scale-105"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="ghost"
                    onClick={(e) => handleActionClick(e, () => onDuplicate(job))}
                    title="Duplicate Job"
                    className="h-8 w-8 p-0 hover:bg-green-50 hover:text-green-600 transition-all duration-200 hover:scale-105"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="ghost"
                    onClick={(e) => handleActionClick(e, () => onShare(job))}
                    title="Share Job"
                    className="h-8 w-8 p-0 hover:bg-purple-50 hover:text-purple-600 transition-all duration-200 hover:scale-105"
                  >
                    <Share2 className="h-4 w-4" />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="ghost"
                    onClick={(e) => handleActionClick(e, () => onDelete(job.id, job.title))}
                    title="Delete Job"
                    className="h-8 w-8 p-0 hover:bg-red-50 hover:text-red-600 transition-all duration-200 hover:scale-105"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
};

export default JobsTable;
