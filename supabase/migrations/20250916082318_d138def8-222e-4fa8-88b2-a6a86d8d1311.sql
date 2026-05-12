-- Fix critical security issues

-- 1. Restrict roles table access to authenticated users only
DROP POLICY IF EXISTS "Everyone can view roles" ON public.roles;
CREATE POLICY "Authenticated users can view roles" 
ON public.roles 
FOR SELECT 
TO authenticated
USING (true);

-- 2. Create admin_users table for proper admin management instead of hardcoded emails
CREATE TABLE public.admin_users (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_by UUID REFERENCES auth.users(id),
  is_super_admin BOOLEAN DEFAULT false,
  UNIQUE(user_id),
  UNIQUE(email)
);

-- Enable RLS on admin_users table
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- Only super admins can manage admin users
CREATE POLICY "Super admins can manage admin users" 
ON public.admin_users 
FOR ALL 
USING (
  EXISTS (
    SELECT 1 FROM public.admin_users au 
    WHERE au.user_id = auth.uid() AND au.is_super_admin = true
  )
)
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.admin_users au 
    WHERE au.user_id = auth.uid() AND au.is_super_admin = true
  )
);

-- Users can view their own admin status
CREATE POLICY "Users can view own admin status" 
ON public.admin_users 
FOR SELECT 
USING (user_id = auth.uid());

-- 3. Create function to check if user is admin (secure)
CREATE OR REPLACE FUNCTION public.is_user_admin(check_user_id UUID DEFAULT auth.uid())
RETURNS BOOLEAN
LANGUAGE SQL
STABLE SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1 
    FROM public.admin_users 
    WHERE user_id = check_user_id
  );
$$;

-- 4. Create function to check if user is super admin (secure) 
CREATE OR REPLACE FUNCTION public.is_user_super_admin(check_user_id UUID DEFAULT auth.uid())
RETURNS BOOLEAN
LANGUAGE SQL
STABLE SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1 
    FROM public.admin_users 
    WHERE user_id = check_user_id AND is_super_admin = true
  );
$$;

-- 5. Insert the hardcoded super admins into the new table
INSERT INTO public.admin_users (user_id, email, is_super_admin)
SELECT 
  au.id as user_id,
  au.email,
  true as is_super_admin
FROM auth.users au
WHERE au.email IN ('nelson4anthony@gmail.com', 'nelson-anthony@outlook.com')
ON CONFLICT (email) DO NOTHING;

-- 6. Update existing database functions to use proper search path
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.initialize_user_settings()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
BEGIN
  -- Insert default user preferences
  INSERT INTO public.user_preferences (user_id) 
  VALUES (NEW.id)
  ON CONFLICT (user_id) DO NOTHING;
  
  -- Insert default notification settings
  INSERT INTO public.notification_settings (user_id)
  VALUES (NEW.id)
  ON CONFLICT (user_id) DO NOTHING;
  
  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.add_candidate_to_job(p_candidate_id uuid, p_job_id uuid, p_status text DEFAULT 'applied'::text)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
DECLARE
  application_id UUID;
BEGIN
  -- Check if application already exists
  SELECT id INTO application_id
  FROM public.applications 
  WHERE candidate_id = p_candidate_id AND job_id = p_job_id;
  
  -- If not exists, create new application
  IF application_id IS NULL THEN
    INSERT INTO public.applications (candidate_id, job_id, status, applied_at)
    VALUES (p_candidate_id, p_job_id, p_status, NOW())
    RETURNING id INTO application_id;
  END IF;
  
  RETURN application_id;
END;
$function$;

CREATE OR REPLACE FUNCTION public.get_user_role(user_uuid uuid)
RETURNS user_role
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path = ''
AS $function$
  SELECT role FROM public.user_roles WHERE user_id = user_uuid;
$function$;

-- 7. Update approve_user function to use new admin system
CREATE OR REPLACE FUNCTION public.approve_user(user_uuid uuid)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
BEGIN
  -- Check if the calling user is an admin using the new system
  IF NOT public.is_user_admin(auth.uid()) THEN
    RAISE EXCEPTION 'Only admins can approve users';
  END IF;

  -- Update user status to approved
  UPDATE public.profiles 
  SET approval_status = 'approved', updated_at = now()
  WHERE id = user_uuid;

  -- Give welcome credits to newly approved user
  INSERT INTO public.user_credits (user_id, credits)
  VALUES (user_uuid, 50)
  ON CONFLICT (user_id) DO UPDATE SET credits = public.user_credits.credits + 50;

  -- Log credit transaction
  INSERT INTO public.credit_transactions (user_id, transaction_type, amount, description)
  VALUES (user_uuid, 'credit', 50, 'Welcome bonus credits (approved user)');

  RETURN true;
END;
$function$;

CREATE OR REPLACE FUNCTION public.unlock_candidate_profile(p_user_id uuid, p_candidate_id uuid, p_credits_cost integer DEFAULT 5)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
DECLARE
  current_credits INTEGER;
  unlock_exists BOOLEAN;
BEGIN
  -- Check if already unlocked
  SELECT EXISTS(
    SELECT 1 FROM public.profile_unlocks 
    WHERE user_id = p_user_id AND candidate_id = p_candidate_id
  ) INTO unlock_exists;
  
  IF unlock_exists THEN
    RETURN TRUE; -- Already unlocked
  END IF;
  
  -- Get current credits
  SELECT credits INTO current_credits 
  FROM public.user_credits 
  WHERE user_id = p_user_id;
  
  -- Check if user has enough credits
  IF current_credits < p_credits_cost THEN
    RETURN FALSE; -- Insufficient credits
  END IF;
  
  -- Deduct credits
  UPDATE public.user_credits 
  SET credits = credits - p_credits_cost,
      updated_at = now()
  WHERE user_id = p_user_id;
  
  -- Create unlock record
  INSERT INTO public.profile_unlocks (user_id, candidate_id, credits_spent)
  VALUES (p_user_id, p_candidate_id, p_credits_cost);
  
  -- Log transaction
  INSERT INTO public.credit_transactions (user_id, transaction_type, amount, description, candidate_id)
  VALUES (p_user_id, 'debit', p_credits_cost, 'Profile unlock', p_candidate_id);
  
  RETURN TRUE;
END;
$function$;

CREATE OR REPLACE FUNCTION public.initialize_user_data()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
BEGIN
  -- Insert into profiles table with approved status for immediate access
  INSERT INTO public.profiles (id, first_name, last_name, company_name, user_type, approval_status)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data ->> 'first_name', ''),
    COALESCE(NEW.raw_user_meta_data ->> 'last_name', ''),
    COALESCE(NEW.raw_user_meta_data ->> 'company_name', ''),
    COALESCE(NEW.raw_user_meta_data ->> 'user_type', 'user'),
    'approved'
  )
  ON CONFLICT (id) DO UPDATE SET
    first_name = COALESCE(NEW.raw_user_meta_data ->> 'first_name', public.profiles.first_name),
    last_name = COALESCE(NEW.raw_user_meta_data ->> 'last_name', public.profiles.last_name),
    company_name = COALESCE(NEW.raw_user_meta_data ->> 'company_name', public.profiles.company_name),
    approval_status = 'approved';
  
  -- Insert default role
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'user')
  ON CONFLICT (user_id) DO NOTHING;
  
  -- Give all new users 50 trial credits immediately
  INSERT INTO public.user_credits (user_id, credits)
  VALUES (NEW.id, 50)
  ON CONFLICT (user_id) DO UPDATE SET credits = public.user_credits.credits + CASE 
    WHEN public.user_credits.credits = 0 THEN 50 
    ELSE 0 
  END;
  
  -- Log the welcome credits transaction
  INSERT INTO public.credit_transactions (user_id, transaction_type, amount, description)
  VALUES (NEW.id, 'credit', 50, 'Welcome trial credits (14-day free trial)')
  ON CONFLICT DO NOTHING;
  
  RETURN NEW;
EXCEPTION
  WHEN OTHERS THEN
    RAISE WARNING 'Error in initialize_user_data: %', SQLERRM;
    RETURN NEW;
END;
$function$;