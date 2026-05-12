
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Upload, FileText, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ResumeUploaderProps {
  onSuccess: () => void;
}

const ResumeUploader = ({ onSuccess }: ResumeUploaderProps) => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const { toast } = useToast();

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setUploadedFile(file);

    // Simulate file processing
    setTimeout(() => {
      setIsUploading(false);
      toast({
        title: 'Resume Uploaded',
        description: 'Resume has been uploaded and parsed successfully.',
      });
      onSuccess();
    }, 2000);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="h-5 w-5" />
          Upload Resume
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 mb-4">
            Drag and drop a resume file or click to browse
          </p>
          <Input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileUpload}
            className="hidden"
            id="resume-upload"
          />
          <Button
            onClick={() => document.getElementById('resume-upload')?.click()}
            disabled={isUploading}
          >
            {isUploading ? 'Processing...' : 'Choose File'}
          </Button>
        </div>

        {uploadedFile && !isUploading && (
          <div className="flex items-center gap-2 text-green-600">
            <CheckCircle className="h-4 w-4" />
            <span>{uploadedFile.name} uploaded successfully</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ResumeUploader;
