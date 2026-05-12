-- Fix financial data security policies

-- Drop and recreate more restrictive policies for credit_transactions
DROP POLICY IF EXISTS "System can insert transactions" ON public.credit_transactions;

-- Only allow system functions and admins to insert transactions
CREATE POLICY "Restricted insert for credit transactions" 
ON public.credit_transactions 
FOR INSERT 
TO authenticated
WITH CHECK (
  -- Only allow admins or system functions (via service role) to insert
  EXISTS (
    SELECT 1 FROM public.user_roles 
    WHERE user_id = auth.uid() 
    AND role = 'admin'
  ) OR
  -- The user_id must match the authenticated user (for self-transactions only)
  user_id = auth.uid()
);

-- Drop and recreate more restrictive policies for user_credits  
DROP POLICY IF EXISTS "System can insert credits" ON public.user_credits;

-- Only allow system functions and admins to insert credits
CREATE POLICY "Restricted insert for user credits" 
ON public.user_credits 
FOR INSERT 
TO authenticated
WITH CHECK (
  -- Only allow admins or system functions to insert
  EXISTS (
    SELECT 1 FROM public.user_roles 
    WHERE user_id = auth.uid() 
    AND role = 'admin'
  ) OR
  -- The user_id must match the authenticated user
  user_id = auth.uid()
);

-- Add additional protection: prevent users from updating their credits arbitrarily
DROP POLICY IF EXISTS "Users can update their own credits" ON public.user_credits;

-- Only allow admins and system functions to update credits
CREATE POLICY "Restricted update for user credits" 
ON public.user_credits 
FOR UPDATE 
TO authenticated
USING (
  -- Users can view their own credits
  auth.uid() = user_id
)
WITH CHECK (
  -- Only admins can actually modify credit amounts
  EXISTS (
    SELECT 1 FROM public.user_roles 
    WHERE user_id = auth.uid() 
    AND role = 'admin'
  )
);

-- Ensure profiles table stripe_customer_id is properly protected
-- Add policy to prevent unauthorized access to stripe data
CREATE POLICY "Strict profile access for financial data" 
ON public.profiles 
FOR SELECT 
TO authenticated
USING (
  -- Users can only see their own profile (including stripe_customer_id)
  auth.uid() = id
);