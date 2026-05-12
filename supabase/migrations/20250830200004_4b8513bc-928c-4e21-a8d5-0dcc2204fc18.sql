-- Fix API keys security vulnerability in integrations table
-- Remove the policy that allows all company users to view integrations
DROP POLICY IF EXISTS "Users can view company integrations" ON public.integrations;

-- Keep only admin access for viewing sensitive integration data  
-- The existing "Admins can manage integrations" policy already provides admin access
-- Add a more restrictive policy name for clarity
CREATE POLICY "Only admins can view sensitive integration data" 
ON public.integrations 
FOR SELECT 
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.user_roles 
    WHERE user_id = auth.uid() 
    AND role = 'admin'
  )
);