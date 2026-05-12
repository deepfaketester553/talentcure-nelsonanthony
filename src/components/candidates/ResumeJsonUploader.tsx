
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useAddCandidate } from "@/hooks/useCandidates";
import { Upload, FileText, AlertCircle, CheckCircle } from "lucide-react";

interface ResumeJsonUploaderProps {
  onUploadComplete?: () => void;
}

const ResumeJsonUploader = ({ onUploadComplete }: ResumeJsonUploaderProps) => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStats, setUploadStats] = useState({ success: 0, errors: 0 });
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
    setUploadStats({ success: 0, errors: 0 });

    try {
      const fileContent = await file.text();
      const jsonData = JSON.parse(fileContent);
      
      // Ensure it's an array
      const resumes = Array.isArray(jsonData) ? jsonData : [jsonData];
      
      console.log('Processing resumes:', resumes.length);
      
      let successCount = 0;
      let errorCount = 0;

      // Process each resume
      for (let i = 0; i < resumes.length; i++) {
        const resumeData = resumes[i];
        
        try {
          // Map the resume JSON data to our candidate structure
          const mappedCandidate = {
            first_name: resumeData.first_name || resumeData.firstName || resumeData.name?.split(' ')[0] || 'Unknown',
            last_name: resumeData.last_name || resumeData.lastName || resumeData.name?.split(' ').slice(1).join(' ') || 'Unknown',
            email: resumeData.email || resumeData.contact?.email || `candidate${Date.now()}${i}@example.com`,
            phone: resumeData.phone || resumeData.contact?.phone || resumeData.phoneNumber || '',
            mobile: resumeData.mobile || resumeData.contact?.mobile || resumeData.cellPhone || '',
            location: resumeData.location || resumeData.address || resumeData.contact?.address || '',
            current_job_title: resumeData.current_job_title || resumeData.jobTitle || resumeData.position || resumeData.title || '',
            current_employer: resumeData.current_employer || resumeData.company || resumeData.employer || '',
            experience_years: parseInt(resumeData.experience_years || resumeData.yearsOfExperience || resumeData.experience || '0') || 0,
            expected_salary: parseFloat(resumeData.expected_salary || resumeData.expectedSalary || '0') || undefined,
            current_salary: parseFloat(resumeData.current_salary || resumeData.currentSalary || '0') || undefined,
            highest_qualification: resumeData.highest_qualification || resumeData.education || resumeData.degree || '',
            specialization: resumeData.specialization || resumeData.specialty || resumeData.field || resumeData.profession || '',
            linkedin_profile: resumeData.linkedin_profile || resumeData.linkedin || resumeData.social?.linkedin || '',
            status: (resumeData.status as any) || 'new' as const,
            source: resumeData.source || 'Resume JSON Upload',
            skill_set: resumeData.skills || resumeData.skill_set || resumeData.technologies || [],
            additional_info: resumeData.additional_info || resumeData.notes || resumeData.summary || resumeData.objective || '',
            secondary_email: resumeData.secondary_email || resumeData.alternateEmail || '',
            city: resumeData.city || '',
            province: resumeData.province || resumeData.state || '',
            country: resumeData.country || '',
            website: resumeData.website || resumeData.portfolio || '',
          };

          await addCandidate.mutateAsync(mappedCandidate);
          successCount++;
          console.log(`Successfully uploaded candidate ${i + 1}`);
        } catch (error) {
          errorCount++;
          console.error(`Error uploading candidate ${i + 1}:`, error);
        }

        setUploadProgress(((i + 1) / resumes.length) * 100);
        setUploadStats({ success: successCount, errors: errorCount });
      }

      toast({
        title: 'Upload complete',
        description: `Successfully uploaded ${successCount} candidates${errorCount > 0 ? `, ${errorCount} failed` : ''}`,
        variant: errorCount > 0 ? 'destructive' : 'default',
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
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="h-5 w-5" />
          Upload Resume JSON File
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-sm text-gray-600">
          Upload a JSON file containing resume/candidate data. The file should contain an array of resume objects or a single resume object.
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
            Select a JSON file containing resume data
          </p>
        </div>

        {isUploading && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Processing resumes...</span>
              <span>{Math.round(uploadProgress)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
            {(uploadStats.success > 0 || uploadStats.errors > 0) && (
              <div className="flex gap-4 text-sm">
                <div className="flex items-center gap-1 text-green-600">
                  <CheckCircle className="h-4 w-4" />
                  {uploadStats.success} successful
                </div>
                {uploadStats.errors > 0 && (
                  <div className="flex items-center gap-1 text-red-600">
                    <AlertCircle className="h-4 w-4" />
                    {uploadStats.errors} failed
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        <div className="text-xs text-gray-500 p-3 bg-gray-50 rounded">
          <div className="flex items-start gap-2">
            <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
            <div>
              <strong>Supported JSON fields:</strong>
              <div className="mt-1 text-xs grid grid-cols-2 gap-1">
                <div>• first_name, last_name</div>
                <div>• email, phone, mobile</div>
                <div>• location, address</div>
                <div>• current_job_title, position</div>
                <div>• current_employer, company</div>
                <div>• experience_years</div>
                <div>• specialization, profession</div>
                <div>• skills, technologies</div>
                <div>• linkedin_profile</div>
                <div>• education, degree</div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ResumeJsonUploader;
