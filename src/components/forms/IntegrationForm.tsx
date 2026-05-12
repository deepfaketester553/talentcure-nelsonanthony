
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form } from "@/components/ui/form";
import { type Integration } from "@/hooks/useIntegrations";
import { JobPortalSelector } from "./integration/JobPortalSelector";
import IntegrationFormFields from "./integration/IntegrationFormFields";
import { useIntegrationForm } from "./integration/useIntegrationForm";

interface IntegrationFormProps {
  integration?: Integration;
  onSuccess: () => void;
  onCancel: () => void;
}

const IntegrationForm = ({ integration, onSuccess, onCancel }: IntegrationFormProps) => {
  const { form, selectedPortal, handlePortalSelect, onSubmit, isEditing, isLoading } = useIntegrationForm({
    integration,
    onSuccess,
  });

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>
          {isEditing ? 'Edit Integration' : 'Add New Integration'}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {!isEditing && (
              <JobPortalSelector
                selectedPortal={selectedPortal}
                onPortalSelect={handlePortalSelect}
              />
            )}

            <IntegrationFormFields form={form} />

            <div className="flex gap-4">
              <Button type="submit" className="flex-1" disabled={isLoading}>
                {isLoading ? 'Processing...' : (isEditing ? 'Update Integration' : 'Add Integration')}
              </Button>
              <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
                Cancel
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

export default IntegrationForm;
