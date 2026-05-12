
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Upload, Building2 } from 'lucide-react';
import { useUserCompany, useUpdateCompany } from '@/hooks/useCompany';
import { useProfile } from '@/hooks/useProfile';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

const CompanyDetailsPanel = () => {
  const { data: company, isLoading: companyLoading } = useUserCompany();
  const { data: profile, isLoading: profileLoading } = useProfile();
  const updateCompany = useUpdateCompany();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    name: '',
    industry: '',
    logo_url: '',
    address: '',
    phone: '',
    website: ''
  });

  const [needsCompanyCreation, setNeedsCompanyCreation] = useState(false);

  useEffect(() => {
    if (company) {
      setFormData({
        name: company.name || '',
        industry: company.industry || '',
        logo_url: company.logo_url || '',
        address: '',
        phone: '',
        website: ''
      });
      setNeedsCompanyCreation(false);
    } else if (profile && !profile.company_id) {
      setNeedsCompanyCreation(true);
    }
  }, [company, profile]);

  const handleCreateCompany = async () => {
    if (!formData.name) {
      toast({
        title: 'Error',
        description: 'Company name is required',
        variant: 'destructive',
      });
      return;
    }

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      // Create company
      const { data: newCompany, error: companyError } = await supabase
        .from('companies')
        .insert({
          name: formData.name,
          industry: formData.industry,
          logo_url: formData.logo_url
        })
        .select()
        .single();

      if (companyError) throw companyError;

      // Update user profile with company_id
      const { error: profileError } = await supabase
        .from('profiles')
        .update({ company_id: newCompany.id })
        .eq('id', user.id);

      if (profileError) throw profileError;

      setNeedsCompanyCreation(false);
      toast({
        title: 'Success',
        description: 'Company created successfully',
      });

      // Refresh data
      window.location.reload();
    } catch (error: any) {
      console.error('Error creating company:', error);
      toast({
        title: 'Error',
        description: `Failed to create company: ${error.message}`,
        variant: 'destructive',
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (needsCompanyCreation) {
      handleCreateCompany();
    } else {
      updateCompany.mutate({
        name: formData.name,
        industry: formData.industry,
        logo_url: formData.logo_url
      });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  if (companyLoading || profileLoading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
          <div className="h-10 bg-gray-200 rounded"></div>
          <div className="h-10 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-[#1E293B] flex items-center gap-2">
          <Building2 className="h-5 w-5 text-[#3C88F6]" />
          Company Details
        </h3>
        <p className="text-[#64748B] mt-1">
          {needsCompanyCreation ? 'Create your company profile' : 'Manage your company information and branding'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-[#1E293B] font-medium">Company Name *</Label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter company name"
              className="border-gray-200 focus:border-[#3C88F6] focus:ring-[#3C88F6]"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="industry" className="text-[#1E293B] font-medium">Industry</Label>
            <Select
              value={formData.industry}
              onValueChange={(value) => setFormData(prev => ({ ...prev, industry: value }))}
            >
              <SelectTrigger className="border-gray-200 focus:border-[#3C88F6] focus:ring-[#3C88F6]">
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
            <Label htmlFor="phone" className="text-[#1E293B] font-medium">Phone Number</Label>
            <Input
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="(555) 123-4567"
              className="border-gray-200 focus:border-[#3C88F6] focus:ring-[#3C88F6]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="website" className="text-[#1E293B] font-medium">Website</Label>
            <Input
              id="website"
              name="website"
              value={formData.website}
              onChange={handleChange}
              placeholder="https://yourcompany.com"
              className="border-gray-200 focus:border-[#3C88F6] focus:ring-[#3C88F6]"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="address" className="text-[#1E293B] font-medium">Address</Label>
          <Textarea
            id="address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter company address"
            className="border-gray-200 focus:border-[#3C88F6] focus:ring-[#3C88F6] min-h-[80px]"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="logo_url" className="text-[#1E293B] font-medium">Company Logo URL</Label>
          <div className="flex gap-2">
            <Input
              id="logo_url"
              name="logo_url"
              value={formData.logo_url}
              onChange={handleChange}
              placeholder="https://example.com/logo.png"
              className="border-gray-200 focus:border-[#3C88F6] focus:ring-[#3C88F6]"
            />
            <Button 
              type="button" 
              variant="outline" 
              className="border-[#3C88F6] text-[#3C88F6] hover:bg-[#3C88F6] hover:text-white px-3"
            >
              <Upload className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-xs text-[#64748B]">Maximum file size: 2MB. Supported formats: JPG, PNG, SVG</p>
        </div>

        <div className="flex justify-end pt-4 border-t">
          <Button 
            type="submit" 
            disabled={updateCompany.isPending}
            className="bg-[#3C88F6] hover:bg-[#3C88F6]/90 text-white px-6"
          >
            {updateCompany.isPending ? 'Saving...' : (needsCompanyCreation ? 'Create Company' : 'Save Changes')}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CompanyDetailsPanel;
