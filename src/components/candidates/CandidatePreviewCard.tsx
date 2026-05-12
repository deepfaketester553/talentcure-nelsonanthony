
import React, { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Lock, 
  Unlock, 
  Star, 
  MapPin, 
  Calendar,
  GraduationCap,
  CreditCard,
  Eye,
  Sparkles
} from "lucide-react";
import { Candidate } from "@/hooks/useCandidates";
import { useUserRole, useProfileUnlocks, useUserCredits } from "@/hooks/useAuth";
import { UnlockProfileDialog } from "./UnlockProfileDialog";

interface CandidatePreviewCardProps {
  candidate: Candidate;
  matchScore?: number;
  onUnlockSuccess?: () => void;
}

export const CandidatePreviewCard = ({ 
  candidate, 
  matchScore = 85,
  onUnlockSuccess 
}: CandidatePreviewCardProps) => {
  const { data: userRole } = useUserRole();
  const { data: profileUnlocks = [] } = useProfileUnlocks();
  const { data: userCredits } = useUserCredits();
  const [showUnlockDialog, setShowUnlockDialog] = useState(false);

  const isUnlocked = profileUnlocks.some(unlock => unlock.candidate_id === candidate.id);
  const canUnlock = (userRole === 'manager' || userRole === 'user') && !isUnlocked;
  const hasEnoughCredits = (userCredits?.credits || 0) >= 5;

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return "bg-green-100 text-green-800 border-green-300";
    if (score >= 80) return "bg-blue-100 text-blue-800 border-blue-300";
    if (score >= 70) return "bg-yellow-100 text-yellow-800 border-yellow-300";
    return "bg-gray-100 text-gray-800 border-gray-300";
  };

  const handleUnlockSuccess = () => {
    setShowUnlockDialog(false);
    onUnlockSuccess?.();
  };

  const renderSkillsPreview = () => {
    if (!candidate.skill_set || candidate.skill_set.length === 0) return null;
    
    const visibleSkills = isUnlocked ? candidate.skill_set : candidate.skill_set.slice(0, 2);
    const hiddenCount = candidate.skill_set.length - 2;
    
    return (
      <div className="mt-3">
        <div className="flex flex-wrap items-center gap-1">
          {visibleSkills.map((skill, index) => (
            <Badge 
              key={index} 
              variant="outline" 
              className="text-xs bg-blue-50 text-blue-700 border-blue-200"
            >
              {skill}
            </Badge>
          ))}
          {!isUnlocked && hiddenCount > 0 && (
            <Badge variant="outline" className="text-xs bg-gray-50 text-gray-500">
              <Lock className="h-3 w-3 mr-1" />
              +{hiddenCount} more
            </Badge>
          )}
        </div>
      </div>
    );
  };

  const renderContactInfo = () => {
    if (isUnlocked) {
      return (
        <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm">
              <Unlock className="h-3 w-3 text-green-600" />
              <span className="text-green-700 font-medium">Contact Details Available</span>
            </div>
            <div className="text-xs text-green-600">
              📧 {candidate.email}
            </div>
            {candidate.phone && (
              <div className="text-xs text-green-600">
                📞 {candidate.phone}
              </div>
            )}
            {candidate.location && (
              <div className="text-xs text-green-600">
                📍 {candidate.location}
              </div>
            )}
          </div>
        </div>
      );
    }

    return (
      <div className="mt-3 p-3 bg-gray-50 border border-gray-200 rounded-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Lock className="h-3 w-3 text-gray-400" />
            <span className="text-xs text-gray-500 font-medium">Contact details locked</span>
          </div>
          <Badge variant="outline" className="text-xs">
            <Eye className="h-3 w-3 mr-1" />
            Preview only
          </Badge>
        </div>
        <div className="mt-2 space-y-1">
          <div className="text-xs text-gray-400">📧 ••••••@••••.com</div>
          <div className="text-xs text-gray-400">📞 •••-•••-••••</div>
          {candidate.location && (
            <div className="text-xs text-gray-400">
              📍 {candidate.location.split(',')[0]}••••
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      <Card className="relative overflow-hidden hover:shadow-lg transition-all duration-300 border-2 hover:border-blue-200">
        {/* Premium match indicator */}
        {matchScore >= 90 && (
          <div className="absolute top-2 right-2 z-10">
            <Badge className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white border-0">
              <Sparkles className="h-3 w-3 mr-1" />
              Premium Match
            </Badge>
          </div>
        )}

        <CardContent className="p-5">
          <div className="flex items-start gap-4">
            {/* Avatar */}
            <Avatar className="h-12 w-12 border-2 border-blue-100">
              <AvatarFallback className="bg-gradient-to-br from-blue-100 to-blue-200 text-blue-800 font-semibold">
                {getInitials(candidate.first_name, candidate.last_name)}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1 min-w-0">
              {/* Header */}
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-semibold text-lg text-gray-900">
                    {candidate.first_name} {candidate.last_name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <GraduationCap className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-600">
                      {candidate.specialization || 'Healthcare Professional'}
                    </span>
                  </div>
                </div>
                
                <Badge className={`${getMatchScoreColor(matchScore)} font-semibold`}>
                  <Star className="h-3 w-3 mr-1" />
                  {matchScore}% Match
                </Badge>
              </div>

              {/* Experience and Status */}
              <div className="flex items-center gap-4 mb-3">
                {candidate.experience_years && (
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <Calendar className="h-3 w-3" />
                    <span>{candidate.experience_years} years exp.</span>
                  </div>
                )}
                {candidate.location && (
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <MapPin className="h-3 w-3" />
                    <span>{candidate.location.split(',')[0]}</span>
                  </div>
                )}
              </div>

              {/* Skills Preview */}
              {renderSkillsPreview()}

              {/* Contact Information */}
              {renderContactInfo()}

              {/* Action Button */}
              {canUnlock && (
                <div className="mt-4 pt-3 border-t border-gray-100">
                  <Button
                    onClick={() => setShowUnlockDialog(true)}
                    disabled={!hasEnoughCredits}
                    className={`w-full ${
                      hasEnoughCredits 
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700' 
                        : 'bg-gray-300 cursor-not-allowed'
                    }`}
                  >
                    <CreditCard className="h-4 w-4 mr-2" />
                    {hasEnoughCredits 
                      ? `Unlock Full Profile (5 Credits)` 
                      : 'Insufficient Credits'
                    }
                  </Button>
                  
                  {!hasEnoughCredits && (
                    <p className="text-xs text-center text-red-600 mt-1">
                      You need {5 - (userCredits?.credits || 0)} more credits
                    </p>
                  )}
                </div>
              )}

              {isUnlocked && (
                <div className="mt-4 pt-3 border-t border-green-100">
                  <Badge className="w-full justify-center bg-green-100 text-green-800 border-green-300">
                    <Unlock className="h-3 w-3 mr-1" />
                    Profile Unlocked - Full Access Available
                  </Badge>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <UnlockProfileDialog
        open={showUnlockDialog}
        onOpenChange={setShowUnlockDialog}
        candidate={candidate}
        onSuccess={handleUnlockSuccess}
      />
    </>
  );
};
