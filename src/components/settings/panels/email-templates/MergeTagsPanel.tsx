
import React from 'react';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';

interface MergeTagsPanelProps {
  onInsertTag: (tag: string) => void;
}

const MergeTagsPanel: React.FC<MergeTagsPanelProps> = ({ onInsertTag }) => {
  const mergeTags = [
    { tag: '{{candidate_name}}', description: 'Candidate full name' },
    { tag: '{{candidate_first_name}}', description: 'Candidate first name' },
    { tag: '{{candidate_last_name}}', description: 'Candidate last name' },
    { tag: '{{candidate_email}}', description: 'Candidate email address' },
    { tag: '{{position}}', description: 'Job position title' },
    { tag: '{{company_name}}', description: 'Your company name' },
    { tag: '{{interview_date}}', description: 'Interview date' },
    { tag: '{{interview_time}}', description: 'Interview time' },
    { tag: '{{interview_location}}', description: 'Interview location' },
  ];

  return (
    <div className="space-y-4">
      <Label className="text-sm font-medium">Available Merge Tags</Label>
      <div className="space-y-2 max-h-[400px] overflow-y-auto">
        {mergeTags.map((mergeTag) => (
          <div key={mergeTag.tag} className="p-2 border rounded-lg">
            <button
              onClick={() => onInsertTag(mergeTag.tag)}
              className="text-left w-full hover:bg-gray-50 p-1 rounded transition-colors"
            >
              <Badge variant="outline" className="text-xs mb-1">{mergeTag.tag}</Badge>
              <p className="text-xs text-gray-600">{mergeTag.description}</p>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MergeTagsPanel;
