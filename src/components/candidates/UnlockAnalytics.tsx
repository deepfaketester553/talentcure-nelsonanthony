
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  Users, 
  CreditCard, 
  Target,
  Calendar,
  BarChart3
} from "lucide-react";

interface UnlockAnalyticsProps {
  totalUnlocks: number;
  creditsSpent: number;
  successfulHires: number;
  averageMatchScore: number;
}

export const UnlockAnalytics = ({ 
  totalUnlocks, 
  creditsSpent, 
  successfulHires, 
  averageMatchScore 
}: UnlockAnalyticsProps) => {
  const conversionRate = totalUnlocks > 0 ? (successfulHires / totalUnlocks * 100) : 0;
  const costPerHire = successfulHires > 0 ? (creditsSpent / successfulHires) : 0;

  const stats = [
    {
      title: "Profiles Unlocked",
      value: totalUnlocks,
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-100"
    },
    {
      title: "Credits Invested",
      value: creditsSpent,
      icon: CreditCard,
      color: "text-purple-600",
      bgColor: "bg-purple-100"
    },
    {
      title: "Successful Hires",
      value: successfulHires,
      icon: Target,
      color: "text-green-600",
      bgColor: "bg-green-100"
    },
    {
      title: "Avg Match Score",
      value: `${averageMatchScore}%`,
      icon: BarChart3,
      color: "text-orange-600",
      bgColor: "bg-orange-100"
    }
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-full ${stat.bgColor}`}>
                    <Icon className={`h-4 w-4 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">{stat.title}</p>
                    <p className="text-lg font-semibold">{stat.value}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Conversion Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-green-600">
                {conversionRate.toFixed(1)}%
              </span>
              <Badge variant={conversionRate > 20 ? "default" : "secondary"}>
                {conversionRate > 20 ? "Excellent" : "Good"}
              </Badge>
            </div>
            <p className="text-xs text-gray-600 mt-1">
              Hires per unlocked profile
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Cost Per Hire
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-purple-600">
                {costPerHire > 0 ? `${costPerHire.toFixed(1)}` : '0'}
              </span>
              <Badge variant="outline">
                Credits
              </Badge>
            </div>
            <p className="text-xs text-gray-600 mt-1">
              Average credits spent per successful hire
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
