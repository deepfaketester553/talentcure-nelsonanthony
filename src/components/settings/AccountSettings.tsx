
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useUserCompany, useUpdateCompany } from '@/hooks/useCompany';
import SettingsLayout from './SettingsLayout';

const AccountSettings = () => {
  const { data: company, isLoading } = useUserCompany();
  const updateCompany = useUpdateCompany();
  
  const [formData, setFormData] = useState({
    name: '',
    industry: '',
    logo_url: ''
  });

  useEffect(() => {
    if (company) {
      setFormData({
        name: company.name || '',
        industry: company.industry || '',
        logo_url: company.logo_url || ''
      });
    }
  }, [company]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateCompany.mutate(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  if (isLoading) {
    return <div>Loading account settings...</div>;
  }

  return (
    <SettingsLayout 
      title="Account" 
      description="Manage your company information"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Company Name</Label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter company name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="industry">Industry</Label>
            <Select
              value={formData.industry}
              onValueChange={(value) => setFormData(prev => ({ ...prev, industry: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select industry" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="hospital">Hospital</SelectItem>
                <SelectItem value="clinic">Clinic</SelectItem>
                <SelectItem value="nursing_home">Nursing Home</SelectItem>
                <SelectItem value="home_health">Home Health</SelectItem>
                <SelectItem value="staffing_agency">Staffing Agency</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="logo_url">Company Logo URL</Label>
            <Input
              id="logo_url"
              name="logo_url"
              value={formData.logo_url}
              onChange={handleChange}
              placeholder="https://example.com/logo.png"
            />
          </div>
        </div>

        <Button 
          type="submit" 
          disabled={updateCompany.isPending}
          className="bg-gradient-healthcare hover:opacity-90"
        >
          {updateCompany.isPending ? 'Updating...' : 'Update Account'}
        </Button>
      </form>
    </SettingsLayout>
  );
};

export default AccountSettings;
