
import { Badge } from "@/components/ui/badge";
import { CreditCard, Clock } from "lucide-react";
import { useUserCredits } from "@/hooks/useAuth";
import { useProfile } from "@/hooks/useProfile";

const UserCreditsDisplay = () => {
  const { data: userCredits } = useUserCredits();
  const { data: profile } = useProfile();

  if (!userCredits) return null;

  // Calculate trial days left
  const trialEnd = profile?.trial_expires_at ? new Date(profile.trial_expires_at) : null;
  const now = new Date();
  const daysLeft = trialEnd ? Math.max(0, Math.ceil((trialEnd.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))) : 0;
  const isTrialActive = daysLeft > 0;

  return (
    <div className="flex items-center gap-3">
      <Badge variant="outline" className="flex items-center gap-2 px-3 py-1">
        <CreditCard className="h-4 w-4" />
        <span className="font-medium">{userCredits.credits} Credits</span>
      </Badge>
      
      {isTrialActive ? (
        <Badge 
          variant="outline" 
          className={`flex items-center gap-2 px-3 py-1 ${
            daysLeft <= 3 
              ? 'bg-orange-50 text-orange-700 border-orange-200' 
              : 'bg-blue-50 text-blue-700 border-blue-200'
          }`}
        >
          <Clock className="h-4 w-4" />
          <span className="font-medium">
            Trial: {daysLeft} days left
          </span>
        </Badge>
      ) : (
        <Badge 
          variant="outline" 
          className="flex items-center gap-2 px-3 py-1 bg-red-50 text-red-700 border-red-200"
        >
          <Clock className="h-4 w-4" />
          <span className="font-medium">Trial Expired</span>
        </Badge>
      )}
    </div>
  );
};

export default UserCreditsDisplay;
