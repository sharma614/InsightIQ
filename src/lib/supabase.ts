import { createClient } from '@supabase/supabase-js'

// Initialize the Supabase client using environment variables
// These must be set in your .env file at the project root
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables. Check your .env file.')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Type definitions for Supabase database tables
export type Profile = {
  id: string
  email: string
  display_name: string | null
  avatar_url: string | null
  created_at: string
}

export type AnalyticsData = {
  id: string
  user_id: string
  metric: string
  value: number
  date: string
  created_at: string
}

export type Subscription = {
  id: string
  user_id: string
  stripe_customer_id: string | null
  plan: 'free' | 'pro'
  status: 'active' | 'canceled' | 'trialing'
  created_at: string
}
