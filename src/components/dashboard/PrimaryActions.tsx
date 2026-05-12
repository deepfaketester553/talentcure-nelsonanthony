
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Users, Briefcase, Calendar, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface PrimaryActionsProps {
  onAddCandidate: () => void;
  onPostJob: () => void;
  onScheduleInterview: () => void;
}

const PrimaryActions = ({ onAddCandidate, onPostJob, onScheduleInterview }: PrimaryActionsProps) => {
  const primaryActions = [
    {
      title: 'Add New Candidate',
      description: 'Register healthcare professionals to your database',
      icon: Users,
      action: onAddCandidate,
      primary: true,
      badge: 'Most Used'
    },
    {
      title: 'Post Job Opening',
      description: 'Create new positions to attract talent',
      icon: Briefcase,
      action: onPostJob,
      primary: false
    },
    {
      title: 'Schedule Interview',
      description: 'Book appointments with candidates',
      icon: Calendar,
      action: onScheduleInterview,
      primary: false
    }
  ];

  return (
    <Card className="shadow-lg border-blue-100/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
          Get Started - Primary Actions
        </CardTitle>
        <p className="text-sm text-gray-600">Choose your next step to streamline your recruitment</p>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3">
          {primaryActions.map((action, index) => (
            <div key={index} className={`p-4 rounded-lg border-2 transition-all duration-200 hover:shadow-md ${
              action.primary 
                ? 'border-blue-200 bg-blue-50/50 hover:bg-blue-50' 
                : 'border-gray-200 hover:border-blue-200 hover:bg-blue-50/30'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${
                    action.primary ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600'
                  }`}>
                    <action.icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-gray-900">{action.title}</h3>
                      {action.badge && (
                        <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-700">
                          {action.badge}
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-gray-600">{action.description}</p>
                  </div>
                </div>
                <Button 
                  onClick={action.action}
                  className={action.primary 
                    ? "bg-blue-600 hover:bg-blue-700" 
                    : "bg-gray-600 hover:bg-gray-700"
                  }
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Start
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default PrimaryActions;
