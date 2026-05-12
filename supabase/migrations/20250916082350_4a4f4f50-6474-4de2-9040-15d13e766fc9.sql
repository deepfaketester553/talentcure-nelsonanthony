-- Fix critical security issues (corrected approach)

-- 1. Create admin_users table for proper admin management instead of hardcoded emails
CREATE TABLE IF NOT EXISTS public.admin_users (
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

-- 2. Create secure functions to check admin status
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

-- 3. Insert the hardcoded super admins into the new table
INSERT INTO public.admin_users (user_id, email, is_super_admin)
SELECT 
  au.id as user_id,
  au.email,
  true as is_super_admin
FROM auth.users au
WHERE au.email IN ('nelson4anthony@gmail.com', 'nelson-anthony@outlook.com')
ON CONFLICT (email) DO NOTHING;

-- 4. Update approve_user function to use new admin system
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