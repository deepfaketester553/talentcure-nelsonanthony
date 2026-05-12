-- Allow users to insert candidates with themselves as owner
CREATE POLICY "Users can create candidates with themselves as owner" 
ON public.candidates 
FOR INSERT 
WITH CHECK (owner = auth.uid()::text);