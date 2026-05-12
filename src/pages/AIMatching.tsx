
import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import AIMatchingForm from '@/components/AIMatchingForm';
import { Brain, Sparkles } from 'lucide-react';

const AIMatching = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Enhanced Header Section */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3">
            <div className="p-3 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full">
              <Brain className="h-8 w-8 text-blue-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">AI-Powered Candidate Matching</h1>
            <Sparkles className="h-6 w-6 text-purple-500" />
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find your next healthcare superstar in seconds using Cura AI ✨
          </p>
        </div>

        <AIMatchingForm />
      </div>
    </DashboardLayout>
  );
};

export default AIMatching;
