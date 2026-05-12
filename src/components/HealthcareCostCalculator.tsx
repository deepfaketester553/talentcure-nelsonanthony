
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DollarSign, TrendingDown, CheckCircle, Calendar } from 'lucide-react';

interface HealthcareRole {
  title: string;
  averageSalary: number;
  traditionalFeePercent: number;
  timeToHire: string;
  shortageLevel: 'Critical' | 'High' | 'Moderate';
  monthlyHires: number;
}

const healthcareRoles: Record<string, HealthcareRole> = {
  'registered_nurse': {
    title: 'Registered Nurse (RN)',
    averageSalary: 75000,
    traditionalFeePercent: 20,
    timeToHire: '4-6 weeks',
    shortageLevel: 'Critical',
    monthlyHires: 8
  },
  'nurse_practitioner': {
    title: 'Nurse Practitioner',
    averageSalary: 115000,
    traditionalFeePercent: 25,
    timeToHire: '6-8 weeks',
    shortageLevel: 'Critical',
    monthlyHires: 3
  },
  'physician_assistant': {
    title: 'Physician Assistant',
    averageSalary: 120000,
    traditionalFeePercent: 25,
    timeToHire: '6-10 weeks',
    shortageLevel: 'High',
    monthlyHires: 2
  },
  'medical_technologist': {
    title: 'Medical Technologist',
    averageSalary: 65000,
    traditionalFeePercent: 18,
    timeToHire: '3-5 weeks',
    shortageLevel: 'High',
    monthlyHires: 4
  },
  'respiratory_therapist': {
    title: 'Respiratory Therapist',
    averageSalary: 70000,
    traditionalFeePercent: 18,
    timeToHire: '3-5 weeks',
    shortageLevel: 'High',
    monthlyHires: 3
  },
  'physical_therapist': {
    title: 'Physical Therapist',
    averageSalary: 95000,
    traditionalFeePercent: 22,
    timeToHire: '4-7 weeks',
    shortageLevel: 'Moderate',
    monthlyHires: 2
  },
  'occupational_therapist': {
    title: 'Occupational Therapist',
    averageSalary: 88000,
    traditionalFeePercent: 22,
    timeToHire: '4-7 weeks',
    shortageLevel: 'Moderate',
    monthlyHires: 2
  },
  'pharmacist': {
    title: 'Pharmacist',
    averageSalary: 135000,
    traditionalFeePercent: 25,
    timeToHire: '5-8 weeks',
    shortageLevel: 'High',
    monthlyHires: 1
  },
  'radiologic_technologist': {
    title: 'Radiologic Technologist',
    averageSalary: 68000,
    traditionalFeePercent: 18,
    timeToHire: '3-5 weeks',
    shortageLevel: 'Moderate',
    monthlyHires: 3
  },
  'medical_assistant': {
    title: 'Medical Assistant',
    averageSalary: 38000,
    traditionalFeePercent: 15,
    timeToHire: '2-4 weeks',
    shortageLevel: 'High',
    monthlyHires: 6
  }
};

const HealthcareCostCalculator = () => {
  const [selectedRole, setSelectedRole] = useState<string>('registered_nurse');
  
  const role = healthcareRoles[selectedRole];
  const traditionalCost = role.averageSalary * (role.traditionalFeePercent / 100);
  const talentCureMonthlyFee = 299; // Professional plan monthly subscription
  const savings = traditionalCost - talentCureMonthlyFee;
  const savingsPercent = ((savings / traditionalCost) * 100).toFixed(0);
  
  // Annual calculations for better comparison
  const annualTraditionalCost = traditionalCost * role.monthlyHires * 12;
  const annualTalentCureCost = talentCureMonthlyFee * 12;
  const annualSavings = annualTraditionalCost - annualTalentCureCost;

  const getShortageColor = (level: string) => {
    switch (level) {
      case 'Critical': return 'text-red-600 bg-red-100';
      case 'High': return 'text-orange-600 bg-orange-100';
      case 'Moderate': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold mb-4">Healthcare Recruitment Platform Cost Calculator</h3>
        <p className="text-gray-600 mb-6">
          Compare traditional staffing agency costs with Talent Cure's SaaS platform pricing
        </p>
        
        <div className="max-w-xs mx-auto mb-6">
          <Select value={selectedRole} onValueChange={setSelectedRole}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(healthcareRoles).map(([key, role]) => (
                <SelectItem key={key} value={key}>
                  {role.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Traditional Agency Cost */}
        <Card className="border-red-200 bg-red-50">
          <CardHeader className="text-center">
            <CardTitle className="text-red-700">Traditional Staffing Agency</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-red-600">
                ${traditionalCost.toLocaleString()}
              </div>
              <p className="text-sm text-red-600">Per Placement Fee ({role.traditionalFeePercent}%)</p>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-700">Base Salary:</span>
                <span className="font-semibold">${role.averageSalary.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Time to Hire:</span>
                <span className="font-semibold text-red-600">{role.timeToHire}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Shortage Level:</span>
                <span className={`px-2 py-1 rounded text-xs font-semibold ${getShortageColor(role.shortageLevel)}`}>
                  {role.shortageLevel}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-red-200">
              <h4 className="font-semibold text-red-700 mb-2">Typical Issues:</h4>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• High per-placement fees for each hire</li>
                <li>• Long hiring processes</li>
                <li>• Limited candidate pools</li>
                <li>• No ongoing platform benefits</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Talent Cure Cost */}
        <Card className="border-green-200 bg-green-50">
          <CardHeader className="text-center">
            <CardTitle className="text-green-700">Talent Cure SaaS Platform</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">
                ${talentCureMonthlyFee}
              </div>
              <p className="text-sm text-green-600">Monthly Subscription (Unlimited Hiring)</p>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-700">Placement Fees:</span>
                <span className="font-semibold text-green-600">$0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Time to Hire:</span>
                <span className="font-semibold text-green-600">1-3 weeks</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">AI Matching:</span>
                <span className="font-semibold text-green-600">Included</span>
              </div>
            </div>

            <div className="pt-3 border-t border-green-200">
              <h4 className="font-semibold text-green-700 mb-2">SaaS Platform Benefits:</h4>
              <ul className="space-y-1 text-sm text-gray-600">
                <li className="flex items-center">
                  <CheckCircle className="h-3 w-3 text-green-500 mr-2" />
                  Unlimited hiring for flat monthly fee
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-3 w-3 text-green-500 mr-2" />
                  AI-powered candidate matching
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-3 w-3 text-green-500 mr-2" />
                  8+ job portal integrations
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-3 w-3 text-green-500 mr-2" />
                  NPI & Non-NPI databases
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Savings Summary */}
      <Card className="bg-gradient-to-r from-blue-50 to-green-50 border-blue-200">
        <CardContent className="p-6">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <DollarSign className="h-8 w-8 text-green-600 mr-2" />
              <h3 className="text-2xl font-bold text-gray-900">Single Hire Comparison</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div>
                <div className="text-3xl font-bold text-green-600">
                  ${savings.toLocaleString()}
                </div>
                <p className="text-sm text-gray-600">Savings Per Hire</p>
              </div>
              
              <div>
                <div className="text-3xl font-bold text-blue-600">
                  {savingsPercent}%
                </div>
                <p className="text-sm text-gray-600">Cost Reduction</p>
              </div>
              
              <div>
                <div className="text-3xl font-bold text-purple-600">
                  2-5 weeks
                </div>
                <p className="text-sm text-gray-600">Time Saved</p>
              </div>
              
              <div>
                <div className="text-3xl font-bold text-orange-600">
                  Unlimited
                </div>
                <p className="text-sm text-gray-600">Monthly Hires</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Annual Value Comparison */}
      <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
        <CardContent className="p-6">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <Calendar className="h-8 w-8 text-purple-600 mr-2" />
              <h3 className="text-2xl font-bold text-gray-900">Annual Platform Value</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="text-3xl font-bold text-red-600">
                  ${annualTraditionalCost.toLocaleString()}
                </div>
                <p className="text-sm text-gray-600">Traditional Annual Cost</p>
                <p className="text-xs text-gray-500">
                  {role.monthlyHires}/month × 12 months × ${traditionalCost.toLocaleString()}
                </p>
              </div>
              
              <div>
                <div className="text-3xl font-bold text-green-600">
                  ${annualTalentCureCost.toLocaleString()}
                </div>
                <p className="text-sm text-gray-600">Talent Cure Annual</p>
                <p className="text-xs text-gray-500">
                  ${talentCureMonthlyFee}/month × 12 months
                </p>
              </div>
              
              <div>
                <div className="text-3xl font-bold text-purple-600">
                  ${annualSavings.toLocaleString()}
                </div>
                <p className="text-sm text-gray-600">Annual Savings</p>
                <p className="text-xs text-gray-500">
                  ROI on SaaS Investment
                </p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-white rounded-lg shadow-sm">
              <p className="text-lg font-semibold text-gray-900 mb-2">
                SaaS Platform Value for {role.title} Recruitment:
              </p>
              <p className="text-3xl font-bold text-green-600">
                Unlimited Hiring for ${talentCureMonthlyFee}/month
              </p>
              <p className="text-sm text-gray-600 mt-2">
                No placement fees • No per-hire costs • Continuous platform access
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default HealthcareCostCalculator;
