
import { useState } from "react";
import { Search, Filter, Plus, Calendar, Clock, Video, Phone, Users2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import DashboardLayout from "@/components/DashboardLayout";
import InterviewCalendar from "@/components/interviews/InterviewCalendar";
import InterviewForm from "@/components/forms/InterviewForm";
import InterviewListView from "@/components/interviews/InterviewListView";
import InterviewScheduleModal from "@/components/interviews/InterviewScheduleModal";
import VideoInterviewRoom from "@/components/interviews/VideoInterviewRoom";
import { useInterviews } from "@/hooks/useInterviews";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

// Define local Interview interface for this component to avoid conflicts
interface LocalInterview {
  id: string;
  candidateName: string;
  jobTitle: string;
  date: string;
  time: string;
  status: 'scheduled' | 'completed' | 'cancelled' | 'rescheduled';
  mode: 'in-person' | 'video' | 'phone';
  recruiter: string;
  type: string;
  isUnlocked: boolean;
}

const Interviews = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [showVideoInterview, setShowVideoInterview] = useState(false);
  const [selectedInterviewForVideo, setSelectedInterviewForVideo] = useState<any>(null);
  const { user } = useAuth();
  const { data: interviewsData = [], isLoading, error } = useInterviews();
  const { toast } = useToast();

  // Transform backend interview data to frontend format
  const interviews: LocalInterview[] = interviewsData.map(interview => ({
    id: interview.id,
    candidateName: `Candidate ${interview.id.slice(0, 8)}`, // Mock candidate name
    jobTitle: interview.name || 'Healthcare Position',
    date: new Date(interview.scheduled_at).toLocaleDateString(),
    time: new Date(interview.scheduled_at).toLocaleTimeString(),
    status: interview.status as LocalInterview['status'] || 'scheduled',
    mode: interview.interview_type as LocalInterview['mode'] || 'video',
    recruiter: interview.interviewer_id || 'Admin User',
    type: 'healthcare',
    isUnlocked: true
  }));

  const handleScheduleNew = () => {
    setIsFormOpen(true);
  };

  const handleReschedule = (interview: LocalInterview) => {
    toast({
      title: "Reschedule Interview",
      description: "Reschedule functionality would open here.",
    });
  };

  const handleMarkComplete = (interview: LocalInterview) => {
    toast({
      title: "Interview Completed",
      description: `Interview with ${interview.candidateName} marked as completed.`,
    });
  };

  const handleCancel = (interview: LocalInterview) => {
    toast({
      title: "Interview Cancelled",
      description: `Interview with ${interview.candidateName} has been cancelled.`,
      variant: "destructive",
    });
  };

  const handleJoinVideoCall = (candidateName: string, position: string) => {
    setSelectedInterviewForVideo({ candidateName, position });
    setShowVideoInterview(true);
  };

  if (!user) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <Card className="p-8 text-center">
            <h2 className="text-xl font-semibold mb-2">Authentication Required</h2>
            <p className="text-gray-600">Please sign in to view interviews.</p>
          </Card>
        </div>
      </DashboardLayout>
    );
  }

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p>Loading interviews...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Interviews</h1>
            <p className="text-gray-600">Schedule and manage candidate interviews</p>
          </div>
          <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-healthcare hover:opacity-90">
                <Plus className="h-4 w-4 mr-2" />
                Schedule Interview
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Schedule New Interview</DialogTitle>
              </DialogHeader>
              <InterviewScheduleModal
                onSuccess={() => setIsFormOpen(false)}
                onCancel={() => setIsFormOpen(false)}
              />
            </DialogContent>
          </Dialog>
        </div>

        {/* Tabs for Calendar and List View */}
        <Tabs defaultValue="list" className="w-full">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <TabsList className="grid w-full grid-cols-2 max-w-md">
              <TabsTrigger value="list">List View</TabsTrigger>
              <TabsTrigger value="calendar" className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Calendar View
              </TabsTrigger>
            </TabsList>

            {/* Filters */}
            <div className="flex gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search interviews..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                  <SelectItem value="rescheduled">Rescheduled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <TabsContent value="list" className="space-y-6">
            <InterviewListView
              interviews={interviews}
              onScheduleNew={handleScheduleNew}
              onReschedule={handleReschedule}
              onMarkComplete={handleMarkComplete}
              onCancel={handleCancel}
            />
          </TabsContent>

          <TabsContent value="calendar" className="space-y-6">
            <InterviewCalendar />
          </TabsContent>
        </Tabs>

        {/* Video Interview Dialog */}
        <Dialog open={showVideoInterview} onOpenChange={setShowVideoInterview}>
          <DialogContent className="max-w-7xl max-h-[95vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Video Interview Session</DialogTitle>
            </DialogHeader>
            {selectedInterviewForVideo && (
              <VideoInterviewRoom
                interviewId={`interview-${Date.now()}`}
                candidateName={selectedInterviewForVideo.candidateName}
                position={selectedInterviewForVideo.position}
                onEndInterview={() => setShowVideoInterview(false)}
              />
            )}
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default Interviews;
