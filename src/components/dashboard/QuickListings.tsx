
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Users, Briefcase, Calendar, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface QuickListingsProps {
  candidates: any[];
  jobs: any[];
  interviews: any[];
}

const QuickListings = ({ candidates, jobs, interviews }: QuickListingsProps) => {
  const navigate = useNavigate();

  const todaysInterviews = interviews.filter(interview => {
    const today = new Date().toDateString();
    return new Date(interview.scheduled_at || '').toDateString() === today;
  });

  const upcomingInterviews = interviews.filter(interview => {
    const interviewDate = new Date(interview.scheduled_at || '');
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    return interviewDate >= tomorrow && interviewDate <= new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Recent Candidates */}
      <Card className="shadow-lg border-blue-100/50">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-blue-600" />
              <CardTitle className="text-lg">Latest Candidates</CardTitle>
            </div>
            <Badge variant="secondary" className="bg-blue-100 text-blue-700">
              {candidates.length}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {candidates.slice(0, 3).map((candidate, index) => (
              <div key={candidate.id} className="p-3 rounded-lg bg-gray-50 hover:bg-blue-50 transition-colors cursor-pointer" 
                   onClick={() => navigate('/candidates')}>
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium text-gray-900">
                      {candidate.first_name} {candidate.last_name}
                    </p>
                    <p className="text-sm text-gray-500">{candidate.specialization || 'Healthcare Professional'}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-gray-400" />
                </div>
              </div>
            ))}
            {candidates.length === 0 && (
              <div className="text-center py-6 text-gray-500">
                <Users className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                <p className="text-sm">No candidates yet</p>
              </div>
            )}
          </div>
          <Button variant="ghost" className="w-full mt-4 text-blue-600 hover:bg-blue-50" 
                  onClick={() => navigate('/candidates')}>
            View All Candidates
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </CardContent>
      </Card>

      {/* Active Jobs */}
      <Card className="shadow-lg border-green-100/50">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-green-600" />
              <CardTitle className="text-lg">Active Openings</CardTitle>
            </div>
            <Badge variant="secondary" className="bg-green-100 text-green-700">
              {jobs.filter(job => job.status === 'active').length}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {jobs.filter(job => job.status === 'active').slice(0, 3).map((job, index) => (
              <div key={job.id} className="p-3 rounded-lg bg-gray-50 hover:bg-green-50 transition-colors cursor-pointer"
                   onClick={() => navigate(`/pipeline?jobId=${job.id}`)}>
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium text-gray-900">{job.title}</p>
                    <p className="text-sm text-gray-500">{job.department}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-gray-400" />
                </div>
              </div>
            ))}
            {jobs.filter(job => job.status === 'active').length === 0 && (
              <div className="text-center py-6 text-gray-500">
                <Briefcase className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                <p className="text-sm">No active jobs</p>
              </div>
            )}
          </div>
          <Button variant="ghost" className="w-full mt-4 text-green-600 hover:bg-green-50" 
                  onClick={() => navigate('/jobs')}>
            View All Jobs
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </CardContent>
      </Card>

      {/* Today's Interviews */}
      <Card className="shadow-lg border-purple-100/50">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-purple-600" />
              <CardTitle className="text-lg">Today's Schedule</CardTitle>
            </div>
            <Badge variant="secondary" className="bg-purple-100 text-purple-700">
              {todaysInterviews.length}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {todaysInterviews.slice(0, 3).map((interview, index) => (
              <div key={interview.id} className="p-3 rounded-lg bg-gray-50 hover:bg-purple-50 transition-colors cursor-pointer"
                   onClick={() => navigate('/interviews')}>
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium text-gray-900">
                      {interview.candidates?.first_name} {interview.candidates?.last_name}
                    </p>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3 text-gray-400" />
                      <p className="text-sm text-gray-500">
                        {new Date(interview.scheduled_at).toLocaleTimeString([], { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-gray-400" />
                </div>
              </div>
            ))}
            {todaysInterviews.length === 0 && upcomingInterviews.length > 0 && (
              <div>
                <p className="text-sm text-gray-500 mb-2">Upcoming this week:</p>
                {upcomingInterviews.slice(0, 2).map((interview, index) => (
                  <div key={interview.id} className="p-3 rounded-lg bg-gray-50 hover:bg-purple-50 transition-colors cursor-pointer mb-2"
                       onClick={() => navigate('/interviews')}>
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-medium text-gray-900">
                          {interview.candidates?.first_name} {interview.candidates?.last_name}
                        </p>
                        <p className="text-sm text-gray-500">
                          {new Date(interview.scheduled_at).toLocaleDateString()}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-gray-400" />
                    </div>
                  </div>
                ))}
              </div>
            )}
            {todaysInterviews.length === 0 && upcomingInterviews.length === 0 && (
              <div className="text-center py-6 text-gray-500">
                <Calendar className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                <p className="text-sm">No interviews scheduled</p>
              </div>
            )}
          </div>
          <Button variant="ghost" className="w-full mt-4 text-purple-600 hover:bg-purple-50" 
                  onClick={() => navigate('/interviews')}>
            View All Interviews
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default QuickListings;
