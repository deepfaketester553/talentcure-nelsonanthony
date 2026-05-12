
import { useState } from 'react';
import { Dialog, DialogContent, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CreditCard, Lock, X } from 'lucide-react';
import { useUnlockProfile, useUserCredits } from '@/hooks/useAuth';

interface UnlockProfileDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  candidateId: string;
  candidateName: string;
}

const UnlockProfileDialog = ({ open, onOpenChange, candidateId, candidateName }: UnlockProfileDialogProps) => {
  const [isUnlocking, setIsUnlocking] = useState(false);
  const unlockProfile = useUnlockProfile();
  const { data: userCredits } = useUserCredits();

  const handleUnlock = async () => {
    setIsUnlocking(true);
    try {
      await unlockProfile.mutateAsync({ candidateId });
      onOpenChange(false);
    } finally {
      setIsUnlocking(false);
    }
  };

  const handleClose = () => {
    onOpenChange(false);
  };

  const hasEnoughCredits = (userCredits?.credits || 0) >= 5;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-hidden p-0">
        <div className="w-full h-full flex flex-col">
          {/* Sticky Header with Close Button */}
          <div className="sticky top-0 z-50 bg-white p-6 border-b flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Lock className="h-5 w-5" />
              <h2 className="text-xl font-semibold">Unlock Full Profile</h2>
            </div>
            <Button variant="ghost" size="icon" onClick={handleClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Scrollable Content Area */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="space-y-4">
              <div className="text-center">
                <p className="text-lg font-medium">{candidateName}</p>
                <p className="text-gray-600 mt-2">
                  Unlock full contact details including email and phone number.
                </p>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-blue-600" />
                    <span className="font-medium">Cost: 5 Credits</span>
                  </div>
                  <Badge variant="outline">
                    Your Credits: {userCredits?.credits || 0}
                  </Badge>
                </div>
              </div>

              {!hasEnoughCredits && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                  <p className="text-red-700 text-sm">
                    Insufficient credits. You need at least 5 credits to unlock this profile.
                  </p>
                </div>
              )}

              <div className="text-sm text-gray-500">
                <p>• This action cannot be undone</p>
                <p>• Profile will be permanently unlocked for your account</p>
                <p>• Credits will be deducted immediately</p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <DialogFooter className="p-6 border-t">
            <Button variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button 
              onClick={handleUnlock}
              disabled={!hasEnoughCredits || isUnlocking}
              className="min-w-[120px]"
            >
              {isUnlocking ? 'Unlocking...' : 'Unlock (5 Credits)'}
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default UnlockProfileDialog;
