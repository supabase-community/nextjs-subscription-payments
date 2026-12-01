import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { Database } from '@/types_db';

// Create a Supabase client for server-side operations (Server Components, Server Actions, Route Handlers)
export const createClient = async () => {
  const cookieStore = await cookies();

  return createServerClient<Database>(
    // Pass the Supabase URL and publishable key from the environment to the client
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // The `setAll` method was called from a Server Component, which can't set cookies.
            // This can be ignored because the proxy refreshes user sessions.
          }
        }
      }
    }
  );
};
