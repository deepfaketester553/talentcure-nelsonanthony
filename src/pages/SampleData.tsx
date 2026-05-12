
import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import SampleDataGenerator from '@/components/SampleDataGenerator';

const SampleData = () => {
  return (
    <DashboardLayout>
      <div className="container mx-auto p-6">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Sample Data Generator
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Quickly populate your healthcare recruitment system with realistic sample data. 
            Perfect for testing, demos, and getting familiar with the platform.
          </p>
        </div>
        
        <SampleDataGenerator />
      </div>
    </DashboardLayout>
  );
};

export default SampleData;
