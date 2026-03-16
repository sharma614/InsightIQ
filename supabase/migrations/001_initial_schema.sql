-- Supabase Database Migration
-- Run this in your Supabase SQL Editor or via: supabase db push

-- ============================================================
-- 1. Profiles Table (auto-created from auth.users)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  display_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Row Level Security: users can only read/write their own profile
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- ============================================================
-- 2. Analytics Data Table
-- ============================================================
CREATE TABLE IF NOT EXISTS public.analytics_data (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  metric TEXT NOT NULL,        -- e.g., 'users', 'revenue', 'sessions'
  value NUMERIC NOT NULL,
  date DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for fast user + date range queries
CREATE INDEX IF NOT EXISTS analytics_data_user_date_idx ON public.analytics_data(user_id, date);

-- Row Level Security
ALTER TABLE public.analytics_data ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own analytics" ON public.analytics_data
  FOR ALL USING (auth.uid() = user_id);

-- ============================================================
-- 3. Subscriptions Table
-- ============================================================
CREATE TABLE IF NOT EXISTS public.subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  stripe_customer_id TEXT,
  plan TEXT NOT NULL DEFAULT 'free' CHECK (plan IN ('free', 'pro')),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'canceled', 'trialing')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Row Level Security
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own subscription" ON public.subscriptions
  FOR SELECT USING (auth.uid() = user_id);

-- Service role can update subscriptions (used by Stripe webhook Edge Function)
CREATE POLICY "Service role can manage subscriptions" ON public.subscriptions
  FOR ALL USING (auth.role() = 'service_role');

-- ============================================================
-- 4. Seed sample analytics data for testing (optional)
-- ============================================================
-- INSERT INTO public.analytics_data (user_id, metric, value, date)
-- VALUES
--   ('your-user-id-here', 'users', 1200, '2025-03-01'),
--   ('your-user-id-here', 'revenue', 4500, '2025-03-01');
