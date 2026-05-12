
-- Remove approval requirement and add trial functionality
-- Update the user initialization function to give users immediate access with trial
CREATE OR REPLACE FUNCTION public.initialize_user_data()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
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
    'approved'  -- Changed from 'pending' to 'approved' for immediate access
  )
  ON CONFLICT (id) DO UPDATE SET
    first_name = COALESCE(NEW.raw_user_meta_data ->> 'first_name', public.profiles.first_name),
    last_name = COALESCE(NEW.raw_user_meta_data ->> 'last_name', public.profiles.last_name),
    company_name = COALESCE(NEW.raw_user_meta_data ->> 'company_name', public.profiles.company_name),
    approval_status = 'approved';  -- Ensure existing users are also approved
  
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

-- Add trial tracking fields to profiles table
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS trial_started_at TIMESTAMPTZ DEFAULT now(),
ADD COLUMN IF NOT EXISTS trial_expires_at TIMESTAMPTZ DEFAULT (now() + INTERVAL '14 days');

-- Update existing users to have trial dates if they don't already
UPDATE public.profiles 
SET 
  trial_started_at = COALESCE(trial_started_at, created_at),
  trial_expires_at = COALESCE(trial_expires_at, created_at + INTERVAL '14 days'),
  approval_status = 'approved'
WHERE approval_status = 'pending' OR trial_started_at IS NULL;
