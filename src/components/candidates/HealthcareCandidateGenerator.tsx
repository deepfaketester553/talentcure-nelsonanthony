
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Users, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface HealthcareCandidateGeneratorProps {
  onComplete: () => void;
}

const HealthcareCandidateGenerator = ({ onComplete }: HealthcareCandidateGeneratorProps) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [count, setCount] = useState('5');
  const [specialty, setSpecialty] = useState('');
  const { toast } = useToast();

  const handleGenerate = async () => {
    setIsGenerating(true);
    
    // Simulate generation process
    setTimeout(() => {
      setIsGenerating(false);
      toast({
        title: 'Candidates Generated',
        description: `${count} sample healthcare candidates have been generated successfully.`,
      });
      onComplete();
    }, 3000);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5" />
          Generate Sample Candidates
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="count">Number of Candidates</Label>
            <Select value={count} onValueChange={setCount}>
              <SelectTrigger>
                <SelectValue placeholder="Select count" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5">5 Candidates</SelectItem>
                <SelectItem value="10">10 Candidates</SelectItem>
                <SelectItem value="20">20 Candidates</SelectItem>
                <SelectItem value="50">50 Candidates</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="specialty">Specialty (Optional)</Label>
            <Select value={specialty} onValueChange={setSpecialty}>
              <SelectTrigger>
                <SelectValue placeholder="All specialties" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Specialties</SelectItem>
                <SelectItem value="nursing">Nursing</SelectItem>
                <SelectItem value="physician">Physician</SelectItem>
                <SelectItem value="therapy">Therapy</SelectItem>
                <SelectItem value="technician">Technician</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button 
          onClick={handleGenerate} 
          disabled={isGenerating}
          className="w-full"
        >
          {isGenerating && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
          {isGenerating ? 'Generating...' : 'Generate Sample Candidates'}
        </Button>

        <p className="text-sm text-gray-600">
          This will create sample healthcare professional profiles for testing purposes.
        </p>
      </CardContent>
    </Card>
  );
};

export default HealthcareCandidateGenerator;
