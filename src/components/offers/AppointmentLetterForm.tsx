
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
import { CalendarIcon, Download, Send } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import type { Candidate } from "@/hooks/useCandidates";

const appointmentSchema = z.object({
  candidateId: z.string().min(1, "Candidate is required"),
  position: z.string().min(1, "Position is required"),
  department: z.string().min(1, "Department is required"),
  appointmentDate: z.date(),
  reportingTime: z.string().min(1, "Reporting time is required"),
  reportingLocation: z.string().min(1, "Reporting location is required"),
  contactPerson: z.string().min(1, "Contact person is required"),
  contactPhone: z.string().min(1, "Contact phone is required"),
  documentsRequired: z.string().optional(),
  additionalInstructions: z.string().optional(),
});

type AppointmentFormData = z.infer<typeof appointmentSchema>;

interface AppointmentLetterFormProps {
  candidate?: Candidate;
  onSuccess?: () => void;
  onCancel?: () => void;
}

const AppointmentLetterForm = ({ candidate, onSuccess, onCancel }: AppointmentLetterFormProps) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedLetter, setGeneratedLetter] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<AppointmentFormData>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      candidateId: candidate?.id || "",
      position: candidate?.current_job_title || "",
      appointmentDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week from now
      reportingTime: "09:00 AM",
      reportingLocation: "Human Resources Department, Main Hospital Building",
      contactPerson: "HR Manager",
      contactPhone: "(555) 123-4567",
    },
  });

  const generateAppointmentLetter = (data: AppointmentFormData) => {
    const candidateName = candidate ? `${candidate.first_name} ${candidate.last_name}` : "Candidate";
    
    return `
APPOINTMENT LETTER

Dear ${candidateName},

Congratulations! We are pleased to inform you that you have been selected for the position of ${data.position} in our ${data.department} department.

APPOINTMENT DETAILS:
• Position: ${data.position}
• Department: ${data.department}
• Appointment Date: ${format(data.appointmentDate, 'EEEE, MMMM dd, yyyy')}
• Reporting Time: ${data.reportingTime}
• Reporting Location: ${data.reportingLocation}

CONTACT INFORMATION:
• Contact Person: ${data.contactPerson}
• Phone: ${data.contactPhone}

REQUIRED DOCUMENTS:
Please bring the following documents on your appointment date:
${data.documentsRequired || `• Valid government-issued photo ID
• Social Security card
• Educational certificates and transcripts
• Professional licenses and certifications
• Previous employment verification
• Completed I-9 form
• Direct deposit authorization form`}

ADDITIONAL INSTRUCTIONS:
${data.additionalInstructions || `• Please arrive 15 minutes early for your appointment
• Dress code: Professional business attire
• Parking is available in the visitor parking area
• Please inform security that you have an appointment with HR`}

We look forward to welcoming you to our healthcare team. If you have any questions, please don't hesitate to contact us.

Sincerely,

Human Resources Department
HealthCare Recruitment Solutions
${data.contactPhone}

---
Please confirm your attendance by replying to this letter or calling the contact number above.
    `.trim();
  };

  const onSubmit = async (data: AppointmentFormData) => {
    setIsGenerating(true);
    try {
      const letterContent = generateAppointmentLetter(data);
      setGeneratedLetter(letterContent);
      
      toast({
        title: "Success",
        description: "Appointment letter generated successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate appointment letter",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadLetter = () => {
    if (!generatedLetter) return;
    
    const blob = new Blob([generatedLetter], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `appointment-letter-${candidate?.first_name}-${candidate?.last_name}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const sendLetter = () => {
    toast({
      title: "Letter Sent",
      description: `Appointment letter sent to ${candidate?.email}`,
    });
    onSuccess?.();
  };

  if (generatedLetter) {
    return (
      <div className="space-y-6">
        <div className="border rounded-lg p-6 bg-gray-50">
          <pre className="whitespace-pre-wrap text-sm font-mono">{generatedLetter}</pre>
        </div>
        
        <div className="flex gap-3">
          <Button onClick={downloadLetter} variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Download
          </Button>
          <Button onClick={sendLetter} className="bg-gradient-healthcare">
            <Send className="h-4 w-4 mr-2" />
            Send to Candidate
          </Button>
          <Button onClick={() => setGeneratedLetter(null)} variant="outline">
            Edit Letter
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
          <Label>Appointment Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !form.watch("appointmentDate") && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {form.watch("appointmentDate") ? format(form.watch("appointmentDate"), "PPP") : "Pick a date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={form.watch("appointmentDate")}
                onSelect={(date) => date && form.setValue("appointmentDate", date)}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="space-y-2">
          <Label htmlFor="reportingTime">Reporting Time</Label>
          <Input
            id="reportingTime"
            {...form.register("reportingTime")}
            placeholder="e.g., 09:00 AM"
          />
          {form.formState.errors.reportingTime && (
            <p className="text-sm text-red-600">{form.formState.errors.reportingTime.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="contactPerson">Contact Person</Label>
          <Input
            id="contactPerson"
            {...form.register("contactPerson")}
            placeholder="e.g., HR Manager"
          />
          {form.formState.errors.contactPerson && (
            <p className="text-sm text-red-600">{form.formState.errors.contactPerson.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="contactPhone">Contact Phone</Label>
          <Input
            id="contactPhone"
            {...form.register("contactPhone")}
            placeholder="e.g., (555) 123-4567"
          />
          {form.formState.errors.contactPhone && (
            <p className="text-sm text-red-600">{form.formState.errors.contactPhone.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="reportingLocation">Reporting Location</Label>
        <Input
          id="reportingLocation"
          {...form.register("reportingLocation")}
          placeholder="e.g., Human Resources Department, Main Hospital Building"
        />
        {form.formState.errors.reportingLocation && (
          <p className="text-sm text-red-600">{form.formState.errors.reportingLocation.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="documentsRequired">Required Documents</Label>
        <Textarea
          id="documentsRequired"
          {...form.register("documentsRequired")}
          placeholder="List the documents the candidate should bring..."
          rows={4}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="additionalInstructions">Additional Instructions</Label>
        <Textarea
          id="additionalInstructions"
          {...form.register("additionalInstructions")}
          placeholder="Any additional instructions for the candidate..."
          rows={3}
        />
      </div>

      <div className="flex gap-3">
        <Button
          type="submit"
          disabled={isGenerating}
          className="bg-gradient-healthcare hover:opacity-90"
        >
          {isGenerating ? "Generating..." : "Generate Appointment Letter"}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
};

export default AppointmentLetterForm;
