
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import IntegrationForm from "@/components/forms/IntegrationForm";
import { type Integration } from "@/hooks/useIntegrations";

interface IntegrationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  integration?: Integration;
  onSuccess: () => void;
  onCancel: () => void;
}

const IntegrationDialog = ({ 
  open, 
  onOpenChange, 
  integration, 
  onSuccess, 
  onCancel 
}: IntegrationDialogProps) => {
  const handleClose = () => {
    onCancel();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden p-0">
        <div className="w-full h-full flex flex-col">
          {/* Sticky Header with Close Button */}
          <div className="sticky top-0 z-50 bg-white p-6 border-b flex justify-between items-center">
            <h2 className="text-xl font-semibold">
              {integration ? 'Edit Integration' : 'Add New Integration'}
            </h2>
            <Button variant="ghost" size="icon" onClick={handleClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Scrollable Content Area */}
          <div className="flex-1 overflow-y-auto">
            <IntegrationForm
              integration={integration}
              onSuccess={onSuccess}
              onCancel={onCancel}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default IntegrationDialog;
