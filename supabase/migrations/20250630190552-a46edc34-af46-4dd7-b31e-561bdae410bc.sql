
-- Create enum for user roles
CREATE TYPE public.user_role AS ENUM ('admin', 'manager', 'user');

-- Create user_roles table
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role user_role NOT NULL DEFAULT 'user',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(user_id)
);

-- Create credits table to track user credits
CREATE TABLE public.user_credits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  credits INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(user_id)
);

-- Create profile_unlocks table to track unlocked candidate profiles
CREATE TABLE public.profile_unlocks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  candidate_id UUID REFERENCES candidates(id) ON DELETE CASCADE NOT NULL,
  credits_spent INTEGER NOT NULL DEFAULT 5,
  unlocked_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(user_id, candidate_id)
);

-- Create credit_transactions table to log all credit activities
CREATE TABLE public.credit_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  transaction_type TEXT NOT NULL, -- 'debit', 'credit', 'unlock'
  amount INTEGER NOT NULL,
  description TEXT,
  candidate_id UUID REFERENCES candidates(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_credits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profile_unlocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.credit_transactions ENABLE ROW LEVEL SECURITY;

-- Create security definer function to check user roles
CREATE OR REPLACE FUNCTION public.get_user_role(user_uuid UUID)
RETURNS user_role
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
  SELECT role FROM public.user_roles WHERE user_id = user_uuid;
$$;

-- RLS Policies for user_roles
CREATE POLICY "Users can view their own role" ON public.user_roles
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage all roles" ON public.user_roles
  FOR ALL USING (public.get_user_role(auth.uid()) = 'admin');

-- RLS Policies for user_credits
CREATE POLICY "Users can view their own credits" ON public.user_credits
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own credits" ON public.user_credits
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "System can insert credits" ON public.user_credits
  FOR INSERT WITH CHECK (true);

-- RLS Policies for profile_unlocks
CREATE POLICY "Users can view their own unlocks" ON public.profile_unlocks
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own unlocks" ON public.profile_unlocks
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- RLS Policies for credit_transactions
CREATE POLICY "Users can view their own transactions" ON public.credit_transactions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "System can insert transactions" ON public.credit_transactions
  FOR INSERT WITH CHECK (true);

-- Function to initialize user credits when they sign up
CREATE OR REPLACE FUNCTION public.initialize_user_data()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  -- Insert default role
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'user');
  
  -- Insert initial credits (50 credits for new users)
  INSERT INTO public.user_credits (user_id, credits)
  VALUES (NEW.id, 50);
  
  -- Log initial credit transaction
  INSERT INTO public.credit_transactions (user_id, transaction_type, amount, description)
  VALUES (NEW.id, 'credit', 50, 'Welcome bonus credits');
  
  RETURN NEW;
END;
$$;

-- Trigger to initialize user data on signup
CREATE TRIGGER on_auth_user_created_init_data
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.initialize_user_data();

-- Function to unlock candidate profile
CREATE OR REPLACE FUNCTION public.unlock_candidate_profile(
  p_user_id UUID,
  p_candidate_id UUID,
  p_credits_cost INTEGER DEFAULT 5
)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  current_credits INTEGER;
  unlock_exists BOOLEAN;
BEGIN
  -- Check if already unlocked
  SELECT EXISTS(
    SELECT 1 FROM public.profile_unlocks 
    WHERE user_id = p_user_id AND candidate_id = p_candidate_id
  ) INTO unlock_exists;
  
  IF unlock_exists THEN
    RETURN TRUE; -- Already unlocked
  END IF;
  
  -- Get current credits
  SELECT credits INTO current_credits 
  FROM public.user_credits 
  WHERE user_id = p_user_id;
  
  -- Check if user has enough credits
  IF current_credits < p_credits_cost THEN
    RETURN FALSE; -- Insufficient credits
  END IF;
  
  -- Deduct credits
  UPDATE public.user_credits 
  SET credits = credits - p_credits_cost,
      updated_at = now()
  WHERE user_id = p_user_id;
  
  -- Create unlock record
  INSERT INTO public.profile_unlocks (user_id, candidate_id, credits_spent)
  VALUES (p_user_id, p_candidate_id, p_credits_cost);
  
  -- Log transaction
  INSERT INTO public.credit_transactions (user_id, transaction_type, amount, description, candidate_id)
  VALUES (p_user_id, 'debit', p_credits_cost, 'Profile unlock', p_candidate_id);
  
  RETURN TRUE;
END;
$$;
