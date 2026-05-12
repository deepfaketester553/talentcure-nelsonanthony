
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const JOB_PORTALS = [
  { id: 'monster', name: 'Monster.com', endpoint: 'https://api.monster.com' },
  { id: 'naukri', name: 'Naukri.com', endpoint: 'https://api.naukri.com' },
  { id: 'indeed', name: 'Indeed', endpoint: 'https://api.indeed.com' },
  { id: 'linkedin', name: 'LinkedIn Jobs', endpoint: 'https://api.linkedin.com' },
  { id: 'glassdoor', name: 'Glassdoor', endpoint: 'https://api.glassdoor.com' },
  { id: 'jobsdb', name: 'JobsDB', endpoint: 'https://api.jobsdb.com' },
  { id: 'custom', name: 'Custom Integration', endpoint: '' },
];

interface JobPortalSelectorProps {
  selectedPortal: string;
  onPortalSelect: (portalId: string) => void;
  disabled?: boolean;
}

const JobPortalSelector = ({ selectedPortal, onPortalSelect, disabled }: JobPortalSelectorProps) => {
  return (
    <div className="space-y-2">
      <Label>Select Job Portal</Label>
      <Select value={selectedPortal} onValueChange={onPortalSelect} disabled={disabled}>
        <SelectTrigger>
          <SelectValue placeholder="Choose a job portal or custom integration" />
        </SelectTrigger>
        <SelectContent>
          {JOB_PORTALS.map((portal) => (
            <SelectItem key={portal.id} value={portal.id}>
              {portal.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

export { JobPortalSelector, JOB_PORTALS };
