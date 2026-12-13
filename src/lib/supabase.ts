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

  const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY?.trim();

  if (!rawUrl || !supabaseSecretKey) {
    throw new Error(
      "缺少 Supabase 環境變數，請確認已設定 NEXT_PUBLIC_SUPABASE_URL 與 SUPABASE_SECRET_KEY。"
    );
  }

  // 防呆處理：若環境變數誤填包含 /rest/v1/ 等路徑，自動正規化為專案根網址
  let supabaseUrl = rawUrl;
  try {
    supabaseUrl = new URL(rawUrl).origin;
  } catch {
    throw new Error(
      "NEXT_PUBLIC_SUPABASE_URL 格式不正確，請填入完整的 Supabase 專案網址（例如 https://xxxx.supabase.co）。"
    );
  }

  cachedClient = createClient(supabaseUrl, supabaseSecretKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
    global: {
      fetch: (input, init) =>
        fetch(input, {
          ...init,
          cache: "no-store",
        }),
    },
  });

  return cachedClient;
}
