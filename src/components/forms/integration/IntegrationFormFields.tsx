
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { UseFormReturn } from "react-hook-form";
import { IntegrationFormData } from "./useIntegrationForm";

interface IntegrationFormFieldsProps {
  form: UseFormReturn<IntegrationFormData>;
}

const IntegrationFormFields = ({ form }: IntegrationFormFieldsProps) => {
  return (
    <>
      <FormField
        control={form.control}
        name="name"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Integration Name</FormLabel>
            <FormControl>
              <Input placeholder="e.g., Monster.com" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="type"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Integration Type</FormLabel>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <FormControl>
                <SelectTrigger>
                  <SelectValue placeholder="Select integration type" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="job_portal">Job Portal</SelectItem>
                <SelectItem value="ats">ATS System</SelectItem>
                <SelectItem value="crm">CRM System</SelectItem>
                <SelectItem value="email">Email Service</SelectItem>
                <SelectItem value="voip">VoIP System</SelectItem>
                <SelectItem value="virtual_meeting">Virtual Meeting</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="api_endpoint"
        render={({ field }) => (
          <FormItem>
            <FormLabel>API Endpoint (Optional)</FormLabel>
            <FormControl>
              <Input placeholder="https://api.example.com" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="api_key"
        render={({ field }) => (
          <FormItem>
            <FormLabel>API Key</FormLabel>
            <FormControl>
              <Input type="password" placeholder="Enter your API key" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="username"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Username (Optional)</FormLabel>
            <FormControl>
              <Input placeholder="Your account username" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="config"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Additional Configuration (JSON)</FormLabel>
            <FormControl>
              <Textarea
                placeholder='{"region": "US", "department": "Healthcare"}'
                className="min-h-[100px]"
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </>
  );
};

export default IntegrationFormFields;
