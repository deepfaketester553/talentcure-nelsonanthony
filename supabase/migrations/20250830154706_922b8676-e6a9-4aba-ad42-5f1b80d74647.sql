-- Remove the dangerous universal access policy
DROP POLICY IF EXISTS "Enable all operations for all users" ON public.jobs;

-- Create proper role-based policies for jobs
-- Allow managers and admins to manage all jobs
CREATE POLICY "Managers and admins can manage jobs" 
ON public.jobs 
FOR ALL 
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.user_roles 
    WHERE user_id = auth.uid() 
    AND role IN ('admin', 'manager')
  )
)
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.user_roles 
    WHERE user_id = auth.uid() 
    AND role IN ('admin', 'manager')
  )
);

-- Allow job creators to update and delete their own jobs
CREATE POLICY "Users can manage their own jobs" 
ON public.jobs 
FOR ALL 
TO authenticated
USING (
  created_by = auth.uid()::text OR
  EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE id = auth.uid() 
    AND user_type = 'company'
  )
)
WITH CHECK (
  created_by = auth.uid()::text OR
  EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE id = auth.uid() 
    AND user_type = 'company'
  )
);

-- Update the existing insert policy to be more specific
DROP POLICY IF EXISTS "Company users can create jobs" ON public.jobs;

CREATE POLICY "Authenticated users can create jobs" 
ON public.jobs 
FOR INSERT 
TO authenticated
WITH CHECK (
  -- Set created_by to the current user
  created_by = auth.uid()::text AND
  -- Allow company users, managers, and admins to create jobs
  (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = auth.uid() 
      AND user_type = 'company'
    ) OR
    EXISTS (
      SELECT 1 FROM public.user_roles 
      WHERE user_id = auth.uid() 
      AND role IN ('admin', 'manager')
    )
  )
);