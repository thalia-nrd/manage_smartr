import { createClient } from '@supabase/supabase-js'

// review: ensure environment variables are set correctly

export const supabaseClient = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)
