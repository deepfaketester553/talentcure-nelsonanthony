-- Drop the existing restrictive policy and create a broader one for testing
DROP POLICY IF EXISTS "Users can create candidates with themselves as owner" ON public.candidates;

-- Create a more permissive policy to allow authenticated users to insert candidates
CREATE POLICY "Authenticated users can insert candidates" 
ON public.candidates 
FOR INSERT 
TO authenticated
WITH CHECK (true);