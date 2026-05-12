
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form } from "@/components/ui/form";
import { type Candidate } from "@/hooks/useCandidates";
import { useCandidateForm } from "./candidate/useCandidateForm";
import CandidatePersonalFields from "./candidate/CandidatePersonalFields";
import CandidateJobFields from "./candidate/CandidateJobFields";
import CandidateStatusFields from "./candidate/CandidateStatusFields";
import { CandidateFormData } from "./candidate/candidateSchema";

interface CandidateFormProps {
  candidate?: Candidate;
  onSuccess: (candidate?: Candidate) => void;
  onCancel: () => void;
}

const CandidateForm = ({ candidate, onSuccess, onCancel }: CandidateFormProps) => {
  const { form, skillInput, setSkillInput, onSubmit } = useCandidateForm(candidate, onSuccess);

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>
          {candidate ? 'Edit Candidate' : 'Add New Candidate'}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <CandidatePersonalFields control={form.control as any} />
            <CandidateJobFields control={form.control as any} />
            <CandidateStatusFields 
              control={form.control as any}
              skillInput={skillInput}
              setSkillInput={setSkillInput}
            />

            <div className="flex gap-4">
              <Button type="submit" className="flex-1">
                {candidate ? 'Update Candidate' : 'Add Candidate'}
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

export default CandidateForm;
