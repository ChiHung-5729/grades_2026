"use client";

import { useActionState } from "react";
import { loginAction, type LoginActionState } from "@/app/actions/auth";

const initialState: LoginActionState = {};

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(
    loginAction,
    initialState
  );

  return (
    <div className="paper-sheet w-full max-w-[440px] rounded-[3px] px-7 py-9 sm:px-10 sm:py-11">
      {/* 印刷表頭雙底線 */}
      <header className="border-b-2 border-[#22201D] pb-4">
        <p className="font-mono text-[11px] tracking-[0.14em] text-[#787065] uppercase">
          2026 Semester · Student Grade Inquiry
        </p>
        <h1 className="font-serif-title mt-2 text-[22px] leading-snug font-bold tracking-tight text-[#22201D] sm:text-2xl">
          2026跨領域媒材整合程式設計-成績查詢
        </h1>
      </header>
      <div className="mt-[3px] border-t border-[#22201D]/30" />

      <p className="mt-5 text-xs leading-relaxed text-[#676056]">
        請填入修課名單登記之姓名、信箱與學號，以檢視個人學期成績紀錄。
      </p>

      <form action={formAction} className="mt-6 space-y-5">
        <div>
          <label
            htmlFor="name"
            className="block text-xs font-medium tracking-wide text-[#433E38]"
          >
            姓名
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="請輸入姓名"
            className="mt-1.5 w-full rounded-[2px] border border-[#CFC8BA] bg-[#FFFEFC] px-3 py-2.5 text-sm text-[#22201D] placeholder-[#A8A094] transition focus:border-[#22201D] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-medium tracking-wide text-[#433E38]"
          >
            電子信箱
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="student@gapp.nthu.edu.tw"
            className="mt-1.5 w-full rounded-[2px] border border-[#CFC8BA] bg-[#FFFEFC] px-3 py-2.5 text-sm text-[#22201D] placeholder-[#A8A094] transition focus:border-[#22201D] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="studentId"
            className="block text-xs font-medium tracking-wide text-[#433E38]"
          >
            學號
          </label>
          <input
            id="studentId"
            name="studentId"
            type="text"
            required
            autoComplete="username"
            placeholder="請輸入學號"
            className="mt-1.5 w-full rounded-[2px] border border-[#CFC8BA] bg-[#FFFEFC] px-3 py-2.5 font-mono text-sm text-[#22201D] placeholder-[#A8A094] transition focus:border-[#22201D] focus:outline-none"
          />
        </div>

        {state.error && (
          <div
            role="alert"
            className="border-l-2 border-[#D9381E] bg-[#FCF3F0] px-3.5 py-2.5 text-xs leading-relaxed text-[#B52812]"
          >
            {state.error}
          </div>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="mt-2 w-full rounded-[2px] bg-[#22201D] px-4 py-2.5 text-sm font-medium tracking-wide text-[#FAF9F6] transition hover:bg-[#3A3631] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? "驗證資料中..." : "查閱成績單"}
        </button>
      </form>

      <p className="mt-6 border-t border-dashed border-[#DCD5C7] pt-4 text-[11px] leading-relaxed text-[#7E766B]">
        系統會自動忽略前後空白、姓名中間空格與信箱大小寫。如登入有問題，請於課堂時間直接洽詢老師。
      </p>
    </div>
  );
}
