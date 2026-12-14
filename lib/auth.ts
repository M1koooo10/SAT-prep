import { createClient } from "@supabase/supabase-js";
let browserClient: ReturnType<typeof createClient> | undefined;
export function publicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL,
    key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  if (typeof window === 'undefined') return createClient(url,key);
  return browserClient ??= createClient(url,key);
}
export function bearer(header: string | null) {
  return header?.match(/^Bearer ([^\s]+)$/)?.[1] ?? null;
}
