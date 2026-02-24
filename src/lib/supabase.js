import { createClient } from "@supabase/supabase-js";

// Vite requires 'import.meta.env' to access variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error(
    "Supabase credentials are missing! Check your .env file or build settings.",
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
