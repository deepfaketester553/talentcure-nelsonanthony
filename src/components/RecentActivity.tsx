
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, User, Briefcase, Calendar } from 'lucide-react';
import { useApplications } from '@/hooks/useApplications';
import { useInterviews } from '@/hooks/useInterviews';

const RecentActivity = () => {
  const { data: applications = [] } = useApplications();
  const { data: interviews = [] } = useInterviews();

  // Combine and sort recent activities
  const recentActivities = [
    ...applications.slice(0, 3).map(app => ({
      id: app.id,
      type: 'application',
      title: `New application from ${app.candidates?.first_name} ${app.candidates?.last_name}`,
      subtitle: `Applied for ${app.jobs?.title}`,
      timestamp: app.applied_at,
      status: app.status
    })),
    ...interviews.slice(0, 3).map(interview => ({
      id: interview.id,
      type: 'interview',
      title: `Interview scheduled`,
      subtitle: `${interview.candidates?.first_name} ${interview.candidates?.last_name} - ${interview.jobs?.title}`,
      timestamp: interview.scheduled_at,
      status: interview.status
    }))
  ].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).slice(0, 5);

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'application':
        return User;
      case 'interview':
        return Calendar;
      default:
        return Briefcase;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'applied':
      case 'scheduled':
        return 'bg-blue-100 text-blue-800';
      case 'interview':
      case 'in_progress':
        return 'bg-yellow-100 text-yellow-800';
      case 'hired':
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'rejected':
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentActivities.length > 0 ? (
            recentActivities.map((activity) => {
              const Icon = getActivityIcon(activity.type);
              return (
                <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Icon className="h-4 w-4 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">
                      {activity.title}
                    </p>
                    <p className="text-sm text-gray-500">
                      {activity.subtitle}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge className={getStatusColor(activity.status)}>
                        {activity.status}
                      </Badge>
                      <span className="text-xs text-gray-400">
                        {new Date(activity.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-8 text-gray-500">
              No recent activity
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentActivity;
