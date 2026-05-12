
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Link } from "react-router-dom";
import { 
  GraduationCap, 
  Edit, 
  Lock,
  Unlock,
  MoreHorizontal,
  CreditCard,
  Eye,
  Sparkles
} from "lucide-react";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Candidate } from "@/hooks/useCandidates";
import { useUserRole, useProfileUnlocks, useUserCredits } from "@/hooks/useAuth";
import { useState } from "react";
import { CandidatePreviewCard } from "./candidates/CandidatePreviewCard";

interface CandidateCardProps {
  candidate: Candidate;
  onEdit?: (candidate: Candidate) => void;
  showActions?: boolean;
  matchScore?: number;
}

const CandidateCard = ({ 
  candidate, 
  onEdit, 
  showActions = true, 
  matchScore 
}: CandidateCardProps) => {
  const { data: userRole } = useUserRole();
  const { data: profileUnlocks = [] } = useProfileUnlocks();
  const { data: userCredits } = useUserCredits();
  const [showPreview, setShowPreview] = useState(false);

  const isUnlocked = profileUnlocks.some(unlock => unlock.candidate_id === candidate.id);
  const canUnlock = (userRole === 'manager' || userRole === 'user') && !isUnlocked;
  const hasEnoughCredits = (userCredits?.credits || 0) >= 5;

  // If match score is provided, use the new preview card for better unlock experience
  if (matchScore !== undefined) {
    return (
      <CandidatePreviewCard 
        candidate={candidate} 
        matchScore={matchScore}
        onUnlockSuccess={() => {
          // Refresh or handle unlock success
          console.log('Profile unlocked successfully');
        }}
      />
    );
  }

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  const getSpecialtyWithExperience = () => {
    const parts = [];
    if (candidate.experience_years) {
      parts.push(`${candidate.experience_years} years`);
    }
    if (candidate.specialization) {
      parts.push(`in ${candidate.specialization}`);
    }
    return parts.join(' ') || 'Experience not specified';
  };

  const renderSkillsSection = () => {
    if (!candidate.skill_set || candidate.skill_set.length === 0) return null;
    
    // Only show top 3 skills for locked profiles
    const skillsToShow = canViewFullProfile ? candidate.skill_set : candidate.skill_set.slice(0, 3);
    const remainingCount = candidate.skill_set.length - 3;
    
    return (
      <div className="mt-3">
        <div className="flex flex-wrap items-center gap-1">
          {skillsToShow.map((skill, index) => (
            <Badge 
              key={index} 
              variant="outline" 
              className="text-xs bg-gray-50 text-gray-700 border-gray-200 font-normal"
            >
              {skill}
            </Badge>
          ))}
          {!canViewFullProfile && remainingCount > 0 && (
            <HoverCard>
              <HoverCardTrigger asChild>
                <button className="text-xs text-gray-500 hover:text-gray-700 ml-1 flex items-center gap-1">
                  <MoreHorizontal className="h-3 w-3" />
                  <span>+{remainingCount} more</span>
                </button>
              </HoverCardTrigger>
              <HoverCardContent className="w-60 p-3">
                <div className="text-center">
                  <Lock className="h-6 w-6 mx-auto mb-2 text-gray-400" />
                  <p className="text-sm text-gray-600">
                    Unlock this profile to view all {candidate.skill_set.length} skills
                  </p>
                  <Button 
                    size="sm" 
                    className="mt-2"
                    onClick={() => setShowPreview(true)}
                  >
                    <Eye className="h-3 w-3 mr-1" />
                    Preview Profile
                  </Button>
                </div>
              </HoverCardContent>
            </HoverCard>
          )}
        </div>
      </div>
    );
  };

  const canViewFullProfile = userRole === 'admin' || isUnlocked;

  const renderContactSection = () => {
    if (canViewFullProfile) {
      return (
        <div className="mt-3 space-y-1">
          <div className="text-xs text-gray-600 truncate">
            📧 {candidate.email}
          </div>
          {candidate.phone && (
            <div className="text-xs text-gray-600">
              📞 {candidate.phone}
            </div>
          )}
          {candidate.location && (
            <div className="text-xs text-gray-600">
              📍 {candidate.location}
            </div>
          )}
        </div>
      );
    }

    return (
      <div className="mt-3">
        <div className="flex items-center justify-between p-2 bg-gray-50 rounded-md border border-gray-100">
          <div className="flex items-center gap-2">
            <Lock className="h-3 w-3 text-gray-400" />
            <span className="text-xs text-gray-500">Contact details locked</span>
          </div>
          {canUnlock && (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    size="sm"
                    variant="ghost"
                    className={`h-6 px-2 text-xs hover:bg-white ${
                      !hasEnoughCredits ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                    onClick={() => hasEnoughCredits && setShowPreview(true)}
                    disabled={!hasEnoughCredits}
                  >
                    <CreditCard className="h-3 w-3 mr-1" />
                    Unlock (5 credits)
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  {hasEnoughCredits 
                    ? "View full details and contact info by spending credits"
                    : "Insufficient credits. You need 5 credits to unlock this profile."
                  }
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      <Card className="card-isometric border-healthcare-accent/20 hover:border-healthcare-accent/40 transition-all duration-500 bg-card/95 backdrop-blur-sm group relative overflow-hidden">
        {/* Isometric accent line */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-healthcare-accent to-healthcare-secondary"></div>
        
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            {/* Enhanced Avatar */}
            <Avatar className="h-12 w-12 border-2 border-healthcare-accent/20 ring-2 ring-healthcare-accent/10 group-hover:ring-healthcare-accent/30 transition-all duration-300">
              <AvatarFallback className="bg-gradient-to-br from-healthcare-accent/20 to-healthcare-support/20 text-healthcare-primary text-sm font-bold">
                {getInitials(candidate.first_name, candidate.last_name)}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1 min-w-0">
              {/* Header Section */}
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <Link 
                    to={`/candidates/${candidate.id}`}
                    className="hover:text-healthcare-accent transition-colors"
                  >
                    <h4 className="font-bold text-healthcare-primary truncate text-lg hover:underline cursor-pointer">
                      {candidate.first_name} {candidate.last_name}
                    </h4>
                  </Link>
                  
                  {/* Combined Specialty + Experience */}
                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-6 h-6 bg-healthcare-secondary/10 rounded-lg flex items-center justify-center">
                      <GraduationCap className="h-4 w-4 text-healthcare-secondary" />
                    </div>
                    <span className="text-sm text-muted-foreground truncate font-medium">
                      {getSpecialtyWithExperience()}
                    </span>
                  </div>
                </div>

                {/* Status Badges */}
                <div className="flex items-center gap-2 ml-3">
                  {isUnlocked && (
                    <Badge className="tag-healthcare">
                      <Unlock className="h-3 w-3 mr-1" />
                      Unlocked
                    </Badge>
                  )}
                </div>
              </div>

              {/* Skills Section */}
              {renderSkillsSection()}
              
              {/* Contact Section */}
              {renderContactSection()}
            </div>

            {/* Edit Button */}
            {showActions && onEdit && userRole !== 'user' && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(candidate);
                }}
                className="opacity-0 group-hover:opacity-100 transition-all duration-300 p-2 hover:bg-healthcare-accent/10 rounded-xl transform hover:scale-110"
                title="Edit candidate"
              >
                <Edit className="h-5 w-5 text-healthcare-accent" />
              </button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Preview Dialog */}
      {showPreview && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-card rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-4">
              <CandidatePreviewCard 
                candidate={candidate} 
                matchScore={85} // Default score for preview
                onUnlockSuccess={() => {
                  setShowPreview(false);
                  console.log('Profile unlocked successfully');
                }}
              />
              <Button 
                variant="outline" 
                className="w-full mt-4"
                onClick={() => setShowPreview(false)}
              >
                Close Preview
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CandidateCard;
