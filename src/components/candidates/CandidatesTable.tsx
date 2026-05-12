
import React from 'react';
import { Eye, Edit, Trash2, Video, FileText, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Candidate } from "@/hooks/useCandidates";

interface CandidatesTableProps {
  candidates: Candidate[];
  onView: (candidate: Candidate) => void;
  onEdit: (candidate: Candidate) => void;
  onDelete: (id: string, name: string) => void;
  onVideoInterview: (candidate: Candidate) => void;
  onCreateOffer: (candidate: Candidate) => void;
  onCreateAppointment: (candidate: Candidate) => void;
}

const CandidatesTable = ({
  candidates,
  onView,
  onEdit,
  onDelete,
  onVideoInterview,
  onCreateOffer,
  onCreateAppointment
}: CandidatesTableProps) => {
  const getStatusColor = (status: string) => {
    const colors = {
      applied: "bg-blue-100 text-blue-800 border-blue-200",
      screening: "bg-yellow-100 text-yellow-800 border-yellow-200", 
      interview: "bg-orange-100 text-orange-800 border-orange-200",
      offer: "bg-green-100 text-green-800 border-green-200",
      hired: "bg-emerald-100 text-emerald-800 border-emerald-200",
      rejected: "bg-red-100 text-red-800 border-red-200"
    };
    return colors[status] || "bg-gray-100 text-gray-800 border-gray-200";
  };

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  const formatSalary = (salary: number | null) => {
    if (!salary) return "Not specified";
    return `$${salary.toLocaleString()}`;
  };

  const formatExperience = (years: number | null) => {
    if (!years) return "Not specified";
    return `${years} years`;
  };

  const handleActionClick = (e: React.MouseEvent, action: () => void) => {
    e.stopPropagation();
    console.log('Action button clicked');
    action();
  };

  const handleNameClick = (candidate: Candidate) => {
    console.log('Candidate name clicked:', candidate.first_name, candidate.last_name);
    onView(candidate);
  };

  return (
    <TooltipProvider>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Candidate</TableHead>
            <TableHead>Specialty</TableHead>
            <TableHead>Experience</TableHead>
            <TableHead>Expected Salary</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="w-32">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {candidates.map((candidate) => (
            <TableRow key={candidate.id} className="hover:bg-gray-50">
              <TableCell className="font-medium">
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-gradient-to-br from-blue-100 to-blue-200 text-blue-800 text-xs font-medium">
                      {getInitials(candidate.first_name, candidate.last_name)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <button
                      onClick={() => handleNameClick(candidate)}
                      className="font-medium text-left hover:text-blue-600 hover:underline transition-colors cursor-pointer"
                    >
                      {candidate.first_name} {candidate.last_name}
                    </button>
                    <div className="text-sm text-gray-500">{candidate.email}</div>
                  </div>
                </div>
              </TableCell>
              <TableCell>{candidate.specialization || "Healthcare Professional"}</TableCell>
              <TableCell>{formatExperience(candidate.experience_years)}</TableCell>
              <TableCell>{formatSalary(candidate.expected_salary)}</TableCell>
              <TableCell>{candidate.location || "Not specified"}</TableCell>
              <TableCell>
                <Badge className={getStatusColor(candidate.status || 'applied')}>
                  {(candidate.status || 'applied').charAt(0).toUpperCase() + (candidate.status || 'applied').slice(1)}
                </Badge>
              </TableCell>
              <TableCell>
                <div className="flex gap-1">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button 
                        size="sm" 
                        variant="ghost"
                        onClick={(e) => handleActionClick(e, () => onView(candidate))}
                        className="h-8 w-8 p-0 hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>View Profile</TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button 
                        size="sm" 
                        variant="ghost"
                        onClick={(e) => handleActionClick(e, () => onEdit(candidate))}
                        className="h-8 w-8 p-0 hover:bg-gray-50 hover:text-gray-600"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Edit</TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button 
                        size="sm" 
                        variant="ghost"
                        onClick={(e) => handleActionClick(e, () => onVideoInterview(candidate))}
                        className="h-8 w-8 p-0 hover:bg-blue-50 hover:text-blue-700"
                      >
                        <Video className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Schedule Interview</TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button 
                        size="sm" 
                        variant="ghost"
                        onClick={(e) => handleActionClick(e, () => onCreateOffer(candidate))}
                        className="h-8 w-8 p-0 hover:bg-green-50 hover:text-green-700"
                      >
                        <FileText className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Create Offer</TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button 
                        size="sm" 
                        variant="ghost"
                        onClick={(e) => handleActionClick(e, () => onCreateAppointment(candidate))}
                        className="h-8 w-8 p-0 hover:bg-purple-50 hover:text-purple-700"
                      >
                        <Calendar className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Create Appointment</TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button 
                        size="sm" 
                        variant="ghost"
                        onClick={(e) => handleActionClick(e, () => onDelete(candidate.id, `${candidate.first_name} ${candidate.last_name}`))}
                        className="h-8 w-8 p-0 hover:bg-red-50 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Delete</TooltipContent>
                  </Tooltip>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TooltipProvider>
  );
};

export default CandidatesTable;
