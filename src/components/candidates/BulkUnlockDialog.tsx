
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Users, 
  CreditCard, 
  CheckCircle, 
  AlertCircle,
  Sparkles,
  Calculator
} from "lucide-react";
import { Candidate } from "@/hooks/useCandidates";
import { useUserCredits, useUnlockProfile } from "@/hooks/useAuth";

interface BulkUnlockDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  candidates: Candidate[];
  onSuccess: () => void;
}

export const BulkUnlockDialog = ({ 
  open, 
  onOpenChange, 
  candidates, 
  onSuccess 
}: BulkUnlockDialogProps) => {
  const [isUnlocking, setIsUnlocking] = useState(false);
  const { data: userCredits } = useUserCredits();
  const unlockProfile = useUnlockProfile();

  const totalCost = candidates.length * 5;
  const hasEnoughCredits = (userCredits?.credits || 0) >= totalCost;

  // Calculate bulk discount
  const getBulkDiscount = (count: number) => {
    if (count >= 10) return 0.2; // 20% discount
    if (count >= 5) return 0.15; // 15% discount
    if (count >= 3) return 0.1; // 10% discount
    return 0;
  };

  const discount = getBulkDiscount(candidates.length);
  const discountedCost = Math.floor(totalCost * (1 - discount));
  const savings = totalCost - discountedCost;

  const handleBulkUnlock = async () => {
    setIsUnlocking(true);
    try {
      // Unlock all candidates
      for (const candidate of candidates) {
        await unlockProfile.mutateAsync({ candidateId: candidate.id });
      }
      onSuccess();
      onOpenChange(false);
    } catch (error) {
      console.error('Bulk unlock failed:', error);
    } finally {
      setIsUnlocking(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Bulk Unlock Candidates
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Summary Card */}
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {candidates.length} Candidates Selected
                  </h3>
                  <p className="text-sm text-gray-600">
                    Unlock all contact details at once
                  </p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2">
                    <Calculator className="h-4 w-4 text-blue-600" />
                    <span className="text-lg font-bold text-blue-700">
                      {discountedCost} Credits
                    </span>
                  </div>
                  {savings > 0 && (
                    <div className="flex items-center gap-1 text-sm text-green-600">
                      <Sparkles className="h-3 w-3" />
                      <span>Save {savings} credits!</span>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Discount Information */}
          {discount > 0 && (
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-medium text-green-800">
                    Bulk Discount Applied: {Math.round(discount * 100)}% off
                  </span>
                </div>
                <p className="text-xs text-green-600 mt-1">
                  Original cost: {totalCost} credits → Your price: {discountedCost} credits
                </p>
              </CardContent>
            </Card>
          )}

          {/* Credit Status */}
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2">
              <CreditCard className="h-4 w-4 text-gray-600" />
              <span className="text-sm font-medium">Your Credits:</span>
            </div>
            <Badge variant={hasEnoughCredits ? "default" : "destructive"}>
              {userCredits?.credits || 0} available
            </Badge>
          </div>

          {/* Warning for insufficient credits */}
          {!hasEnoughCredits && (
            <Card className="bg-red-50 border-red-200">
              <CardContent className="p-3">
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  <span className="text-sm font-medium text-red-800">
                    Insufficient Credits
                  </span>
                </div>
                <p className="text-xs text-red-600 mt-1">
                  You need {discountedCost - (userCredits?.credits || 0)} more credits to unlock all profiles.
                </p>
              </CardContent>
            </Card>
          )}

          {/* Candidate List Preview */}
          <div className="max-h-32 overflow-y-auto border rounded-lg p-2 bg-gray-50">
            <p className="text-xs font-medium text-gray-700 mb-2">Candidates to unlock:</p>
            {candidates.slice(0, 3).map((candidate, index) => (
              <div key={candidate.id} className="text-xs text-gray-600 py-1">
                • {candidate.first_name} {candidate.last_name} - {candidate.specialization}
              </div>
            ))}
            {candidates.length > 3 && (
              <p className="text-xs text-gray-500 italic">
                ... and {candidates.length - 3} more
              </p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            <Button 
              variant="outline" 
              onClick={() => onOpenChange(false)} 
              className="flex-1"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleBulkUnlock}
              disabled={!hasEnoughCredits || isUnlocking}
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              {isUnlocking ? (
                'Unlocking...'
              ) : (
                <>
                  <Users className="h-4 w-4 mr-2" />
                  Unlock All ({discountedCost} Credits)
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
