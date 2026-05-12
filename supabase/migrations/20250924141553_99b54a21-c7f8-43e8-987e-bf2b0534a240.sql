-- Update trial period to 7 days and fix initialization function
-- First, update the profiles table to use 7-day trial
ALTER TABLE public.profiles ALTER COLUMN trial_expires_at SET DEFAULT (now() + '7 days'::interval);

-- Update existing initialization function to be more robust
CREATE OR REPLACE FUNCTION public.initialize_user_data()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
BEGIN
  -- Insert into profiles table with approved status for immediate access
  INSERT INTO public.profiles (id, first_name, last_name, company_name, user_type, approval_status, trial_expires_at)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data ->> 'first_name', ''),
    COALESCE(NEW.raw_user_meta_data ->> 'last_name', ''),
    COALESCE(NEW.raw_user_meta_data ->> 'company_name', ''),
    COALESCE(NEW.raw_user_meta_data ->> 'user_type', 'user'),
    'approved',
    now() + '7 days'::interval
  )
  ON CONFLICT (id) DO UPDATE SET
    first_name = COALESCE(NEW.raw_user_meta_data ->> 'first_name', public.profiles.first_name),
    last_name = COALESCE(NEW.raw_user_meta_data ->> 'last_name', public.profiles.last_name),
    company_name = COALESCE(NEW.raw_user_meta_data ->> 'company_name', public.profiles.company_name),
    approval_status = 'approved',
    trial_expires_at = now() + '7 days'::interval;
  
  -- Insert default role
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'user')
  ON CONFLICT (user_id) DO NOTHING;
  
  -- Give trial credits to new users
  INSERT INTO public.user_credits (user_id, credits)
  VALUES (NEW.id, 50)
  ON CONFLICT (user_id) DO UPDATE SET 
    credits = CASE 
      WHEN public.user_credits.credits = 0 THEN 50 
      ELSE public.user_credits.credits 
    END;
  
  -- Log the welcome credits transaction
  INSERT INTO public.credit_transactions (user_id, transaction_type, amount, description)
  VALUES (NEW.id, 'credit', 50, 'Welcome trial credits (7-day free trial)')
  ON CONFLICT DO NOTHING;
  
  RETURN NEW;
EXCEPTION
  WHEN OTHERS THEN
    -- Log the error but don't block user creation
    RAISE WARNING 'Error in initialize_user_data for user %: %', NEW.id, SQLERRM;
    RETURN NEW;
END;
$function$;

-- Create admin account function
CREATE OR REPLACE FUNCTION public.create_admin_account(admin_email text, admin_password text)
RETURNS json
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE
  admin_user_id UUID;
  result JSON;
BEGIN
  -- This function should only be called by super admins or during initial setup
  -- For now, we'll allow it to create the initial admin
  
  -- The user will need to be created through Supabase Auth first
  -- This function will just set up the admin privileges
  
  RETURN json_build_object(
    'success', true, 
    'message', 'Admin setup function created. User must register through normal flow first.'
  );
END;
$function$;

-- Create function to grant perpetual license
CREATE OR REPLACE FUNCTION public.grant_perpetual_license(user_email text)
RETURNS json
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE
  target_user_id UUID;
  result JSON;
BEGIN
  -- Find user by email from auth.users
  SELECT au.id INTO target_user_id
  FROM auth.users au
  WHERE au.email = user_email;
  
  IF target_user_id IS NULL THEN
    RETURN json_build_object('success', false, 'error', 'User not found');
  END IF;
  
  -- Update profile to have no trial expiry (perpetual license)
  UPDATE public.profiles 
  SET 
    trial_expires_at = NULL,  -- NULL means no expiry
    approval_status = 'approved',
    updated_at = now()
  WHERE id = target_user_id;
  
  -- Make user an admin
  INSERT INTO public.user_roles (user_id, role)
  VALUES (target_user_id, 'admin')
  ON CONFLICT (user_id) DO UPDATE SET role = 'admin';
  
  -- Add to admin users table
  INSERT INTO public.admin_users (user_id, email, is_super_admin)
  VALUES (target_user_id, user_email, true)
  ON CONFLICT (user_id) DO UPDATE SET is_super_admin = true;
  
  -- Give generous credits
  INSERT INTO public.user_credits (user_id, credits)
  VALUES (target_user_id, 10000)
  ON CONFLICT (user_id) DO UPDATE SET credits = 10000;
  
  -- Log the transaction
  INSERT INTO public.credit_transactions (user_id, transaction_type, amount, description)
  VALUES (target_user_id, 'credit', 10000, 'Perpetual license credits');
  
  RETURN json_build_object('success', true, 'message', 'Perpetual license granted successfully');
END;
$function$;