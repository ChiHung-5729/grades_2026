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
      <footer className="mt-8 text-center text-xs text-[#8C8377]">
        課程成績查詢與互動留言板系統 · 僅供修課同學個人查閱
      </footer>
    </main>
  );
}
