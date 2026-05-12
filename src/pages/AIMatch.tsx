
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Brain, Zap, Target, Users, MapPin, Briefcase } from 'lucide-react';
import { useAIMatch, type AIMatchRequest } from '@/hooks/useAIMatch';

const AIMatch = () => {
  const [formData, setFormData] = useState<AIMatchRequest>({
    job_title: '',
    location: '',
    specialty: '',
    license: '',
    employment_type: 'full_time',
    zipcode: ''
  });

  const aiMatch = useAIMatch();

  const handleInputChange = (field: keyof AIMatchRequest, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleMatch = () => {
    aiMatch.mutate(formData);
  };

  const isFormValid = formData.job_title && formData.location && formData.specialty && formData.zipcode;

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-xl border border-blue-200">
          <div className="flex items-center gap-3 mb-4">
            <Brain className="h-8 w-8 text-blue-600" />
            <div>
              <h1 className="text-2xl font-bold text-blue-900">AI-Powered Candidate Matching</h1>
              <p className="text-blue-700">Find the perfect healthcare professionals for your positions</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="flex items-center gap-2 text-blue-700">
              <Zap className="h-5 w-5" />
              <span className="font-medium">Instant Results</span>
            </div>
            <div className="flex items-center gap-2 text-blue-700">
              <Target className="h-5 w-5" />
              <span className="font-medium">95% Match Accuracy</span>
            </div>
            <div className="flex items-center gap-2 text-blue-700">
              <Users className="h-5 w-5" />
              <span className="font-medium">100K+ Candidates</span>
            </div>
          </div>
        </div>

        {/* Matching Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Briefcase className="h-5 w-5" />
              Job Requirements
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="job_title">Job Title *</Label>
                <Input
                  id="job_title"
                  placeholder="e.g., Registered Nurse, Physical Therapist"
                  value={formData.job_title}
                  onChange={(e) => handleInputChange('job_title', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="specialty">Specialty *</Label>
                <Select value={formData.specialty} onValueChange={(value) => handleInputChange('specialty', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select specialty" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="nursing">Nursing</SelectItem>
                    <SelectItem value="physical_therapy">Physical Therapy</SelectItem>
                    <SelectItem value="occupational_therapy">Occupational Therapy</SelectItem>
                    <SelectItem value="respiratory_therapy">Respiratory Therapy</SelectItem>
                    <SelectItem value="radiology">Radiology</SelectItem>
                    <SelectItem value="laboratory">Laboratory</SelectItem>
                    <SelectItem value="pharmacy">Pharmacy</SelectItem>
                    <SelectItem value="medicine">Medicine</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location *</Label>
                <Input
                  id="location"
                  placeholder="e.g., New York, NY"
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="zipcode">ZIP Code *</Label>
                <Input
                  id="zipcode"
                  placeholder="e.g., 10001"
                  value={formData.zipcode}
                  onChange={(e) => handleInputChange('zipcode', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="license">License Type</Label>
                <Input
                  id="license"
                  placeholder="e.g., RN, LPN, PT, OT"
                  value={formData.license}
                  onChange={(e) => handleInputChange('license', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="employment_type">Employment Type</Label>
                <Select value={formData.employment_type} onValueChange={(value) => handleInputChange('employment_type', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="full_time">Full Time</SelectItem>
                    <SelectItem value="part_time">Part Time</SelectItem>
                    <SelectItem value="contract">Contract</SelectItem>
                    <SelectItem value="travel">Travel</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex justify-center pt-4">
              <Button 
                onClick={handleMatch}
                disabled={!isFormValid || aiMatch.isPending}
                className="bg-blue-600 hover:bg-blue-700 px-8 py-2"
                size="lg"
              >
                {aiMatch.isPending ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Finding Matches...
                  </>
                ) : (
                  <>
                    <Brain className="h-4 w-4 mr-2" />
                    Find Matching Candidates
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        {aiMatch.data && aiMatch.data.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-green-600" />
                Matching Results ({aiMatch.data.length} candidates found)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {aiMatch.data.map((candidate, index) => (
                  <div key={candidate.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div>
                        <Link 
                          to={`/candidates/${candidate.id}`}
                          className="hover:text-blue-600 transition-colors"
                        >
                          <h3 className="font-semibold text-lg hover:underline cursor-pointer">
                            {candidate.full_name}
                          </h3>
                        </Link>
                        <p className="text-gray-600">{candidate.title}</p>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            <span>{candidate.location}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Target className="h-4 w-4" />
                            <span>{Math.round(candidate.similarity * 100)}% match</span>
                          </div>
                          <div>
                            <span>{candidate.distance_miles} miles away</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-600">
                          {Math.round(candidate.similarity * 100)}%
                        </div>
                        <div className="text-xs text-gray-500">Match Score</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {aiMatch.data && aiMatch.data.length === 0 && (
          <Card>
            <CardContent className="text-center py-8">
              <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No matches found</h3>
              <p className="text-gray-600">Try adjusting your search criteria to find more candidates.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
};

export default AIMatch;
