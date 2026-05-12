-- Create function to add admin by email
CREATE OR REPLACE FUNCTION public.add_admin_by_email(
  admin_email TEXT,
  make_super_admin BOOLEAN DEFAULT FALSE
)
RETURNS JSON
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  target_user_id UUID;
  result JSON;
BEGIN
  -- Check if calling user is super admin
  IF NOT public.is_user_super_admin(auth.uid()) THEN
    RETURN json_build_object('success', false, 'error', 'Only super admins can add admin users');
  END IF;

  -- Find user by email
  SELECT id INTO target_user_id 
  FROM auth.users 
  WHERE email = admin_email;

  -- Check if user exists
  IF target_user_id IS NULL THEN
    RETURN json_build_object('success', false, 'error', 'User with this email does not exist');
  END IF;

  -- Insert into admin_users table
  INSERT INTO public.admin_users (user_id, email, is_super_admin, created_by)
  VALUES (target_user_id, admin_email, make_super_admin, auth.uid());

  RETURN json_build_object('success', true, 'message', 'Admin user added successfully');

EXCEPTION
  WHEN unique_violation THEN
    RETURN json_build_object('success', false, 'error', 'User is already an admin');
  WHEN OTHERS THEN
    RETURN json_build_object('success', false, 'error', 'Failed to add admin user');
END;
$$;