import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useScheduleInterview, type Interview } from "@/hooks/useInterviews";
import { useCandidates } from "@/hooks/useCandidates";
import { useJobs } from "@/hooks/useJobs";

const interviewSchema = z.object({
  name: z.string().optional(),
  candidate_id: z.string().min(1, "Candidate is required"),
  job_id: z.string().min(1, "Job is required"),
  scheduled_at: z.string().min(1, "Interview date and time is required"),
  interview_type: z.enum(['phone', 'video', 'in_person']).optional(),
  location: z.string().optional(),
  department_id: z.string().optional(),
  owner: z.string().optional(),
  assessment_id: z.string().optional(),
  comments: z.string().optional(),
  interviewers: z.string().optional(),
});

type InterviewFormData = z.infer<typeof interviewSchema>;

interface InterviewFormProps {
  interview?: Interview;
  onSuccess: () => void;
  onCancel: () => void;
}

const InterviewForm = ({ interview, onSuccess, onCancel }: InterviewFormProps) => {
  const scheduleInterview = useScheduleInterview();
  const { data: candidates = [] } = useCandidates();
  const { data: jobs = [] } = useJobs();

  const form = useForm<InterviewFormData>({
    resolver: zodResolver(interviewSchema),
    defaultValues: {
      name: interview?.name || '',
      candidate_id: interview?.candidate_id || '',
      job_id: interview?.job_id || '',
      scheduled_at: interview?.scheduled_at ? new Date(interview.scheduled_at).toISOString().slice(0, 16) : '',
      interview_type: interview?.interview_type || 'video',
      location: interview?.location || '',
      department_id: interview?.department_id || '',
      owner: interview?.owner || '',
      assessment_id: interview?.assessment_id || '',
      comments: interview?.comments || '',
      interviewers: interview?.interviewers?.join(', ') || '',
    },
  });

  const onSubmit = async (data: InterviewFormData) => {
    try {
      const interviewersArray = data.interviewers
        ? data.interviewers.split(',').map(name => name.trim()).filter(name => name.length > 0)
        : [];

      const interviewData = {
        name: data.name,
        candidate_id: data.candidate_id,
        job_id: data.job_id,
        scheduled_at: data.scheduled_at,
        interview_type: data.interview_type,
        location: data.location,
        department_id: data.department_id,
        owner: data.owner,
        assessment_id: data.assessment_id,
        comments: data.comments,
        interviewers: interviewersArray,
        status: 'scheduled' as const,
      };

      await scheduleInterview.mutateAsync(interviewData);
      onSuccess();
    } catch (error) {
      console.error('Error scheduling interview:', error);
    }
  };

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>
          {interview ? 'Edit Interview' : 'Schedule New Interview'}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Interview Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Technical Interview" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="candidate_id"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Candidate *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select candidate" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {candidates.map((candidate) => (
                          <SelectItem key={candidate.id} value={candidate.id}>
                            {candidate.first_name} {candidate.last_name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="job_id"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Job Position *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select job" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {jobs.map((job) => (
                          <SelectItem key={job.id} value={job.id}>
                            {job.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="scheduled_at"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Interview Date & Time *</FormLabel>
                  <FormControl>
                    <Input type="datetime-local" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="interview_type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Interview Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="phone">Phone</SelectItem>
                      <SelectItem value="video">Video</SelectItem>
                      <SelectItem value="in_person">In Person</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Location</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Conference Room A" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="department_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Department ID</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter Department ID" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="owner"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Owner</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter Owner" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="assessment_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Assessment ID</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter Assessment ID" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="comments"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Comments</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Additional comments" className="min-h-[80px]" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="interviewers"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Interviewers (Comma-separated)</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter interviewer names separated by commas" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex gap-4">
              <Button type="submit" className="flex-1">
                {interview ? 'Update Interview' : 'Schedule Interview'}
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

export default InterviewForm;
