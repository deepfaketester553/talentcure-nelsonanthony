
import React from 'react';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronUp, Eye } from 'lucide-react';

interface ActionButtonsProps {
  showDetails: boolean;
  onToggleDetails: () => void;
  onViewProfile?: () => void;
}

const ActionButtons: React.FC<ActionButtonsProps> = ({ showDetails, onToggleDetails, onViewProfile }) => {
  return (
    <div className="flex gap-2 pt-2 border-t border-gray-200">
      <Button 
        variant="outline" 
        size="sm" 
        onClick={onToggleDetails}
        className="flex-1"
      >
        {showDetails ? (
          <>
            <ChevronUp className="h-3 w-3 mr-1" />
            Less Details
          </>
        ) : (
          <>
            <ChevronDown className="h-3 w-3 mr-1" />
            More Details
          </>
        )}
      </Button>
      <Button size="sm" className="bg-gradient-healthcare hover:opacity-90" onClick={onViewProfile}>
        <Eye className="h-3 w-3 mr-1" />
        View Profile
      </Button>
    </div>
  );
};

export default ActionButtons;
