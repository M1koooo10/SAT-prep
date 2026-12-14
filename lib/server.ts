import "server-only";
import { createClient } from "@supabase/supabase-js";
import { bearer } from "./auth";
export async function identify(request: Request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL,
    key = process.env.SUPABASE_SERVICE_ROLE_KEY,
    token = bearer(request.headers.get("authorization"));
  if (!token || !url || !key) return null;
  const db = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await db.auth.getUser(token);
  return !error && data.user ? { user: data.user, db } : null;
}
