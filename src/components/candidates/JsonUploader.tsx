
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useAddCandidate } from "@/hooks/useCandidates";
import { Upload, FileText, AlertCircle } from "lucide-react";

interface JsonUploaderProps {
  onUploadComplete?: () => void;
}

const JsonUploader = ({ onUploadComplete }: JsonUploaderProps) => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const { toast } = useToast();
  const addCandidate = useAddCandidate();

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.json')) {
      toast({
        title: 'Invalid file type',
        description: 'Please upload a JSON file',
        variant: 'destructive',
      });
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    try {
      const fileContent = await file.text();
      const jsonData = JSON.parse(fileContent);
      
      // Ensure it's an array
      const candidates = Array.isArray(jsonData) ? jsonData : [jsonData];
      
      console.log('Uploading candidates:', candidates);
      
      // Process each candidate
      for (let i = 0; i < candidates.length; i++) {
        const candidateData = candidates[i];
        
        // Map the JSON data to our candidate structure
        const mappedCandidate = {
          first_name: candidateData.first_name || candidateData.firstName || candidateData.name?.split(' ')[0] || 'Unknown',
          last_name: candidateData.last_name || candidateData.lastName || candidateData.name?.split(' ').slice(1).join(' ') || 'Unknown',
          email: candidateData.email || `candidate${i + 1}@example.com`,
          phone: candidateData.phone || candidateData.phoneNumber || '',
          mobile: candidateData.mobile || candidateData.cellPhone || '',
          location: candidateData.location || candidateData.city || candidateData.address || '',
          current_job_title: candidateData.current_job_title || candidateData.jobTitle || candidateData.position || '',
          current_employer: candidateData.current_employer || candidateData.company || candidateData.employer || '',
          experience_years: candidateData.experience_years || candidateData.yearsOfExperience || candidateData.experience || 0,
          expected_salary: candidateData.expected_salary || candidateData.expectedSalary || undefined,
          current_salary: candidateData.current_salary || candidateData.currentSalary || undefined,
          highest_qualification: candidateData.highest_qualification || candidateData.education || candidateData.degree || '',
          specialization: candidateData.specialization || candidateData.specialty || candidateData.field || '',
          linkedin_profile: candidateData.linkedin_profile || candidateData.linkedin || '',
          status: candidateData.status || 'new' as const,
          source: candidateData.source || 'JSON Upload',
          skill_set: candidateData.skills || candidateData.skill_set || [],
          additional_info: candidateData.additional_info || candidateData.notes || candidateData.summary || '',
          secondary_email: candidateData.secondary_email || '',
        };

        try {
          await addCandidate.mutateAsync(mappedCandidate);
          setUploadProgress(((i + 1) / candidates.length) * 100);
        } catch (error) {
          console.error(`Error uploading candidate ${i + 1}:`, error);
          toast({
            title: `Error uploading candidate ${i + 1}`,
            description: error instanceof Error ? error.message : 'Unknown error',
            variant: 'destructive',
          });
        }
      }

      toast({
        title: 'Upload complete',
        description: `Successfully uploaded ${candidates.length} candidates`,
      });
      
      onUploadComplete?.();
    } catch (error) {
      console.error('Error parsing JSON:', error);
      toast({
        title: 'Upload failed',
        description: 'Invalid JSON format or upload error',
        variant: 'destructive',
      });
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
      // Reset the input
      event.target.value = '';
    }
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="h-5 w-5" />
          Upload Sample Candidates
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-sm text-gray-600">
          Upload a JSON file containing candidate data. The file should contain an array of candidate objects.
        </div>
        
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          <FileText className="h-8 w-8 text-gray-400 mx-auto mb-2" />
          <Input
            type="file"
            accept=".json"
            onChange={handleFileUpload}
            disabled={isUploading}
            className="mb-2"
          />
          <p className="text-sm text-gray-500">
            Select a JSON file to upload
          </p>
        </div>

        {isUploading && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Uploading...</span>
              <span>{Math.round(uploadProgress)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          </div>
        )}

        <div className="text-xs text-gray-500 p-3 bg-gray-50 rounded">
          <div className="flex items-start gap-2">
            <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
            <div>
              <strong>Expected JSON format:</strong>
              <pre className="mt-1 text-xs">
{`[
  {
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "phone": "123-456-7890",
    "specialization": "Nurse",
    "skills": ["CPR", "Patient Care"]
  }
]`}
              </pre>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default JsonUploader;
