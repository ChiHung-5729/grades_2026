import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { LoginForm } from "@/components/LoginForm";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const session = await getSession();
  if (session) {
    redirect("/dashboard");
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <LoginForm />
      <footer className="mt-7 text-center text-[11px] tracking-wide text-[#857D72]">
        2026跨領域媒材整合程式設計-成績查詢 · 僅供修課同學個人查閱
      </footer>
    </main>
  );
}
