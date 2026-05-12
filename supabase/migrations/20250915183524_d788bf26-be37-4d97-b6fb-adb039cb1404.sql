-- Fix security vulnerability: Restrict candidates table access to same company users only
-- Drop existing overly permissive policies
DROP POLICY IF EXISTS "Allow authenticated users to view candidates" ON public.candidates;
DROP POLICY IF EXISTS "Allow authenticated users to insert candidates" ON public.candidates;
DROP POLICY IF EXISTS "Allow authenticated users to update candidates" ON public.candidates;
DROP POLICY IF EXISTS "Allow authenticated users to delete candidates" ON public.candidates;

-- Create secure policies that restrict access to same company or owned candidates
CREATE POLICY "Users can view candidates from their company or owned by them"
ON public.candidates
FOR SELECT
USING (
  -- User owns the candidate
  auth.uid()::text = owner OR
  -- User is from same company as candidate owner
  EXISTS (
    SELECT 1 FROM profiles p1, profiles p2
    WHERE p1.id = auth.uid() 
    AND p2.id = owner::uuid
    AND p1.company_id = p2.company_id
    AND p1.company_id IS NOT NULL
  ) OR
  -- Admin override
  EXISTS (
    SELECT 1 FROM user_roles 
    WHERE user_id = auth.uid() AND role = 'admin'::user_role
  )
);

CREATE POLICY "Users can insert candidates for their company"
ON public.candidates
FOR INSERT
WITH CHECK (
  -- User is creating candidate for themselves
  auth.uid()::text = owner OR
  -- Admin override
  EXISTS (
    SELECT 1 FROM user_roles 
    WHERE user_id = auth.uid() AND role = 'admin'::user_role
  )
);

CREATE POLICY "Users can update candidates they own or company candidates"
ON public.candidates
FOR UPDATE
USING (
  -- User owns the candidate
  auth.uid()::text = owner OR
  -- User is from same company as candidate owner
  EXISTS (
    SELECT 1 FROM profiles p1, profiles p2
    WHERE p1.id = auth.uid() 
    AND p2.id = owner::uuid
    AND p1.company_id = p2.company_id
    AND p1.company_id IS NOT NULL
  ) OR
  -- Admin override
  EXISTS (
    SELECT 1 FROM user_roles 
    WHERE user_id = auth.uid() AND role = 'admin'::user_role
  )
)
WITH CHECK (
  -- User owns the candidate
  auth.uid()::text = owner OR
  -- Admin override
  EXISTS (
    SELECT 1 FROM user_roles 
    WHERE user_id = auth.uid() AND role = 'admin'::user_role
  )
);

CREATE POLICY "Users can delete candidates they own or admins can delete any"
ON public.candidates
FOR DELETE
USING (
  -- User owns the candidate
  auth.uid()::text = owner OR
  -- Admin override  
  EXISTS (
    SELECT 1 FROM user_roles 
    WHERE user_id = auth.uid() AND role = 'admin'::user_role
  )
);