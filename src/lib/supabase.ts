
import { createClient } from '@supabase/supabase-js';

// Check if environment variables are available
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Verify environment variables are available before creating client
if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables. Make sure to set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your Lovable project settings.');
}

export const supabase = createClient(
  supabaseUrl || '',  // Provide empty string as fallback to prevent immediate crash
  supabaseAnonKey || ''  // Provide empty string as fallback to prevent immediate crash
);
