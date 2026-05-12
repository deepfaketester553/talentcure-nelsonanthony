
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Target, CheckCircle } from 'lucide-react';

const AIModelSelector: React.FC = () => {
  return (
    <Card className="healthcare-shadow">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Target className="h-5 w-5" />
          Ranking Method
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="p-4 border-2 border-blue-200 bg-blue-50 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-blue-600" />
              <span className="font-medium">Traditional Algorithm</span>
            </div>
            <Badge className="bg-blue-100 text-blue-800">Active</Badge>
          </div>
          <p className="text-sm text-blue-700">
            Advanced scoring system based on skills match, experience, education, and location compatibility.
          </p>
        </div>
        
        <div className="pt-3 border-t border-gray-200">
          <div className="text-xs text-gray-500 space-y-1">
            <p><strong>Algorithm Features:</strong></p>
            <ul className="ml-2 space-y-0.5">
              <li>• Configurable criteria weights</li>
              <li>• Skills compatibility scoring</li>
              <li>• Experience level matching</li>
              <li>• Location and salary fit analysis</li>
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AIModelSelector;
