
-- First, let's update the existing tables to properly link to companies
-- Update existing candidates to link to user's company (for existing data)
UPDATE public.candidates 
SET company_id = (
  SELECT p.company_id 
  FROM public.profiles p 
  WHERE p.id = auth.uid()
) 
WHERE company_id IS NULL;

-- Update existing jobs to link to user's company (for existing data)
UPDATE public.jobs 
SET company_id = (
  SELECT p.company_id 
  FROM public.profiles p 
  WHERE p.id = auth.uid()
) 
WHERE company_id IS NULL;

-- Update existing interviews to link to user's company (for existing data)
UPDATE public.interviews 
SET company_id = (
  SELECT p.company_id 
  FROM public.profiles p 
  WHERE p.id = auth.uid()
) 
WHERE company_id IS NULL;

-- Update existing applications to link to user's company (for existing data)
UPDATE public.applications 
SET company_id = (
  SELECT p.company_id 
  FROM public.profiles p 
  WHERE p.id = auth.uid()
) 
WHERE company_id IS NULL;

-- Drop old RLS policies that don't use company-based filtering
DROP POLICY IF EXISTS "Enable all operations for all users" ON public.candidates;
DROP POLICY IF EXISTS "Authenticated users can view candidates" ON public.candidates;
DROP POLICY IF EXISTS "Talent partners can manage candidates" ON public.candidates;

DROP POLICY IF EXISTS "Enable all operations for all users" ON public.jobs;
DROP POLICY IF EXISTS "Authenticated users can view jobs" ON public.jobs;
DROP POLICY IF EXISTS "Company users can create jobs" ON public.jobs;

DROP POLICY IF EXISTS "Enable all operations for all users" ON public.interviews;
DROP POLICY IF EXISTS "Enable all operations for all users" ON public.applications;

-- Create new company-based RLS policies using the security definer function
CREATE POLICY "Users can view company candidates" ON public.candidates
  FOR SELECT USING (
    company_id IN (SELECT company_id FROM public.get_user_company_and_role(auth.uid()))
  );

CREATE POLICY "Users can manage company candidates" ON public.candidates
  FOR ALL USING (
    company_id IN (SELECT company_id FROM public.get_user_company_and_role(auth.uid()))
  );

CREATE POLICY "Users can view company jobs" ON public.jobs
  FOR SELECT USING (
    company_id IN (SELECT company_id FROM public.get_user_company_and_role(auth.uid()))
  );

CREATE POLICY "Users can manage company jobs" ON public.jobs
  FOR ALL USING (
    company_id IN (SELECT company_id FROM public.get_user_company_and_role(auth.uid()))
  );

CREATE POLICY "Users can view company interviews" ON public.interviews
  FOR SELECT USING (
    company_id IN (SELECT company_id FROM public.get_user_company_and_role(auth.uid()))
  );

CREATE POLICY "Users can manage company interviews" ON public.interviews
  FOR ALL USING (
    company_id IN (SELECT company_id FROM public.get_user_company_and_role(auth.uid()))
  );

CREATE POLICY "Users can view company applications" ON public.applications
  FOR SELECT USING (
    company_id IN (SELECT company_id FROM public.get_user_company_and_role(auth.uid()))
  );

CREATE POLICY "Users can manage company applications" ON public.applications
  FOR ALL USING (
    company_id IN (SELECT company_id FROM public.get_user_company_and_role(auth.uid()))
  );

-- Update the Plan page signup process to use the company creation function
-- Create a trigger to automatically call create_company_and_admin when a user with company_name signs up
CREATE OR REPLACE FUNCTION public.handle_company_user_signup()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  company_name_value TEXT;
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
    
    -- Create default notification settings
    INSERT INTO public.notification_settings (user_id)
    VALUES (NEW.id)
    ON CONFLICT (user_id) DO NOTHING;
    
    -- Create default user preferences
    INSERT INTO public.user_preferences (user_id)
    VALUES (NEW.id)
    ON CONFLICT (user_id) DO NOTHING;
  END IF;
  
  RETURN NEW;
EXCEPTION
  WHEN OTHERS THEN
    RAISE WARNING 'Error in handle_company_user_signup: %', SQLERRM;
    RETURN NEW;
END;
$$;

-- Drop the old trigger if it exists and create the new one
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_company_user_signup();
