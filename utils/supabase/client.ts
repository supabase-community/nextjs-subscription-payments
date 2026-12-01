import { createBrowserClient } from '@supabase/ssr';
import { Database } from '@/types_db';

// Create a Supabase client for client-side operations
export const createClient = () =>
  createBrowserClient<Database>(
    // Pass the Supabase URL and publishable key from the environment to the client
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
  );
