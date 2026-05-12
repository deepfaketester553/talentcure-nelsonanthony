
import React from 'react';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useForm } from 'react-hook-form';
import { Job, useUpdateJob } from '@/hooks/useJobs';
import { useToast } from '@/hooks/use-toast';
import { Save, X } from 'lucide-react';

interface JobEditDialogProps {
  job: Job | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type JobFormData = {
  title: string;
  department: string;
  description: string;
  location: string;
  job_type: 'full_time' | 'part_time' | 'contract' | 'travel';
  status: 'active' | 'paused' | 'closed' | 'draft';
  salary_range?: string;
};

const JobEditDialog = ({ job, open, onOpenChange }: JobEditDialogProps) => {
  const { toast } = useToast();
  const updateJob = useUpdateJob();
  const { register, handleSubmit, setValue, watch, reset } = useForm<JobFormData>();

  React.useEffect(() => {
    if (job && open) {
      setValue('title', job.title);
      setValue('department', job.department);
      setValue('description', job.description);
      setValue('location', job.location);
      setValue('job_type', job.job_type);
      setValue('status', job.status);
      setValue('salary_range', job.salary_range || '');
    }
  }, [job, open, setValue]);

  const onSubmit = async (data: JobFormData) => {
    if (!job) return;
    
    try {
      await updateJob.mutateAsync({ id: job.id, ...data });
      onOpenChange(false);
      reset();
    } catch (error) {
      console.error('Failed to update job:', error);
    }
  };

  const handleClose = () => {
    onOpenChange(false);
    reset();
  };

  if (!job) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl h-[90vh] flex flex-col p-0 overflow-hidden">
        <DialogHeader className="px-6 py-4 border-b bg-white flex-shrink-0">
          <DialogTitle className="flex items-center gap-2">
            Edit Job: {job.title}
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <form onSubmit={handleSubmit(onSubmit)} className="px-6 py-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Job Title</Label>
                  <Input
                    id="title"
                    {...register('title', { required: true })}
                    placeholder="Enter job title"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Input
                    id="department"
                    {...register('department', { required: true })}
                    placeholder="Enter department"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    {...register('location', { required: true })}
                    placeholder="Enter location"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="salary_range">Salary Range</Label>
                  <Input
                    id="salary_range"
                    {...register('salary_range')}
                    placeholder="e.g. $50,000 - $70,000"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="job_type">Job Type</Label>
                  <Select value={watch('job_type')} onValueChange={(value: any) => setValue('job_type', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select job type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="full_time">Full-Time</SelectItem>
                      <SelectItem value="part_time">Part-Time</SelectItem>
                      <SelectItem value="contract">Contract</SelectItem>
                      <SelectItem value="travel">Travel</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select value={watch('status')} onValueChange={(value: any) => setValue('status', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="paused">Paused</SelectItem>
                      <SelectItem value="closed">Closed</SelectItem>
                      <SelectItem value="draft">Draft</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Job Description</Label>
                <Textarea
                  id="description"
                  {...register('description', { required: true })}
                  placeholder="Enter job description"
                  rows={4}
                />
              </div>
            </form>
          </ScrollArea>
        </div>

        <DialogFooter className="px-6 py-4 border-t bg-gray-50 flex-shrink-0">
          <div className="flex gap-2 w-full justify-end">
            <Button type="button" variant="outline" onClick={handleClose}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button 
              type="submit" 
              className="bg-gradient-healthcare hover:opacity-90" 
              disabled={updateJob.isPending}
              onClick={handleSubmit(onSubmit)}
            >
              <Save className="h-4 w-4 mr-2" />
              {updateJob.isPending ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default JobEditDialog;
