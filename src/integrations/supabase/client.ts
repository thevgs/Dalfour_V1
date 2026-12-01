import { createClient as createBrowserSupabaseClient } from "@/lib/supabase/client";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

/**
 * Lazy browser client — do not create at module load time.
 * Eager creation breaks Next.js prerender (e.g. /_not-found) when env is
 * evaluated during SSR of Providers/AuthProvider.
 */
let client: SupabaseClient<Database> | undefined;

function getClient() {
  if (!client) {
    client = createBrowserSupabaseClient();
  }
  return client;
}

export const supabase = new Proxy({} as SupabaseClient<Database>, {
  get(_target, prop) {
    const value = Reflect.get(getClient(), prop);
    return typeof value === "function" ? value.bind(getClient()) : value;
  },
});
