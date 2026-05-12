
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, Clock, Video, Phone, Users2, MoreHorizontal } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

interface Interview {
  id: string;
  candidateName: string;
  jobTitle: string;
  date: string;
  time: string;
  status: string;
  type: string;
  recruiter: string;
  isUnlocked: boolean;
}

interface InterviewListViewProps {
  interviews: Interview[];
  onScheduleNew: () => void;
  onReschedule: (interview: Interview) => void;
  onMarkComplete: (interview: Interview) => void;
  onCancel: (interview: Interview) => void;
}

const InterviewListView = ({ 
  interviews, 
  onScheduleNew, 
  onReschedule, 
  onMarkComplete, 
  onCancel 
}: InterviewListViewProps) => {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'scheduled':
        return 'bg-blue-100 text-blue-800';
      case 'cancelled':
        return 'bg-gray-100 text-gray-800';
      case 'rescheduled':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'video':
        return <Video className="h-4 w-4" />;
      case 'phone':
        return <Phone className="h-4 w-4" />;
      case 'in_person':
        return <Users2 className="h-4 w-4" />;
      default:
        return <Calendar className="h-4 w-4" />;
    }
  };

  const mockInterviews: Interview[] = [
    {
      id: '1',
      candidateName: 'Sarah Johnson',
      jobTitle: 'ICU Registered Nurse',
      date: 'Jan 20, 2025',
      time: '2:00 PM',
      status: 'Scheduled',
      type: 'video',
      recruiter: 'Dr. Michael Chen',
      isUnlocked: true
    },
    {
      id: '2',
      candidateName: 'Michael Chen',
      jobTitle: 'Emergency Medicine Physician',
      date: 'Jan 18, 2025',
      time: '10:00 AM',
      status: 'Completed',
      type: 'in_person',
      recruiter: 'Jane Smith',
      isUnlocked: true
    },
    {
      id: '3',
      candidateName: 'Emily Rodriguez',
      jobTitle: 'Pediatric Licensed Practical Nurse',
      date: 'Jan 22, 2025',
      time: '11:30 AM',
      status: 'Scheduled',
      type: 'phone',
      recruiter: 'Jane Smith, RN',
      isUnlocked: true
    },
    {
      id: '4',
      candidateName: 'David Wilson',
      jobTitle: 'Certified Nursing Assistant',
      date: 'Jan 25, 2025',
      time: '3:00 PM',
      status: 'Scheduled',
      type: 'video',
      recruiter: 'Lisa Brown, DON',
      isUnlocked: true
    }
  ];

  const displayInterviews = interviews.length > 0 ? interviews : mockInterviews;

  if (displayInterviews.length === 0) {
    return (
      <div className="text-center py-12">
        <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No interviews scheduled yet</h3>
        <p className="text-gray-600 mb-4">
          Get started by selecting a candidate and job to begin the hiring conversation.
        </p>
        <Button onClick={onScheduleNew} className="bg-gradient-healthcare hover:opacity-90">
          Schedule First Interview
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {displayInterviews.map((interview) => (
        <Card key={interview.id} className="hover-lift healthcare-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {interview.isUnlocked ? interview.candidateName : '████████████'}
                    </h3>
                    <p className="text-sm text-gray-600">{interview.jobTitle}</p>
                  </div>
                  <Badge className={getStatusColor(interview.status)}>
                    {interview.status}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center text-gray-600">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span>{interview.date} at {interview.time}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    {getTypeIcon(interview.type)}
                    <span className="ml-2 capitalize">{interview.type.replace('_', ' ')}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <span>Recruiter: {interview.recruiter}</span>
                  </div>
                </div>
              </div>
              
              <div className="ml-4">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    {interview.status === 'Scheduled' && (
                      <>
                        <DropdownMenuItem onClick={() => onReschedule(interview)}>
                          <Clock className="h-4 w-4 mr-2" />
                          Reschedule
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onMarkComplete(interview)}>
                          Mark as Complete
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => onCancel(interview)}
                          className="text-red-600"
                        >
                          Cancel Interview
                        </DropdownMenuItem>
                      </>
                    )}
                    {interview.status === 'Completed' && (
                      <DropdownMenuItem>
                        View Notes
                      </DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default InterviewListView;
