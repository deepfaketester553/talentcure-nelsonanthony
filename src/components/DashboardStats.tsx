
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Briefcase, Calendar, TrendingUp, Target, Zap } from 'lucide-react';
import { useCandidates } from '@/hooks/useCandidates';
import { useJobs } from '@/hooks/useJobs';
import { useInterviews } from '@/hooks/useInterviews';

const DashboardStats = () => {
  const { data: candidates = [] } = useCandidates();
  const { data: jobs = [] } = useJobs();
  const { data: interviews = [] } = useInterviews();

  const stats = [
    {
      title: 'Total Candidates',
      value: candidates.length,
      icon: Users,
      gradient: 'from-healthcare-accent to-healthcare-support',
      description: 'Verified healthcare professionals',
      trend: '+12%'
    },
    {
      title: 'Active Jobs',
      value: jobs.filter(job => job.status === 'active').length,
      icon: Briefcase,
      gradient: 'from-healthcare-secondary to-healthcare-accent',
      description: 'Open positions ready to fill',
      trend: '+8%'
    },
    {
      title: 'Scheduled Interviews',
      value: interviews.filter(interview => interview.status === 'scheduled').length,
      icon: Calendar,
      gradient: 'from-healthcare-primary to-healthcare-secondary',
      description: 'Upcoming candidate meetings',
      trend: '+25%'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {stats.map((stat, index) => (
        <div 
          key={index}
          className="group animate-fade-in"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <Card className="dashboard-stat border-0 transform hover:-translate-y-2 hover:scale-105 transition-all duration-300 cursor-pointer">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <div className="space-y-1">
                <CardTitle className="text-sm font-medium text-white/90">
                  {stat.title}
                </CardTitle>
                <p className="text-xs text-white/70">
                  {stat.description}
                </p>
              </div>
              
              <div className={`p-3 bg-gradient-to-br ${stat.gradient} rounded-2xl shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
            </CardHeader>
            
            <CardContent className="space-y-2">
              <div className="flex items-end justify-between">
                <div className="text-3xl font-bold text-white">
                  {stat.value}
                </div>
                
                <div className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded-full">
                  <TrendingUp className="h-3 w-3 text-white" />
                  <span className="text-xs font-medium text-white">
                    {stat.trend}
                  </span>
                </div>
              </div>
              
              <div className="w-full bg-white/20 rounded-full h-2">
                <div 
                  className="bg-white rounded-full h-2 transition-all duration-500 group-hover:w-full"
                  style={{ width: `${Math.min((stat.value / 10) * 100, 100)}%` }}
                ></div>
              </div>
            </CardContent>
          </Card>
        </div>
      ))}
    </div>
  );
};

export default DashboardStats;
