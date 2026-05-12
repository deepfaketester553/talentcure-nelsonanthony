
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Download, Send, Eye } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import type { Candidate } from "@/hooks/useCandidates";

const offerSchema = z.object({
  candidateId: z.string().min(1, "Candidate is required"),
  position: z.string().min(1, "Position is required"),
  department: z.string().min(1, "Department is required"),
  salary: z.number().min(1, "Salary is required"),
  startDate: z.date(),
  benefits: z.string().optional(),
  workSchedule: z.string().optional(),
  reportingManager: z.string().min(1, "Reporting manager is required"),
  offerExpiryDate: z.date(),
});

type OfferFormData = z.infer<typeof offerSchema>;

interface OfferLetterFormProps {
  candidate?: Candidate;
  onSuccess?: () => void;
  onCancel?: () => void;
}

const OfferLetterForm = ({ candidate, onSuccess, onCancel }: OfferLetterFormProps) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedOffer, setGeneratedOffer] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<OfferFormData>({
    resolver: zodResolver(offerSchema),
    defaultValues: {
      candidateId: candidate?.id || "",
      position: candidate?.current_job_title || "",
      salary: candidate?.expected_salary || 0,
      startDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 2 weeks from now
      offerExpiryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week from now
    },
  });

  const generateOfferLetter = (data: OfferFormData) => {
    const candidateName = candidate ? `${candidate.first_name} ${candidate.last_name}` : "Candidate";
    
    return `
OFFER OF EMPLOYMENT

Dear ${candidateName},

We are pleased to extend an offer of employment for the position of ${data.position} in our ${data.department} department at HealthCare Recruitment Solutions.

POSITION DETAILS:
• Position: ${data.position}
• Department: ${data.department}
• Reporting Manager: ${data.reportingManager}
• Start Date: ${format(data.startDate, 'MMMM dd, yyyy')}

COMPENSATION & BENEFITS:
• Annual Salary: $${data.salary.toLocaleString()}
• Benefits Package: ${data.benefits || 'Standard healthcare benefits package including medical, dental, and vision insurance'}
• Work Schedule: ${data.workSchedule || 'Full-time, Monday to Friday'}

TERMS & CONDITIONS:
• This offer is contingent upon successful completion of background checks and reference verification
• Employment is at-will and may be terminated by either party with appropriate notice
• You will be required to provide documentation establishing your eligibility to work in the United States

Please confirm your acceptance of this offer by ${format(data.offerExpiryDate, 'MMMM dd, yyyy')}. We look forward to welcoming you to our team.

Sincerely,

[Your Name]
Human Resources Director
HealthCare Recruitment Solutions

---
This offer expires on ${format(data.offerExpiryDate, 'MMMM dd, yyyy')}
    `.trim();
  };

  const onSubmit = async (data: OfferFormData) => {
    setIsGenerating(true);
    try {
      const offerContent = generateOfferLetter(data);
      setGeneratedOffer(offerContent);
      
      toast({
        title: "Success",
        description: "Offer letter generated successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate offer letter",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadOffer = () => {
    if (!generatedOffer) return;
    
    const blob = new Blob([generatedOffer], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `offer-letter-${candidate?.first_name}-${candidate?.last_name}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const sendOffer = () => {
    toast({
      title: "Offer Sent",
      description: `Offer letter sent to ${candidate?.email}`,
    });
    onSuccess?.();
  };

  if (generatedOffer) {
    return (
      <div className="space-y-6">
        <div className="border rounded-lg p-6 bg-gray-50">
          <pre className="whitespace-pre-wrap text-sm font-mono">{generatedOffer}</pre>
        </div>
        
        <div className="flex gap-3">
          <Button onClick={downloadOffer} variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Download
          </Button>
          <Button onClick={sendOffer} className="bg-gradient-healthcare">
            <Send className="h-4 w-4 mr-2" />
            Send to Candidate
          </Button>
          <Button onClick={() => setGeneratedOffer(null)} variant="outline">
            <Eye className="h-4 w-4 mr-2" />
            Edit Offer
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="position">Position</Label>
          <Input
            id="position"
            {...form.register("position")}
            placeholder="e.g., Registered Nurse"
          />
          {form.formState.errors.position && (
            <p className="text-sm text-red-600">{form.formState.errors.position.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="department">Department</Label>
          <Select
            value={form.watch("department")}
            onValueChange={(value) => form.setValue("department", value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select department" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Emergency Department">Emergency Department</SelectItem>
              <SelectItem value="ICU">Intensive Care Unit</SelectItem>
              <SelectItem value="Pediatrics">Pediatrics</SelectItem>
              <SelectItem value="Surgery">Surgery</SelectItem>
              <SelectItem value="Cardiology">Cardiology</SelectItem>
              <SelectItem value="Oncology">Oncology</SelectItem>
            </SelectContent>
          </Select>
          {form.formState.errors.department && (
            <p className="text-sm text-red-600">{form.formState.errors.department.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="salary">Annual Salary ($)</Label>
          <Input
            id="salary"
            type="number"
            {...form.register("salary", { valueAsNumber: true })}
            placeholder="e.g., 75000"
          />
          {form.formState.errors.salary && (
            <p className="text-sm text-red-600">{form.formState.errors.salary.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="reportingManager">Reporting Manager</Label>
          <Input
            id="reportingManager"
            {...form.register("reportingManager")}
            placeholder="e.g., Dr. Sarah Johnson"
          />
          {form.formState.errors.reportingManager && (
            <p className="text-sm text-red-600">{form.formState.errors.reportingManager.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label>Start Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !form.watch("startDate") && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {form.watch("startDate") ? format(form.watch("startDate"), "PPP") : "Pick a date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={form.watch("startDate")}
                onSelect={(date) => date && form.setValue("startDate", date)}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="space-y-2">
          <Label>Offer Expiry Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !form.watch("offerExpiryDate") && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {form.watch("offerExpiryDate") ? format(form.watch("offerExpiryDate"), "PPP") : "Pick a date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={form.watch("offerExpiryDate")}
                onSelect={(date) => date && form.setValue("offerExpiryDate", date)}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="benefits">Benefits Package</Label>
        <Textarea
          id="benefits"
          {...form.register("benefits")}
          placeholder="Describe the benefits package..."
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="workSchedule">Work Schedule</Label>
        <Input
          id="workSchedule"
          {...form.register("workSchedule")}
          placeholder="e.g., Full-time, 40 hours/week, rotating shifts"
        />
      </div>

      <div className="flex gap-3">
        <Button
          type="submit"
          disabled={isGenerating}
          className="bg-gradient-healthcare hover:opacity-90"
        >
          {isGenerating ? "Generating..." : "Generate Offer Letter"}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
};

export default OfferLetterForm;
