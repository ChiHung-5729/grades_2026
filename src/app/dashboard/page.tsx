import { redirect } from "next/navigation";
import { LogOut, MessageSquareText, FileText, AlertCircle } from "lucide-react";
import { getSession } from "@/lib/session";
import { getSupabaseServerClient } from "@/lib/supabase";
import { buildGradeReport } from "@/lib/grading";
import { logoutAction } from "@/app/actions/auth";
import { GradeReportView } from "@/components/GradeReportView";
import { MessageBoard } from "@/components/MessageBoard";
import { RefreshButton } from "@/components/RefreshButton";
import type {
  MessageRecord,
  PublicMessage,
  StudentRecord,
} from "@/types/database";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function DashboardPage() {
  const session = await getSession();
  if (!session) {
    redirect("/");
  }

  let student: StudentRecord | null = null;
  let publicMessages: PublicMessage[] = [];
  let loadError: string | null = null;

  try {
    const supabase = getSupabaseServerClient();

    const [studentRes, messagesRes] = await Promise.all([
      supabase
        .from("students")
        .select("*")
        .eq("id", session.studentUuid)
        .maybeSingle(),
      supabase
        .from("messages")
        .select("id, student_id, display_name, content, teacher_reply, created_at")
        .eq("is_visible", true)
        .order("created_at", { ascending: false }),
    ]);

    if (studentRes.error) {
      console.error("Failed to fetch student:", studentRes.error);
      loadError = "無法讀取學生個人成績資料，請稍後重新整理。";
    } else if (!studentRes.data) {
      loadError = "查無此學生的修課資料，請點擊下方按鈕重新登入。";
    } else {
      student = studentRes.data as StudentRecord;
    }

    if (messagesRes.error) {
      console.error("Failed to fetch messages:", messagesRes.error);
    } else if (messagesRes.data) {
      const currentStudentId = (
        student?.student_id ?? session.studentId
      ).trim();

      // 過濾掉其他同學的真實 student_id，僅傳遞公開欄位與 is_mine 標記給前端
      publicMessages = (messagesRes.data as MessageRecord[]).map((row) => ({
        id: row.id,
        display_name: row.display_name,
        content: row.content,
        teacher_reply: row.teacher_reply ?? null,
        created_at: row.created_at,
        is_mine: (row.student_id ?? "").trim() === currentStudentId,
      }));
    }
  } catch (err) {
    console.error("Dashboard load error:", err);
    loadError = "伺服器連線設定異常，請確認 Supabase 環境變數是否正確。";
  }

  if (loadError || !student) {
    return (
      <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-4 py-12">
        <div className="paper-card w-full rounded-2xl p-8 text-center">
          <AlertCircle className="mx-auto h-10 w-10 text-[#D9381E]" />
          <h1 className="font-hand mt-3 text-xl font-bold text-[#262320]">
            資料載入失敗
          </h1>
          <p className="mt-2 text-sm text-[#665E55]">
            {loadError ?? "找不到您的學生紀錄，請重新登入。"}
          </p>
          <form action={logoutAction} className="mt-6">
            <button
              type="submit"
              className="rounded-lg bg-[#262320] px-5 py-2 text-sm font-medium text-[#FAF9F6] hover:bg-[#3A3530]"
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
      {/* 頂部導覽列（紙張眉頁風格） */}
      <header className="sticky top-0 z-30 border-b border-[#E4DDD0] bg-[#FAF9F6]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D9381E]/30 bg-[#FDF0ED] font-score text-xl font-bold text-[#D9381E]">
              A+
            </div>
            <div>
              <h1 className="font-hand text-base font-bold text-[#262320] sm:text-lg">
                課程成績查詢與互動留言板
              </h1>
              <p className="text-xs text-[#665E55]">
                {report.student.name} · 學號 {report.student.studentId}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <nav
              aria-label="頁面區塊導覽"
              className="hidden items-center gap-1 rounded-lg border border-[#E4DDD0] bg-[#FFFDF9] p-1 sm:flex"
            >
              <a
                href="#grade-report"
                className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium text-[#262320] transition hover:bg-[#F3EEE4]"
              >
                <FileText className="h-3.5 w-3.5 text-[#D9381E]" />
                個人成績單
              </a>
              <a
                href="#message-board"
                className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium text-[#262320] transition hover:bg-[#F3EEE4]"
              >
                <MessageSquareText className="h-3.5 w-3.5 text-[#D9381E]" />
                課程留言板 ({publicMessages.length})
              </a>
            </nav>

            <RefreshButton />

            <form action={logoutAction}>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8CFC0] bg-white px-3 py-1.5 text-xs font-medium text-[#4A433B] transition hover:border-[#D9381E]/50 hover:text-[#D9381E]"
              >
                <LogOut className="h-3.5 w-3.5" />
                登出
              </button>
            </form>
          </div>
        </div>
      </header>

      {/* 手機版快捷切換列 */}
      <div className="mx-auto max-w-5xl px-4 pt-4 sm:hidden">
        <div className="grid grid-cols-2 gap-2 rounded-xl border border-[#E4DDD0] bg-[#FFFDF9] p-1">
          <a
            href="#grade-report"
            className="flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-medium text-[#262320] hover:bg-[#F3EEE4]"
          >
            <FileText className="h-3.5 w-3.5 text-[#D9381E]" />
            個人成績單
          </a>
          <a
            href="#message-board"
            className="flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-medium text-[#262320] hover:bg-[#F3EEE4]"
          >
            <MessageSquareText className="h-3.5 w-3.5 text-[#D9381E]" />
            課程留言板 ({publicMessages.length})
          </a>
        </div>
      </div>

      {/* 主內容區 */}
      <main className="mx-auto mt-6 max-w-5xl space-y-12 px-4 sm:px-6">
        <GradeReportView report={report} />

        {/* 分隔虛線 */}
        <div className="relative py-2">
          <div className="border-t border-dashed border-[#D6CEC0]" />
        </div>

        <MessageBoard
          initialMessages={publicMessages}
          studentName={report.student.name}
        />
      </main>

      <footer className="mx-auto mt-14 max-w-5xl px-4 text-center text-xs text-[#8C8377] sm:px-6">
        所有成績數據皆由授課教師於課程資料庫即時維護，如有疑問歡迎透過上方留言板反映。
      </footer>
    </div>
  );
}
