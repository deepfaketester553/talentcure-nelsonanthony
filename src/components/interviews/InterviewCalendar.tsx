
import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar as CalendarIcon, Clock, Video, Phone, Users2, Plus } from "lucide-react";
import { format, isSameDay } from "date-fns";
import { cn } from "@/lib/utils";
import InterviewForm from "@/components/forms/InterviewForm";

// Sample interview data - replace with actual data from your backend
const sampleInterviews = [
  {
    id: "1",
    name: "Technical Interview",
    candidate_id: "1",
    job_id: "1",
    scheduled_at: "2025-01-20T14:00:00",
    interview_type: "video" as const,
    status: "scheduled" as const,
    candidateName: "Sarah Johnson",
    jobTitle: "ICU Registered Nurse",
    interviewers: ["Dr. Michael Chen"]
  },
  {
    id: "2",
    name: "Initial Screening",
    candidate_id: "2",
    job_id: "2",
    scheduled_at: "2025-01-22T11:30:00",
    interview_type: "phone" as const,
    status: "scheduled" as const,
    candidateName: "Emily Rodriguez",
    jobTitle: "Pediatric LPN",
    interviewers: ["Jane Smith, RN"]
  },
  {
    id: "3",
    name: "Final Interview",
    candidate_id: "3",
    job_id: "3",
    scheduled_at: "2025-01-25T15:00:00",
    interview_type: "in_person" as const,
    status: "scheduled" as const,
    candidateName: "David Wilson",
    jobTitle: "Certified Nursing Assistant",
    interviewers: ["Lisa Brown, DON"]
  }
];

const InterviewCalendar = () => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [rescheduleInterview, setRescheduleInterview] = useState<any>(null);
  const [rescheduleDate, setRescheduleDate] = useState<Date>();
  const [rescheduleTime, setRescheduleTime] = useState("");

  const getInterviewsForDate = (date: Date) => {
    return sampleInterviews.filter(interview => 
      isSameDay(new Date(interview.scheduled_at), date)
    );
  };

  const getInterviewTypeIcon = (type: string) => {
    switch (type) {
      case "video":
        return <Video className="h-4 w-4" />;
      case "phone":
        return <Phone className="h-4 w-4" />;
      case "in_person":
        return <Users2 className="h-4 w-4" />;
      default:
        return <CalendarIcon className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled":
        return "bg-blue-100 text-blue-800";
      case "completed":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const handleReschedule = (interview: any) => {
    setRescheduleInterview(interview);
    setRescheduleDate(new Date(interview.scheduled_at));
    setRescheduleTime(format(new Date(interview.scheduled_at), "HH:mm"));
  };

  const confirmReschedule = () => {
    if (rescheduleDate && rescheduleTime) {
      const [hours, minutes] = rescheduleTime.split(':');
      const newDateTime = new Date(rescheduleDate);
      newDateTime.setHours(parseInt(hours), parseInt(minutes));
      
      console.log(`Rescheduling interview ${rescheduleInterview.id} to ${newDateTime}`);
      // Here you would typically update the interview in your backend
      
      setRescheduleInterview(null);
      setRescheduleDate(undefined);
      setRescheduleTime("");
    }
  };

  const datesWithInterviews = sampleInterviews.map(interview => 
    new Date(interview.scheduled_at)
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Calendar */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CalendarIcon className="h-5 w-5" />
            Interview Calendar
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={setSelectedDate}
            className="rounded-md border pointer-events-auto"
            modifiers={{
              hasInterview: datesWithInterviews
            }}
            modifiersClassNames={{
              hasInterview: "bg-blue-100 text-blue-900 font-semibold"
            }}
          />
        </CardContent>
      </Card>

      {/* Selected Date Details */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>
            {selectedDate ? format(selectedDate, "EEEE, MMMM d, yyyy") : "Select a date"}
          </CardTitle>
          <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="bg-gradient-healthcare">
                <Plus className="h-4 w-4 mr-2" />
                Schedule
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Schedule New Interview</DialogTitle>
              </DialogHeader>
              <InterviewForm
                onSuccess={() => setIsFormOpen(false)}
                onCancel={() => setIsFormOpen(false)}
              />
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          {selectedDate ? (
            <div className="space-y-4">
              {getInterviewsForDate(selectedDate).length > 0 ? (
                getInterviewsForDate(selectedDate).map((interview) => (
                  <div key={interview.id} className="p-4 border rounded-lg space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-medium">{interview.candidateName}</h3>
                        <p className="text-sm text-gray-600">{interview.jobTitle}</p>
                      </div>
                      <Badge className={getStatusColor(interview.status)}>
                        {interview.status}
                      </Badge>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Clock className="h-4 w-4" />
                        {format(new Date(interview.scheduled_at), "h:mm a")}
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        {getInterviewTypeIcon(interview.interview_type)}
                        {interview.interview_type.charAt(0).toUpperCase() + interview.interview_type.slice(1).replace('_', ' ')}
                      </div>
                      <div className="text-gray-600">
                        <strong>Interviewer:</strong> {interview.interviewers?.join(', ')}
                      </div>
                    </div>
                    
                    <div className="flex gap-2 pt-2">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => handleReschedule(interview)}
                      >
                        Reschedule
                      </Button>
                      <Button size="sm" className="bg-gradient-healthcare flex-1">
                        {interview.interview_type === 'video' ? 'Join Call' : 
                         interview.interview_type === 'phone' ? 'Call Now' : 'View Details'}
                      </Button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <CalendarIcon className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>No interviews scheduled for this date</p>
                  <Button 
                    className="mt-4 bg-gradient-healthcare"
                    onClick={() => setIsFormOpen(true)}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Schedule Interview
                  </Button>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <CalendarIcon className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <p>Select a date to view scheduled interviews</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Reschedule Dialog */}
      <Dialog open={!!rescheduleInterview} onOpenChange={() => setRescheduleInterview(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Reschedule Interview</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <h4 className="font-medium">{rescheduleInterview?.candidateName}</h4>
              <p className="text-sm text-gray-600">{rescheduleInterview?.jobTitle}</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="date">New Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !rescheduleDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {rescheduleDate ? format(rescheduleDate, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={rescheduleDate}
                      onSelect={setRescheduleDate}
                      initialFocus
                      className="pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div>
                <Label htmlFor="time">Time</Label>
                <Input
                  id="time"
                  type="time"
                  value={rescheduleTime}
                  onChange={(e) => setRescheduleTime(e.target.value)}
                />
              </div>
            </div>

            <div className="flex gap-2 pt-4">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => setRescheduleInterview(null)}
              >
                Cancel
              </Button>
              <Button 
                className="flex-1 bg-gradient-healthcare"
                onClick={confirmReschedule}
                disabled={!rescheduleDate || !rescheduleTime}
              >
                Confirm Reschedule
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default InterviewCalendar;
