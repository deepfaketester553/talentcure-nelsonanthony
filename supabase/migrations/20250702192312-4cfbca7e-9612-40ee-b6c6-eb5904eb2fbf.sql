
-- Create companies table
CREATE TABLE public.companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  logo_url TEXT,
  industry TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create roles table
CREATE TABLE public.roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Insert default roles
INSERT INTO public.roles (name, description) VALUES
  ('admin', 'Full access to all features and settings'),
  ('manager', 'Can manage users and view most features'),
  ('user', 'Basic access to view and interact with data');

-- Create user_roles table (many-to-many relationship)
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role_id UUID REFERENCES public.roles(id) ON DELETE CASCADE NOT NULL,
  company_id UUID REFERENCES public.companies(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(user_id, company_id)
);

-- Create email_templates table
CREATE TABLE public.email_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES public.companies(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  subject TEXT NOT NULL,
  body TEXT NOT NULL,
  template_type TEXT NOT NULL, -- 'interview_invite', 'rejection', 'offer', etc.
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create notification_settings table
CREATE TABLE public.notification_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  email_notifications BOOLEAN DEFAULT true,
  interview_reminders BOOLEAN DEFAULT true,
  new_candidate_alerts BOOLEAN DEFAULT false,
  pipeline_updates BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(user_id)
);

-- Create user_preferences table
CREATE TABLE public.user_preferences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  theme TEXT DEFAULT 'light', -- 'light', 'dark'
  view_mode TEXT DEFAULT 'grid', -- 'grid', 'list'
  timezone TEXT DEFAULT 'UTC',
  language TEXT DEFAULT 'en',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(user_id)
);

-- Create approval_rules table
CREATE TABLE public.approval_rules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES public.companies(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  conditions JSONB, -- Store rule conditions as JSON
  actions JSONB, -- Store actions to take as JSON
  is_active BOOLEAN DEFAULT true,
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create pipeline_stages table
CREATE TABLE public.pipeline_stages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES public.companies(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  order_index INTEGER NOT NULL,
  color TEXT DEFAULT '#3B82F6',
  is_default BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create custom_fields table
CREATE TABLE public.custom_fields (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES public.companies(id) ON DELETE CASCADE NOT NULL,
  entity_type TEXT NOT NULL, -- 'candidate', 'job', 'interview'
  field_name TEXT NOT NULL,
  field_type TEXT NOT NULL, -- 'text', 'number', 'date', 'select', 'checkbox'
  field_options JSONB, -- For select fields, store options as JSON array
  is_required BOOLEAN DEFAULT false,
  display_order INTEGER DEFAULT 0,
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Add company_id to existing tables that need it
ALTER TABLE public.candidates ADD COLUMN company_id UUID REFERENCES public.companies(id) ON DELETE CASCADE;
ALTER TABLE public.jobs ADD COLUMN company_id UUID REFERENCES public.companies(id) ON DELETE CASCADE;
ALTER TABLE public.interviews ADD COLUMN company_id UUID REFERENCES public.companies(id) ON DELETE CASCADE;
ALTER TABLE public.applications ADD COLUMN company_id UUID REFERENCES public.companies(id) ON DELETE CASCADE;

-- Update profiles table to include company_id
ALTER TABLE public.profiles ADD COLUMN company_id UUID REFERENCES public.companies(id) ON DELETE SET NULL;

-- Enable RLS on all new tables
ALTER TABLE public.companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.email_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notification_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.approval_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pipeline_stages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.custom_fields ENABLE ROW LEVEL SECURITY;

-- Create security definer function to get user's company_id and role
CREATE OR REPLACE FUNCTION public.get_user_company_and_role(user_uuid UUID)
RETURNS TABLE(company_id UUID, role_name TEXT)
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
  SELECT ur.company_id, r.name as role_name
  FROM public.user_roles ur
  JOIN public.roles r ON ur.role_id = r.id
  WHERE ur.user_id = user_uuid;
$$;

-- RLS Policies for companies
CREATE POLICY "Users can view their own company" ON public.companies
  FOR SELECT USING (
    id IN (SELECT company_id FROM public.get_user_company_and_role(auth.uid()))
  );

CREATE POLICY "Admins can update their company" ON public.companies
  FOR UPDATE USING (
    id IN (SELECT company_id FROM public.get_user_company_and_role(auth.uid()) WHERE role_name = 'admin')
  );

-- RLS Policies for user_roles
CREATE POLICY "Users can view roles in their company" ON public.user_roles
  FOR SELECT USING (
    company_id IN (SELECT company_id FROM public.get_user_company_and_role(auth.uid()))
  );

CREATE POLICY "Admins can manage roles in their company" ON public.user_roles
  FOR ALL USING (
    company_id IN (SELECT company_id FROM public.get_user_company_and_role(auth.uid()) WHERE role_name = 'admin')
  );

-- RLS Policies for email_templates
CREATE POLICY "Users can view company email templates" ON public.email_templates
  FOR SELECT USING (
    company_id IN (SELECT company_id FROM public.get_user_company_and_role(auth.uid()))
  );

CREATE POLICY "Admins can manage company email templates" ON public.email_templates
  FOR ALL USING (
    company_id IN (SELECT company_id FROM public.get_user_company_and_role(auth.uid()) WHERE role_name IN ('admin', 'manager'))
  );

-- RLS Policies for notification_settings
CREATE POLICY "Users can manage their own notifications" ON public.notification_settings
  FOR ALL USING (user_id = auth.uid());

-- RLS Policies for user_preferences
CREATE POLICY "Users can manage their own preferences" ON public.user_preferences
  FOR ALL USING (user_id = auth.uid());

-- RLS Policies for approval_rules
CREATE POLICY "Users can view company approval rules" ON public.approval_rules
  FOR SELECT USING (
    company_id IN (SELECT company_id FROM public.get_user_company_and_role(auth.uid()))
  );

CREATE POLICY "Admins can manage company approval rules" ON public.approval_rules
  FOR ALL USING (
    company_id IN (SELECT company_id FROM public.get_user_company_and_role(auth.uid()) WHERE role_name IN ('admin', 'manager'))
  );

-- RLS Policies for pipeline_stages
CREATE POLICY "Users can view company pipeline stages" ON public.pipeline_stages
  FOR SELECT USING (
    company_id IN (SELECT company_id FROM public.get_user_company_and_role(auth.uid()))
  );

CREATE POLICY "Admins can manage company pipeline stages" ON public.pipeline_stages
  FOR ALL USING (
    company_id IN (SELECT company_id FROM public.get_user_company_and_role(auth.uid()) WHERE role_name IN ('admin', 'manager'))
  );

-- RLS Policies for custom_fields
CREATE POLICY "Users can view company custom fields" ON public.custom_fields
  FOR SELECT USING (
    company_id IN (SELECT company_id FROM public.get_user_company_and_role(auth.uid()))
  );

CREATE POLICY "Admins can manage company custom fields" ON public.custom_fields
  FOR ALL USING (
    company_id IN (SELECT company_id FROM public.get_user_company_and_role(auth.uid()) WHERE role_name IN ('admin', 'manager'))
  );

-- Update existing table RLS policies to include company_id filtering
-- Update candidates policies to include company filtering
CREATE POLICY "Users can view company candidates" ON public.candidates
  FOR SELECT USING (
    company_id IN (SELECT company_id FROM public.get_user_company_and_role(auth.uid()))
  );

CREATE POLICY "Users can manage company candidates" ON public.candidates
  FOR ALL USING (
    company_id IN (SELECT company_id FROM public.get_user_company_and_role(auth.uid()))
  );

-- Update jobs policies to include company filtering
CREATE POLICY "Users can view company jobs" ON public.jobs
  FOR SELECT USING (
    company_id IN (SELECT company_id FROM public.get_user_company_and_role(auth.uid()))
  );

CREATE POLICY "Users can manage company jobs" ON public.jobs
  FOR ALL USING (
    company_id IN (SELECT company_id FROM public.get_user_company_and_role(auth.uid()))
  );

-- Roles table policies (everyone can read roles for dropdown purposes)
CREATE POLICY "Everyone can view roles" ON public.roles FOR SELECT TO authenticated USING (true);

-- Function to create company and admin user during signup
CREATE OR REPLACE FUNCTION public.create_company_and_admin(
  p_user_id UUID,
  p_company_name TEXT,
  p_first_name TEXT DEFAULT '',
  p_last_name TEXT DEFAULT ''
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  company_uuid UUID;
  admin_role_id UUID;
BEGIN
  -- Create company
  INSERT INTO public.companies (name)
  VALUES (p_company_name)
  RETURNING id INTO company_uuid;
  
  -- Get admin role id
  SELECT id INTO admin_role_id FROM public.roles WHERE name = 'admin';
  
  -- Create user profile
  INSERT INTO public.profiles (id, first_name, last_name, company_id, user_type)
  VALUES (p_user_id, p_first_name, p_last_name, company_uuid, 'company')
  ON CONFLICT (id) DO UPDATE SET
    first_name = p_first_name,
    last_name = p_last_name,
    company_id = company_uuid,
    user_type = 'company';
  
  -- Assign admin role
  INSERT INTO public.user_roles (user_id, role_id, company_id)
  VALUES (p_user_id, admin_role_id, company_uuid);
  
  -- Create default notification settings
  INSERT INTO public.notification_settings (user_id)
  VALUES (p_user_id)
  ON CONFLICT (user_id) DO NOTHING;
  
  -- Create default user preferences
  INSERT INTO public.user_preferences (user_id)
  VALUES (p_user_id)
  ON CONFLICT (user_id) DO NOTHING;
  
  -- Create default pipeline stages
  INSERT INTO public.pipeline_stages (company_id, name, order_index, is_default) VALUES
    (company_uuid, 'Applied', 0, true),
    (company_uuid, 'Screening', 1, false),
    (company_uuid, 'Interview', 2, false),
    (company_uuid, 'Assessment', 3, false),
    (company_uuid, 'Offer', 4, false),
    (company_uuid, 'Hired', 5, false);
  
  RETURN company_uuid;
END;
$$;
