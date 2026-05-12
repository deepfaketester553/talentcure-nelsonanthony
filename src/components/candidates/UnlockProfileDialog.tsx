
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Lock, 
  Unlock, 
  CreditCard, 
  CheckCircle, 
  AlertTriangle,
  Star,
  Phone,
  Mail,
  MapPin,
  FileText,
  Eye,
  TrendingUp
} from "lucide-react";
import { Candidate } from "@/hooks/useCandidates";
import { useUserCredits, useUnlockProfile } from "@/hooks/useAuth";
import { CreditPurchaseDialog } from "./CreditPurchaseDialog";

interface UnlockProfileDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  candidate: Candidate | null;
  onSuccess: () => void;
}

export const UnlockProfileDialog = ({ 
  open, 
  onOpenChange, 
  candidate, 
  onSuccess 
}: UnlockProfileDialogProps) => {
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [showCreditPurchase, setShowCreditPurchase] = useState(false);
  const { data: userCredits } = useUserCredits();
  const unlockProfile = useUnlockProfile();

  const hasEnoughCredits = (userCredits?.credits || 0) >= 5;
  const creditDeficit = Math.max(0, 5 - (userCredits?.credits || 0));

  const handleUnlock = async () => {
    if (!candidate || !hasEnoughCredits) return;
    
    setIsUnlocking(true);
    try {
      await unlockProfile.mutateAsync({ candidateId: candidate.id });
      onSuccess();
      onOpenChange(false);
    } catch (error) {
      console.error('Unlock failed:', error);
    } finally {
      setIsUnlocking(false);
    }
  };

  const handleBuyCredits = () => {
    setShowCreditPurchase(true);
  };

  if (!candidate) return null;

  const unlockFeatures = [
    {
      icon: Mail,
      title: "Email Address",
      description: "Direct contact email",
      preview: `${candidate.email?.slice(0, 3)}••••@••••.com`
    },
    {
      icon: Phone,
      title: "Phone Number",
      description: "Primary contact number",
      preview: candidate.phone ? `${candidate.phone.slice(0, 3)}-•••-••••` : "•••-•••-••••"
    },
    {
      icon: MapPin,
      title: "Full Address",
      description: "Complete location details",
      preview: candidate.location ? `${candidate.location.split(',')[0]}••••` : "Location details"
    },
    {
      icon: FileText,
      title: "Resume & Documents",
      description: "Downloadable documents",
      preview: "Resume.pdf, Cover letter..."
    }
  ];

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Lock className="h-5 w-5" />
              Unlock Premium Profile
            </DialogTitle>
            <DialogDescription>
              Get full access to {candidate.first_name} {candidate.last_name}'s contact details
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            {/* Candidate Preview */}
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-800 font-semibold">
                      {candidate.first_name[0]}{candidate.last_name[0]}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">
                      {candidate.first_name} {candidate.last_name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {candidate.specialization || 'Healthcare Professional'}
                    </p>
                    {candidate.experience_years && (
                      <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                        <TrendingUp className="h-3 w-3" />
                        <span>{candidate.experience_years} years experience</span>
                      </div>
                    )}
                  </div>
                  <Badge className="bg-green-100 text-green-800 border-green-300">
                    <Star className="h-3 w-3 mr-1" />
                    Premium
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* What You'll Get */}
            <Card>
              <CardContent className="p-4">
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Eye className="h-4 w-4" />
                  What you'll unlock:
                </h4>
                <div className="space-y-3">
                  {unlockFeatures.map((feature, index) => {
                    const Icon = feature.icon;
                    return (
                      <div key={index} className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
                        <div className="flex-shrink-0">
                          <Icon className="h-4 w-4 text-blue-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900">
                            {feature.title}
                          </p>
                          <p className="text-xs text-gray-500">
                            {feature.description}
                          </p>
                        </div>
                        <div className="text-xs text-gray-400 font-mono">
                          {feature.preview}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Credit Status */}
            <Card className={hasEnoughCredits ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CreditCard className={`h-4 w-4 ${hasEnoughCredits ? 'text-green-600' : 'text-red-600'}`} />
                    <span className="font-medium">Credit Status</span>
                  </div>
                  <Badge variant={hasEnoughCredits ? "default" : "destructive"}>
                    {userCredits?.credits || 0} available
                  </Badge>
                </div>
                
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-sm text-gray-600">Cost to unlock:</span>
                  <span className="font-semibold">5 Credits</span>
                </div>

                {!hasEnoughCredits && (
                  <div className="mt-3 p-2 bg-red-100 rounded-lg">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                      <span className="text-sm font-medium text-red-800">
                        Need {creditDeficit} more credits
                      </span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                onClick={() => onOpenChange(false)} 
                className="flex-1"
              >
                Cancel
              </Button>
              
              {hasEnoughCredits ? (
                <Button 
                  onClick={handleUnlock}
                  disabled={isUnlocking}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  {isUnlocking ? (
                    'Unlocking...'
                  ) : (
                    <>
                      <Unlock className="h-4 w-4 mr-2" />
                      Unlock (5 Credits)
                    </>
                  )}
                </Button>
              ) : (
                <Button 
                  onClick={handleBuyCredits}
                  className="flex-1 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
                >
                  <CreditCard className="h-4 w-4 mr-2" />
                  Buy Credits
                </Button>
              )}
            </div>

            {/* Success Rate Info */}
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-800">
                    85% of unlocked profiles lead to successful interviews
                  </span>
                </div>
                <p className="text-xs text-blue-600 mt-1">
                  Based on platform analytics from similar candidates
                </p>
              </CardContent>
            </Card>
          </div>
        </DialogContent>
      </Dialog>

      <CreditPurchaseDialog
        open={showCreditPurchase}
        onOpenChange={setShowCreditPurchase}
        suggestedAmount={Math.max(25, creditDeficit + 20)}
        reason="to unlock this candidate profile"
      />
    </>
  );
};
