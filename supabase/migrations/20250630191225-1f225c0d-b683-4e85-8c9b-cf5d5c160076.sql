
-- First, let's drop the old trigger and function that's causing conflicts
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP FUNCTION IF EXISTS public.handle_new_user();

-- Make user_type nullable in profiles table to prevent the constraint error
ALTER TABLE public.profiles ALTER COLUMN user_type DROP NOT NULL;

-- Update the initialize_user_data function to also handle profiles table
CREATE OR REPLACE FUNCTION public.initialize_user_data()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  -- Insert into profiles table if it exists
  INSERT INTO public.profiles (id, first_name, last_name, user_type)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data ->> 'first_name',
    NEW.raw_user_meta_data ->> 'last_name',
    COALESCE(NEW.raw_user_meta_data ->> 'user_type', NEW.raw_user_meta_data ->> 'role', 'user')
  )
  ON CONFLICT (id) DO NOTHING;
  
  -- Insert default role
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'user')
  ON CONFLICT (user_id) DO NOTHING;
  
  -- Insert initial credits (50 credits for new users)
  INSERT INTO public.user_credits (user_id, credits)
  VALUES (NEW.id, 50)
  ON CONFLICT (user_id) DO NOTHING;
  
  -- Log initial credit transaction
  INSERT INTO public.credit_transactions (user_id, transaction_type, amount, description)
  VALUES (NEW.id, 'credit', 50, 'Welcome bonus credits');
  
  RETURN NEW;
END;
$$;

-- Ensure the trigger is properly set up
DROP TRIGGER IF EXISTS on_auth_user_created_init_data ON auth.users;
CREATE TRIGGER on_auth_user_created_init_data
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.initialize_user_data();
