
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Upload, FileText, AlertCircle, CheckCircle } from "lucide-react";

interface CsvUploaderProps {
  onUploadComplete?: () => void;
}

interface HealthcarePro {
  full_name: string;
  job_title: string;
  state: string;
  city: string;
  zip_code: string;
  npi_number: string;
  contact_phone: string;
  license_number: string;
  source_url: string;
}

const CsvUploader = ({ onUploadComplete }: CsvUploaderProps) => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStats, setUploadStats] = useState({ 
    processed: 0, 
    inserted: 0, 
    duplicates: 0, 
    errors: 0, 
    total: 0 
  });
  const { toast } = useToast();

  const SUPABASE_URL = "https://vvnfisghsqozmwxdjlmo.supabase.co";
  const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ2bmZpc2doc3Fvem13eGRqbG1vIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTAxNTYwNjIsImV4cCI6MjA2NTczMjA2Mn0.ef-vNWwapwKS9Ud5q7-S8qd_wew1it0idSZi09Liur8";

  const parseCSV = (text: string): string[][] => {
    const lines = text.split('\n');
    const result: string[][] = [];
    
    for (const line of lines) {
      if (line.trim()) {
        // Simple CSV parsing - handles basic cases
        const fields = line.split(',').map(field => field.trim().replace(/^"|"$/g, ''));
        result.push(fields);
      }
    }
    
    return result;
  };

  const checkDuplicate = async (record: HealthcarePro): Promise<boolean> => {
    try {
      const response = await fetch(
        `${SUPABASE_URL}/rest/v1/healthcare_pros?or=(full_name.eq.${encodeURIComponent(record.full_name)},npi_number.eq.${encodeURIComponent(record.npi_number)},license_number.eq.${encodeURIComponent(record.license_number)})&select=id`,
        {
          method: 'GET',
          headers: {
            'apikey': SUPABASE_KEY,
            'Authorization': `Bearer ${SUPABASE_KEY}`,
            'Content-Type': 'application/json'
          }
        }
      );

      if (response.ok) {
        const data = await response.json();
        return data.length > 0;
      }
      
      return false;
    } catch (error) {
      console.error('Error checking duplicate:', error);
      return false;
    }
  };

  const insertRecord = async (record: HealthcarePro): Promise<boolean> => {
    try {
      const response = await fetch(
        `${SUPABASE_URL}/rest/v1/healthcare_pros`,
        {
          method: 'POST',
          headers: {
            'apikey': SUPABASE_KEY,
            'Authorization': `Bearer ${SUPABASE_KEY}`,
            'Content-Type': 'application/json',
            'Prefer': 'return=minimal'
          },
          body: JSON.stringify(record)
        }
      );

      return response.ok;
    } catch (error) {
      console.error('Error inserting record:', error);
      return false;
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.csv')) {
      toast({
        title: 'Invalid file type',
        description: 'Please upload a CSV file',
        variant: 'destructive',
      });
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);
    setUploadStats({ processed: 0, inserted: 0, duplicates: 0, errors: 0, total: 0 });

    try {
      const fileContent = await file.text();
      const rows = parseCSV(fileContent);
      
      // Skip header row if present
      const dataRows = rows.length > 0 && rows[0].some(cell => 
        ['full_name', 'job_title', 'state', 'city'].some(header => 
          cell.toLowerCase().includes(header.toLowerCase())
        )
      ) ? rows.slice(1) : rows;

      console.log(`Processing ${dataRows.length} rows from CSV`);
      
      let processed = 0;
      let inserted = 0;
      let duplicates = 0;
      let errors = 0;

      setUploadStats({ processed: 0, inserted: 0, duplicates: 0, errors: 0, total: dataRows.length });

      for (let i = 0; i < dataRows.length; i++) {
        const row = dataRows[i];
        
        // Skip empty rows
        if (row.length === 0 || row.every(cell => !cell.trim())) {
          continue;
        }

        try {
          // Map CSV columns to database columns
          const record: HealthcarePro = {
            full_name: row[0] || '',
            job_title: row[1] || '',
            state: row[2] || '',
            city: row[3] || '',
            zip_code: row[4] || '',
            npi_number: row[5] || '',
            contact_phone: row[6] || '',
            license_number: row[7] || '',
            source_url: row[8] || '',
          };

          // Skip if essential fields are missing
          if (!record.full_name || !record.job_title) {
            errors++;
            processed++;
            continue;
          }

          // Check for duplicates
          const isDuplicate = await checkDuplicate(record);
          
          if (isDuplicate) {
            duplicates++;
            console.log(`Duplicate found: ${record.full_name}`);
          } else {
            // Insert the record
            const success = await insertRecord(record);
            
            if (success) {
              inserted++;
              console.log(`Inserted: ${record.full_name}`);
            } else {
              errors++;
              console.log(`Failed to insert: ${record.full_name}`);
            }
          }

          processed++;
          setUploadProgress((processed / dataRows.length) * 100);
          setUploadStats({ 
            processed, 
            inserted, 
            duplicates, 
            errors, 
            total: dataRows.length 
          });

        } catch (error) {
          console.error(`Error processing row ${i + 1}:`, error);
          errors++;
          processed++;
        }
      }

      toast({
        title: 'Upload complete',
        description: `Processed ${processed} records. Inserted: ${inserted}, Duplicates: ${duplicates}, Errors: ${errors}`,
        variant: errors > inserted ? 'destructive' : 'default',
      });
      
      onUploadComplete?.();
    } catch (error) {
      console.error('Error processing CSV:', error);
      toast({
        title: 'Upload failed',
        description: 'Error processing CSV file',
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
          Upload Healthcare Professionals CSV
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-sm text-gray-600">
          Upload a CSV file containing healthcare professional data. The system will automatically check for duplicates and insert new records.
        </div>
        
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          <FileText className="h-8 w-8 text-gray-400 mx-auto mb-2" />
          <Input
            type="file"
            accept=".csv"
            onChange={handleFileUpload}
            disabled={isUploading}
            className="mb-2"
          />
          <p className="text-sm text-gray-500">
            Select a CSV file to upload healthcare professional data
          </p>
        </div>

        {isUploading && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Processing records...</span>
              <span>{Math.round(uploadProgress)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-1">
                <span className="font-medium">Processed:</span>
                <span>{uploadStats.processed}/{uploadStats.total}</span>
              </div>
              <div className="flex items-center gap-1 text-green-600">
                <CheckCircle className="h-4 w-4" />
                <span>Inserted: {uploadStats.inserted}</span>
              </div>
              <div className="flex items-center gap-1 text-yellow-600">
                <AlertCircle className="h-4 w-4" />
                <span>Duplicates: {uploadStats.duplicates}</span>
              </div>
              <div className="flex items-center gap-1 text-red-600">
                <AlertCircle className="h-4 w-4" />
                <span>Errors: {uploadStats.errors}</span>
              </div>
            </div>
          </div>
        )}

        <div className="text-xs text-gray-500 p-3 bg-gray-50 rounded">
          <div className="flex items-start gap-2">
            <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
            <div>
              <strong>Expected CSV format (columns in order):</strong>
              <div className="mt-1 text-xs">
                <div>1. full_name</div>
                <div>2. job_title</div>
                <div>3. state</div>
                <div>4. city</div>
                <div>5. zip_code</div>
                <div>6. npi_number</div>
                <div>7. contact_phone</div>
                <div>8. license_number</div>
                <div>9. source_url</div>
              </div>
              <p className="mt-2 text-gray-600">
                The system checks for duplicates based on full_name, npi_number, or license_number.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CsvUploader;
