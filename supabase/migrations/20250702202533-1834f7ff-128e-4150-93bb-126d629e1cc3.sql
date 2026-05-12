
-- Add company_id column to profiles table
ALTER TABLE public.profiles ADD COLUMN company_id UUID REFERENCES public.companies(id) ON DELETE SET NULL;

-- Update user_roles table to have proper foreign key relationships
ALTER TABLE public.user_roles DROP COLUMN IF EXISTS role;
ALTER TABLE public.user_roles ADD COLUMN role_id UUID REFERENCES public.roles(id) ON DELETE CASCADE;
ALTER TABLE public.user_roles ALTER COLUMN user_id SET NOT NULL;
ALTER TABLE public.user_roles ADD CONSTRAINT user_roles_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.profiles(id) ON DELETE CASCADE;

-- Add missing columns to notification_settings table
ALTER TABLE public.notification_settings ADD COLUMN IF NOT EXISTS email_notifications BOOLEAN DEFAULT true;
ALTER TABLE public.notification_settings ADD COLUMN IF NOT EXISTS pipeline_updates BOOLEAN DEFAULT true;
ALTER TABLE public.notification_settings ADD COLUMN IF NOT EXISTS interview_reminders BOOLEAN DEFAULT true;
ALTER TABLE public.notification_settings ADD COLUMN IF NOT EXISTS new_candidate_alerts BOOLEAN DEFAULT false;

-- Add foreign key constraint for notification_settings
ALTER TABLE public.notification_settings ADD CONSTRAINT notification_settings_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.profiles(id) ON DELETE CASCADE;

-- Update user_preferences to link to profiles
ALTER TABLE public.user_preferences ADD CONSTRAINT user_preferences_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.profiles(id) ON DELETE CASCADE;

-- Update the company creation function to work with the new schema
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
  
  -- Create user profile with company_id
  INSERT INTO public.profiles (id, first_name, last_name, company_id, user_type)
  VALUES (p_user_id, p_first_name, p_last_name, company_uuid, 'company')
  ON CONFLICT (id) DO UPDATE SET
    first_name = p_first_name,
    last_name = p_last_name,
    company_id = company_uuid,
    user_type = 'company';
  
  -- Assign admin role using role_id
  INSERT INTO public.user_roles (user_id, role_id, company_id)
  VALUES (p_user_id, admin_role_id, company_uuid)
  ON CONFLICT (user_id, company_id) DO UPDATE SET role_id = admin_role_id;
  
  -- Create default notification settings
  INSERT INTO public.notification_settings (user_id, email_notifications, pipeline_updates, interview_reminders, new_candidate_alerts)
  VALUES (p_user_id, true, true, true, false)
  ON CONFLICT (user_id) DO NOTHING;
  
  -- Create default user preferences
  INSERT INTO public.user_preferences (user_id, theme, view_mode, timezone, language)
  VALUES (p_user_id, 'light', 'grid', 'UTC', 'en')
  ON CONFLICT (user_id) DO NOTHING;
  
  -- Create default pipeline stages
  INSERT INTO public.pipeline_stages (company_id, name, order_index, color, is_default) VALUES
    (company_uuid, 'Applied', 0, '#3B82F6', true),
    (company_uuid, 'Screening', 1, '#8B5CF6', false),
    (company_uuid, 'Interview', 2, '#06B6D4', false),
    (company_uuid, 'Assessment', 3, '#10B981', false),
    (company_uuid, 'Offer', 4, '#F59E0B', false),
    (company_uuid, 'Hired', 5, '#EF4444', false);
  
  RETURN company_uuid;
END;
$$;

-- Update the user signup trigger to handle both company and regular users
CREATE OR REPLACE FUNCTION public.handle_company_user_signup()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  company_name_value TEXT;
  user_role_id UUID;
BEGIN
  -- Check if this is a company user signup (has company_name in metadata)
  company_name_value := NEW.raw_user_meta_data ->> 'company_name';
  
  IF company_name_value IS NOT NULL AND company_name_value != '' THEN
    -- Call the company creation function
    PERFORM public.create_company_and_admin(
      NEW.id,
      company_name_value,
      COALESCE(NEW.raw_user_meta_data ->> 'first_name', ''),
      COALESCE(NEW.raw_user_meta_data ->> 'last_name', '')
    );
  ELSE
    -- Regular user signup - just create profile and basic settings
    INSERT INTO public.profiles (id, first_name, last_name, user_type)
    VALUES (
      NEW.id,
      COALESCE(NEW.raw_user_meta_data ->> 'first_name', ''),
      COALESCE(NEW.raw_user_meta_data ->> 'last_name', ''),
      'user'
    )
    ON CONFLICT (id) DO UPDATE SET
      first_name = COALESCE(NEW.raw_user_meta_data ->> 'first_name', profiles.first_name),
      last_name = COALESCE(NEW.raw_user_meta_data ->> 'last_name', profiles.last_name);
    
    -- Get user role id and assign it
    SELECT id INTO user_role_id FROM public.roles WHERE name = 'user';
    INSERT INTO public.user_roles (user_id, role_id)
    VALUES (NEW.id, user_role_id)
    ON CONFLICT (user_id) DO NOTHING;
    
    -- Create default notification settings
    INSERT INTO public.notification_settings (user_id, email_notifications, pipeline_updates, interview_reminders, new_candidate_alerts)
    VALUES (NEW.id, true, true, true, false)
    ON CONFLICT (user_id) DO NOTHING;
    
    -- Create default user preferences
    INSERT INTO public.user_preferences (user_id, theme, view_mode, timezone, language)
    VALUES (NEW.id, 'light', 'grid', 'UTC', 'en')
    ON CONFLICT (user_id) DO NOTHING;
  END IF;
  
  RETURN NEW;
EXCEPTION
  WHEN OTHERS THEN
    RAISE WARNING 'Error in handle_company_user_signup: %', SQLERRM;
    RETURN NEW;
END;
$$;

-- Enable RLS on all relevant tables
ALTER TABLE public.companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notification_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pipeline_stages ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for companies
DROP POLICY IF EXISTS "Users can view their own company" ON public.companies;
CREATE POLICY "Users can view their own company" ON public.companies
  FOR SELECT USING (
    id IN (SELECT company_id FROM public.profiles WHERE id = auth.uid())
  );

DROP POLICY IF EXISTS "Admins can update their company" ON public.companies;
CREATE POLICY "Admins can update their company" ON public.companies
  FOR UPDATE USING (
    id IN (
      SELECT p.company_id 
      FROM public.profiles p
      JOIN public.user_roles ur ON ur.user_id = p.id
      JOIN public.roles r ON r.id = ur.role_id
      WHERE p.id = auth.uid() AND r.name = 'admin'
    )
  );

-- Create RLS policies for user_roles
DROP POLICY IF EXISTS "Users can view roles in their company" ON public.user_roles;
CREATE POLICY "Users can view roles in their company" ON public.user_roles
  FOR SELECT USING (
    company_id IN (SELECT company_id FROM public.profiles WHERE id = auth.uid())
    OR user_id = auth.uid()
  );

DROP POLICY IF EXISTS "Admins can manage roles in their company" ON public.user_roles;
CREATE POLICY "Admins can manage roles in their company" ON public.user_roles
  FOR ALL USING (
    company_id IN (
      SELECT p.company_id 
      FROM public.profiles p
      JOIN public.user_roles ur ON ur.user_id = p.id
      JOIN public.roles r ON r.id = ur.role_id
      WHERE p.id = auth.uid() AND r.name = 'admin'
    )
  );

-- RLS policies for roles (everyone can read for dropdown purposes)
DROP POLICY IF EXISTS "Everyone can view roles" ON public.roles;
CREATE POLICY "Everyone can view roles" ON public.roles FOR SELECT TO authenticated USING (true);

-- RLS policies for notification_settings
DROP POLICY IF EXISTS "Users can manage their own notifications" ON public.notification_settings;
CREATE POLICY "Users can manage their own notifications" ON public.notification_settings
  FOR ALL USING (user_id = auth.uid());

-- RLS policies for user_preferences
DROP POLICY IF EXISTS "Users can manage their own preferences" ON public.user_preferences;
CREATE POLICY "Users can manage their own preferences" ON public.user_preferences
  FOR ALL USING (user_id = auth.uid());

-- RLS policies for pipeline_stages
DROP POLICY IF EXISTS "Users can view company pipeline stages" ON public.pipeline_stages;
CREATE POLICY "Users can view company pipeline stages" ON public.pipeline_stages
  FOR SELECT USING (
    company_id IN (SELECT company_id FROM public.profiles WHERE id = auth.uid())
  );

DROP POLICY IF EXISTS "Admins can manage company pipeline stages" ON public.pipeline_stages;
CREATE POLICY "Admins can manage company pipeline stages" ON public.pipeline_stages
  FOR ALL USING (
    company_id IN (
      SELECT p.company_id 
      FROM public.profiles p
      JOIN public.user_roles ur ON ur.user_id = p.id
      JOIN public.roles r ON r.id = ur.role_id
      WHERE p.id = auth.uid() AND r.name IN ('admin', 'manager')
    )
  );
