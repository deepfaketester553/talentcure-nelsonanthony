
import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Lock, Eye, CreditCard } from "lucide-react";
import { Candidate } from "@/hooks/useCandidates";
import { useProfileUnlocks, useUserCredits } from "@/hooks/useAuth";
import { formatExperience, formatSalary } from "@/lib/utils";

interface CandidatesViewDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  candidate: Candidate | null;
  onUnlockClick?: (candidate: Candidate) => void;
}

const CandidatesViewDialog = ({ open, onOpenChange, candidate, onUnlockClick }: CandidatesViewDialogProps) => {
  const { data: profileUnlocks = [] } = useProfileUnlocks();
  const { data: userCredits } = useUserCredits();

  const getStatusColor = (status: string) => {
    const colors = {
      applied: "bg-blue-100 text-blue-800",
      screening: "bg-yellow-100 text-yellow-800", 
      interview: "bg-purple-100 text-purple-800",
      offer: "bg-green-100 text-green-800",
      hired: "bg-emerald-100 text-emerald-800",
      rejected: "bg-red-100 text-red-800"
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

  if (!candidate) return null;

  const isUnlocked = profileUnlocks.some(unlock => unlock.candidate_id === candidate.id);
  const hasEnoughCredits = (userCredits?.credits || 0) >= 5;

  const renderLockedContent = () => (
    <div className="space-y-6">
      <div className="text-center py-8">
        <Lock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Profile Locked</h3>
        <p className="text-gray-600 mb-4">
          Unlock this profile to view complete contact details and additional information.
        </p>
      </div>

      {/* Limited Preview Information */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h4 className="font-semibold text-gray-700 mb-3">Preview Information</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h5 className="font-medium text-sm text-gray-600 mb-1">Basic Details</h5>
            <div className="space-y-1 text-sm">
              <p><span className="font-medium">Name:</span> {candidate.first_name} {candidate.last_name}</p>
              <p><span className="font-medium">Email:</span> {candidate.email?.slice(0, 3)}••••@••••.com</p>
              {candidate.specialization && <p><span className="font-medium">Specialty:</span> {candidate.specialization}</p>}
              <p><span className="font-medium">Experience:</span> {formatExperience(candidate.experience_years)}</p>
            </div>
          </div>
          <div>
            <h5 className="font-medium text-sm text-gray-600 mb-1">Professional Info</h5>
            <div className="space-y-1 text-sm">
              {candidate.location && <p><span className="font-medium">Location:</span> {candidate.location.split(',')[0]}••••</p>}
              <p><span className="font-medium">Expected Salary:</span> {formatSalary(candidate.expected_salary)}</p>
              <p><span className="font-medium">Status:</span> 
                <Badge className={`ml-2 ${getStatusColor(candidate.status || 'applied')}`}>
                  {(candidate.status || 'applied').charAt(0).toUpperCase() + (candidate.status || 'applied').slice(1)}
                </Badge>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Skills Preview */}
      {candidate.skill_set && candidate.skill_set.length > 0 && (
        <div>
          <h4 className="font-semibold text-sm text-gray-600 mb-2">Skills (Preview)</h4>
          <div className="flex flex-wrap gap-2">
            {candidate.skill_set.slice(0, 3).map((skill, index) => (
              <Badge key={index} variant="secondary">{skill}</Badge>
            ))}
            {candidate.skill_set.length > 3 && (
              <Badge variant="outline" className="bg-gray-100">
                <Lock className="h-3 w-3 mr-1" />
                +{candidate.skill_set.length - 3} more
              </Badge>
            )}
          </div>
        </div>
      )}

      {/* Unlock Action */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h4 className="font-semibold text-blue-900">Unlock Full Profile</h4>
            <p className="text-sm text-blue-700">Get complete contact details and additional information</p>
          </div>
          <Badge variant="outline" className="bg-white">
            5 Credits
          </Badge>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="text-sm text-blue-600">
            Your Credits: {userCredits?.credits || 0}
          </div>
          <Button
            onClick={() => onUnlockClick?.(candidate)}
            disabled={!hasEnoughCredits}
            className={hasEnoughCredits ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-300 cursor-not-allowed'}
          >
            <CreditCard className="h-4 w-4 mr-2" />
            {hasEnoughCredits ? 'Unlock Profile' : 'Insufficient Credits'}
          </Button>
        </div>
      </div>
    </div>
  );

  const renderUnlockedContent = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-4">
        <Eye className="h-5 w-5 text-green-600" />
        <Badge className="bg-green-100 text-green-800">Profile Unlocked</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h3 className="font-semibold text-sm text-gray-600 mb-1">Contact Information</h3>
          <div className="space-y-1 text-sm">
            <p><span className="font-medium">Email:</span> {candidate.email}</p>
            {candidate.phone && <p><span className="font-medium">Phone:</span> {candidate.phone}</p>}
            {candidate.mobile && <p><span className="font-medium">Mobile:</span> {candidate.mobile}</p>}
            {candidate.location && <p><span className="font-medium">Location:</span> {candidate.location}</p>}
          </div>
        </div>
        <div>
          <h3 className="font-semibold text-sm text-gray-600 mb-1">Professional Details</h3>
          <div className="space-y-1 text-sm">
            {candidate.current_job_title && <p><span className="font-medium">Current Role:</span> {candidate.current_job_title}</p>}
            {candidate.current_employer && <p><span className="font-medium">Employer:</span> {candidate.current_employer}</p>}
            {candidate.specialization && <p><span className="font-medium">Specialty:</span> {candidate.specialization}</p>}
            <p><span className="font-medium">Experience:</span> {formatExperience(candidate.experience_years)}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h3 className="font-semibold text-sm text-gray-600 mb-1">Compensation</h3>
          <div className="space-y-1 text-sm">
            <p><span className="font-medium">Expected Salary:</span> {formatSalary(candidate.expected_salary)}</p>
            {candidate.current_salary && <p><span className="font-medium">Current Salary:</span> {formatSalary(candidate.current_salary)}</p>}
          </div>
        </div>
        <div>
          <h3 className="font-semibold text-sm text-gray-600 mb-1">Education & Status</h3>
          <div className="space-y-1 text-sm">
            {candidate.highest_qualification && <p><span className="font-medium">Education:</span> {candidate.highest_qualification}</p>}
            <p><span className="font-medium">Status:</span> 
              <Badge className={`ml-2 ${getStatusColor(candidate.status || 'applied')}`}>
                {(candidate.status || 'applied').charAt(0).toUpperCase() + (candidate.status || 'applied').slice(1)}
              </Badge>
            </p>
            {candidate.source && <p><span className="font-medium">Source:</span> {candidate.source}</p>}
          </div>
        </div>
      </div>

      {candidate.skill_set && candidate.skill_set.length > 0 && (
        <div>
          <h3 className="font-semibold text-sm text-gray-600 mb-2">Skills</h3>
          <div className="flex flex-wrap gap-2">
            {candidate.skill_set.map((skill, index) => (
              <Badge key={index} variant="secondary">{skill}</Badge>
            ))}
          </div>
        </div>
      )}

      {candidate.certifications && candidate.certifications.length > 0 && (
        <div>
          <h3 className="font-semibold text-sm text-gray-600 mb-2">Certifications</h3>
          <div className="flex flex-wrap gap-2">
            {candidate.certifications.map((cert, index) => (
              <Badge key={index} variant="outline">{cert}</Badge>
            ))}
          </div>
        </div>
      )}

      {candidate.additional_info && (
        <div>
          <h3 className="font-semibold text-sm text-gray-600 mb-1">Additional Information</h3>
          <p className="text-sm bg-gray-50 p-3 rounded-md">{candidate.additional_info}</p>
        </div>
      )}

      {candidate.linkedin_profile && (
        <div>
          <h3 className="font-semibold text-sm text-gray-600 mb-1">Social Profiles</h3>
          <div className="space-y-1 text-sm">
            <p><span className="font-medium">LinkedIn:</span> 
              <a href={candidate.linkedin_profile} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline ml-1">
                {candidate.linkedin_profile}
              </a>
            </p>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {candidate.first_name} {candidate.last_name}
          </DialogTitle>
          <DialogDescription>
            {isUnlocked ? 'Complete candidate profile' : 'Limited candidate preview'}
          </DialogDescription>
        </DialogHeader>
        
        {isUnlocked ? renderUnlockedContent() : renderLockedContent()}
      </DialogContent>
    </Dialog>
  );
};

export default CandidatesViewDialog;
