
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Control } from "react-hook-form";
import { CandidateFormData } from "./candidateSchema";

interface CandidateJobFieldsProps {
  control: Control<CandidateFormData>;
}

const CandidateJobFields = ({ control }: CandidateJobFieldsProps) => {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={control}
          name="current_job_title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Current Job Title</FormLabel>
              <FormControl>
                <Input 
                  placeholder="e.g., Registered Nurse, Physician Assistant"
                  {...field} 
                  value={field.value || ""}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="current_employer"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Current Employer</FormLabel>
              <FormControl>
                <Input 
                  placeholder="e.g., Mayo Clinic, Johns Hopkins"
                  {...field} 
                  value={field.value || ""}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={control}
          name="experience_years"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Years of Experience</FormLabel>
              <FormControl>
                <Input 
                  type="number" 
                  placeholder="0"
                  min="0"
                  {...field} 
                  value={field.value || 0}
                  onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : 0)}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="expected_salary"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Expected Salary ($)</FormLabel>
              <FormControl>
                <Input 
                  type="number" 
                  placeholder="0"
                  min="0"
                  {...field} 
                  value={field.value || 0}
                  onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : 0)}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={control}
          name="current_salary"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Current Salary ($)</FormLabel>
              <FormControl>
                <Input 
                  type="number" 
                  placeholder="0"
                  min="0"
                  {...field} 
                  value={field.value || 0}
                  onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : 0)}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="highest_qualification"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Highest Qualification</FormLabel>
              <FormControl>
                <Input 
                  placeholder="e.g., BSN, MD, MSN, DO"
                  {...field} 
                  value={field.value || ""}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <FormField
        control={control}
        name="specialization"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Specialization</FormLabel>
            <FormControl>
              <Input 
                placeholder="e.g., Emergency Medicine, Pediatric Nursing, Internal Medicine"
                {...field} 
                value={field.value || ""}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </>
  );
};

export default CandidateJobFields;
