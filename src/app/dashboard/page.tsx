import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { getSupabaseServerClient } from "@/lib/supabase";
import { buildGradeReport } from "@/lib/grading";
import { logoutAction } from "@/app/actions/auth";
import { GradeReportView } from "@/components/GradeReportView";
import { FeedbackSlip } from "@/components/FeedbackSlip";
import { RefreshButton } from "@/components/RefreshButton";
import type { StudentRecord } from "@/types/database";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function DashboardPage() {
  const session = await getSession();
  if (!session) {
    redirect("/");
  }

  let student: StudentRecord | null = null;
  let loadError: string | null = null;

  try {
    const supabase = getSupabaseServerClient();

    const { data, error } = await supabase
      .from("students")
      .select("*")
      .eq("id", session.studentUuid)
      .maybeSingle();

    if (error) {
      console.error("Failed to fetch student:", error);
      loadError = "無法讀取學生個人成績資料，請稍後重新整理。";
    } else if (!data) {
      loadError = "查無此學生的修課資料，請點擊下方按鈕重新登入。";
    } else {
      student = data as StudentRecord;
    }
  } catch (err) {
    console.error("Dashboard load error:", err);
    loadError = "伺服器連線設定異常，請確認 Supabase 環境變數是否正確。";
  }

  if (loadError || !student) {
    return (
      <main className="mx-auto flex min-h-screen max-w-lg flex-col items-center justify-center px-4 py-12">
        <div className="paper-sheet w-full rounded-[3px] p-8 text-center">
          <h1 className="font-serif-title text-lg font-bold text-[#22201D]">
            資料載入失敗
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-[#676056]">
            {loadError ?? "找不到您的學生紀錄，請重新登入。"}
          </p>
          <form action={logoutAction} className="mt-6">
            <button
              type="submit"
              className="rounded-[2px] bg-[#22201D] px-5 py-2 text-xs font-medium text-[#FAF9F6] hover:bg-[#3A3631]"
            >
              返回登入頁
            </button>
          </form>
        </div>
      </main>
    );
  }

  const report = buildGradeReport(student);

  return (
    <div className="min-h-screen pb-16">
      {/* 精簡書桌頂部操作條 */}
      <header className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4 pt-6 pb-4 sm:px-6">
        <div className="flex items-center gap-3 text-xs text-[#676056]">
          <span className="font-serif-title font-semibold text-[#22201D]">
            2026跨領域媒材整合程式設計-成績查詢
          </span>
          <span className="hidden text-[#C4BCB0] sm:inline">|</span>
          <a
            href="#course-feedback"
            className="hidden underline-offset-4 transition hover:text-[#22201D] hover:underline sm:inline"
          >
            前往匿名意見回饋
          </a>
        </div>

        <div className="flex items-center gap-4">
          <RefreshButton />
          <span className="text-[#CFC8BA]">·</span>
          <form action={logoutAction}>
            <button
              type="submit"
              className="text-xs text-[#5E574E] underline-offset-4 transition hover:text-[#D9381E] hover:underline"
            >
              登出
            </button>
          </form>
        </div>
      </header>

      {/* 主內容：單張印刷成績單 + 底部匿名回饋聯 */}
      <main className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6">
        <GradeReportView report={report} />
        <FeedbackSlip />
      </main>

      <footer className="mx-auto mt-12 max-w-4xl px-4 text-center text-[11px] text-[#857D72] sm:px-6">
        2026跨領域媒材整合程式設計-成績查詢 · 成績如有疑問請於課堂上直接向老師確認
      </footer>
    </div>
  );
}
