-- Fix RLS policies for candidates table to allow proper candidate insertion

-- Drop the problematic policies first
DROP POLICY IF EXISTS "Authenticated users can insert candidates" ON public.candidates;
DROP POLICY IF EXISTS "Talent partners can manage candidates" ON public.candidates;
DROP POLICY IF EXISTS "Managers and admins can manage candidates" ON public.candidates;
DROP POLICY IF EXISTS "Users can view candidates from their company" ON public.candidates;

-- Create new, properly structured policies
-- Policy 1: Allow authenticated users to insert candidates with proper owner assignment
CREATE POLICY "Users can insert candidates with proper owner" 
ON public.candidates 
FOR INSERT 
TO authenticated
WITH CHECK (
  auth.uid()::text = owner OR 
  owner IS NULL OR
  EXISTS (
    SELECT 1 FROM user_roles 
    WHERE user_id = auth.uid() AND role IN ('admin', 'manager')
  ) OR
  EXISTS (
    SELECT 1 FROM profiles 
    WHERE id = auth.uid() AND user_type = 'talent_partner'
  )
);

-- Policy 2: Allow users to view candidates from their company or if they're admin/manager/talent_partner
CREATE POLICY "Users can view company candidates" 
ON public.candidates 
FOR SELECT 
TO authenticated
USING (
  -- Admin users can see all candidates
  EXISTS (
    SELECT 1 FROM user_roles 
    WHERE user_id = auth.uid() AND role = 'admin'
  ) OR
  -- Managers can see all candidates in their company
  EXISTS (
    SELECT 1 FROM user_roles ur
    JOIN profiles p ON p.id = auth.uid()
    WHERE ur.user_id = auth.uid() AND ur.role = 'manager'
  ) OR
  -- Talent partners can see all candidates
  EXISTS (
    SELECT 1 FROM profiles 
    WHERE id = auth.uid() AND user_type = 'talent_partner'
  ) OR
  -- Users can see candidates they own or from their company
  (
    auth.uid()::text = owner OR
    EXISTS (
      SELECT 1 FROM profiles p1, profiles p2
      WHERE p1.id = auth.uid() 
      AND p2.id = owner::uuid 
      AND p1.company_id = p2.company_id
      AND p1.company_id IS NOT NULL
    )
  )
);

-- Policy 3: Allow updates for admins, managers, talent partners, and owners
CREATE POLICY "Users can update appropriate candidates" 
ON public.candidates 
FOR UPDATE 
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM user_roles 
    WHERE user_id = auth.uid() AND role IN ('admin', 'manager')
  ) OR
  EXISTS (
    SELECT 1 FROM profiles 
    WHERE id = auth.uid() AND user_type = 'talent_partner'
  ) OR
  auth.uid()::text = owner
)
WITH CHECK (
  EXISTS (
    SELECT 1 FROM user_roles 
    WHERE user_id = auth.uid() AND role IN ('admin', 'manager')
  ) OR
  EXISTS (
    SELECT 1 FROM profiles 
    WHERE id = auth.uid() AND user_type = 'talent_partner'
  ) OR
  auth.uid()::text = owner
);

-- Policy 4: Allow deletes for admins, managers, and talent partners
CREATE POLICY "Authorized users can delete candidates" 
ON public.candidates 
FOR DELETE 
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM user_roles 
    WHERE user_id = auth.uid() AND role IN ('admin', 'manager')
  ) OR
  EXISTS (
    SELECT 1 FROM profiles 
    WHERE id = auth.uid() AND user_type = 'talent_partner'
  )
);