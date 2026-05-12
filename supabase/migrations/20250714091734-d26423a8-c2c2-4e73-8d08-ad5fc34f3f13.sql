
-- Update the existing whitelisted users to be super admins
UPDATE public.user_roles 
SET role = 'admin' 
WHERE user_id IN (
  SELECT auth.users.id 
  FROM auth.users 
  WHERE email IN ('nelson4anthony@gmail.com', 'nelson-anthony@outlook.com')
);

-- If the users don't have roles yet, insert them as admins
INSERT INTO public.user_roles (user_id, role)
SELECT auth.users.id, 'admin'::user_role
FROM auth.users 
WHERE email IN ('nelson4anthony@gmail.com', 'nelson-anthony@outlook.com')
AND auth.users.id NOT IN (SELECT user_id FROM public.user_roles);

-- Update their approval status to approved if not already
UPDATE public.profiles 
SET approval_status = 'approved'
WHERE id IN (
  SELECT auth.users.id 
  FROM auth.users 
  WHERE email IN ('nelson4anthony@gmail.com', 'nelson-anthony@outlook.com')
);
