
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, Clock, AlertTriangle } from 'lucide-react';
import { useUserProfile } from '@/hooks/useProfile';
import { useInterviews } from '@/hooks/useInterviews';

const DashboardWelcome = () => {
  const { data: profile } = useUserProfile();
  const { data: interviews = [] } = useInterviews();

  const todaysInterviews = interviews.filter(interview => {
    const today = new Date().toDateString();
    return new Date(interview.scheduled_at || '').toDateString() === today;
  });

  const pendingActions = interviews.filter(interview => 
    interview.status === 'scheduled' && new Date(interview.scheduled_at || '') <= new Date()
  ).length;

  const firstName = profile?.first_name || 'there';
  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? 'Good morning' : currentHour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <Card className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-0 shadow-lg">
      <CardContent className="p-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold mb-2">
              {greeting}, {firstName}! 👋
            </h1>
            <p className="text-blue-100 mb-4">Here's what needs your attention today</p>
            
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-blue-200" />
                <span className="text-sm">
                  {todaysInterviews.length} interview{todaysInterviews.length !== 1 ? 's' : ''} scheduled
                </span>
              </div>
              
              {pendingActions > 0 && (
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-yellow-300" />
                  <span className="text-sm">
                    {pendingActions} pending action{pendingActions !== 1 ? 's' : ''}
                  </span>
                </div>
              )}
              
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-blue-200" />
                <span className="text-sm">
                  {new Date().toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default DashboardWelcome;
