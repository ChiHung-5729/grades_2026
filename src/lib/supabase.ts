import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let cachedClient: SupabaseClient | null = null;

/**
 * 僅限於 Next.js Server Actions / Route Handlers / Server Components 呼叫。
 * 使用 SUPABASE_SECRET_KEY，嚴禁於瀏覽器端載入或暴露。
 */
export function getSupabaseServerClient(): SupabaseClient {
  if (typeof window !== "undefined") {
    throw new Error("getSupabaseServerClient 僅能在伺服器端使用。");
  }

  if (cachedClient) {
    return cachedClient;
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY;

  if (!supabaseUrl || !supabaseSecretKey) {
    throw new Error(
      "缺少 Supabase 環境變數，請確認已設定 NEXT_PUBLIC_SUPABASE_URL 與 SUPABASE_SECRET_KEY。"
    );
  }

  cachedClient = createClient(supabaseUrl, supabaseSecretKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });

  return cachedClient;
}
