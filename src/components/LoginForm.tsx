"use client";

import { useActionState } from "react";
import { loginAction, type LoginActionState } from "@/app/actions/auth";
import { BookOpenCheck, Loader2, LogIn, AlertCircle } from "lucide-react";

const initialState: LoginActionState = {};

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(
    loginAction,
    initialState
  );

  return (
    <div className="paper-card relative w-full max-w-md overflow-hidden rounded-2xl">
      {/* 紙張頂部紅筆裝訂線 */}
      <div className="h-1.5 w-full bg-[#D9381E]" />

      {/* 左側筆記本邊線點綴 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 bottom-0 left-6 hidden w-px bg-[#D9381E]/15 sm:block"
      />

      <div className="px-6 py-8 sm:pr-9 sm:pl-11">
        <div className="mb-6 flex items-start justify-between gap-3">
          <div>
            <p className="font-score text-base tracking-wide text-[#D9381E]">
              Course Grade Sheet
            </p>
            <h1 className="font-hand mt-1 text-2xl font-bold tracking-tight text-[#262320] sm:text-3xl">
              課程成績查詢系統
            </h1>
            <p className="mt-1.5 text-sm text-[#665E55]">
              請輸入修課登記的姓名、信箱與學號登入檢視成績單。
            </p>
          </div>
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E4DDD0] bg-[#FAF7F0] text-[#D9381E]">
            <BookOpenCheck className="h-5 w-5" />
          </div>
        </div>

        <form action={formAction} className="space-y-4">
          <div>
            <label
              htmlFor="name"
              className="mb-1.5 block text-sm font-medium text-[#262320]"
            >
              姓名 <span className="text-[#D9381E]">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="例如：王小明"
              className="w-full rounded-lg border border-[#D8CFC0] bg-white px-3.5 py-2.5 text-sm text-[#262320] placeholder-[#A49B8F] transition focus:border-[#D9381E] focus:ring-2 focus:ring-[#D9381E]/15 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-medium text-[#262320]"
            >
              電子信箱 <span className="text-[#D9381E]">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="例如：student@gapp.nthu.edu.tw"
              className="w-full rounded-lg border border-[#D8CFC0] bg-white px-3.5 py-2.5 text-sm text-[#262320] placeholder-[#A49B8F] transition focus:border-[#D9381E] focus:ring-2 focus:ring-[#D9381E]/15 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="studentId"
              className="mb-1.5 block text-sm font-medium text-[#262320]"
            >
              學號 <span className="text-[#D9381E]">*</span>
            </label>
            <input
              id="studentId"
              name="studentId"
              type="text"
              required
              autoComplete="username"
              placeholder="例如：114012345"
              className="w-full rounded-lg border border-[#D8CFC0] bg-white px-3.5 py-2.5 text-sm text-[#262320] placeholder-[#A49B8F] transition focus:border-[#D9381E] focus:ring-2 focus:ring-[#D9381E]/15 focus:outline-none"
            />
          </div>

          {state.error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-lg border border-[#D9381E]/35 bg-[#FDF0ED] px-3.5 py-2.5 text-sm text-[#B32813]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D9381E]" />
              <span>{state.error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-[#262320] px-4 py-2.5 text-sm font-medium text-[#FAF9F6] shadow-sm transition hover:bg-[#3A3530] focus:ring-2 focus:ring-[#D9381E]/40 focus:outline-none disabled:cursor-not-allowed disabled:opacity-65"
          >
            {isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                驗證身分中...
              </>
            ) : (
              <>
                <LogIn className="h-4 w-4" />
                登入查詢個人成績
              </>
            )}
          </button>
        </form>

        <div className="mt-6 border-t border-dashed border-[#E4DDD0] pt-4 text-xs leading-relaxed text-[#7A7166]">
          <p>
            小提示：系統會自動去除前後空白、忽略姓名中間多餘空格，並以小寫比對信箱。若無法登入，請確認是否使用選課系統登記之信箱或於課堂洽詢老師。
          </p>
        </div>
      </div>
    </div>
  );
}
