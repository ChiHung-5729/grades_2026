"use client";

import { useActionState, useState } from "react";
import { loginAction, type LoginActionState } from "@/app/actions/auth";
import { HandWavyUnderline } from "@/components/HandMarks";

const initialState: LoginActionState = {};

export function LoginForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [studentId, setStudentId] = useState("");

  const [state, formAction, isPending] = useActionState(
    loginAction,
    initialState
  );

  return (
    <div className="paper-sheet relative w-full max-w-[468px] rounded-[3px] px-6 py-8 sm:px-10 sm:py-11">
      {/* 右上角淡淡紅筆手寫小標 */}
      <span
        aria-hidden="true"
        className="font-hand pointer-events-none absolute top-4 right-5 rotate-[5deg] text-sm font-bold text-[#D9381E]/85 sm:top-5 sm:right-6"
      >
        2026 學期成績單
      </span>

      {/* 印刷表頭雙底線 */}
      <header className="border-b-2 border-[#22201D] pb-4">
        <p className="font-mono text-xs tracking-[0.12em] text-[#787065] uppercase">
          2026 Semester · Grade Inquiry
        </p>
        <h1 className="font-serif-title mt-2 text-2xl leading-snug font-bold tracking-tight text-[#22201D] sm:text-[26px]">
          2026跨領域媒材整合程式設計-成績查詢
        </h1>
      </header>
      <div className="mt-[3px] border-t border-[#22201D]/30" />

      <p className="font-hand mt-5 text-base leading-relaxed text-[#5E574E]">
        請在下方底線填寫修課登記的姓名、信箱與學號，即可查閱個人成績紀錄。
      </p>

      {/* 仿紙本底線手寫填入表單（登入失敗時保留原輸入內容，方便直接修正） */}
      <form action={formAction} className="mt-6 space-y-5">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium tracking-wider text-[#5A534A]"
          >
            姓　名
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="例如：王小明"
            className="font-hand mt-1 w-full border-0 border-b border-[#B8B0A2] bg-transparent px-1 py-2 text-xl text-[#1F3552] placeholder-[#B0A79B] transition focus:border-[#D9381E] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium tracking-wider text-[#5A534A]"
          >
            電子信箱
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="student@gapp.nthu.edu.tw"
            className="font-hand mt-1 w-full border-0 border-b border-[#B8B0A2] bg-transparent px-1 py-2 text-lg text-[#1F3552] placeholder-[#B0A79B] transition focus:border-[#D9381E] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="studentId"
            className="block text-sm font-medium tracking-wider text-[#5A534A]"
          >
            學　號
          </label>
          <input
            id="studentId"
            name="studentId"
            type="text"
            required
            autoComplete="username"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            placeholder="例如：114012345"
            className="font-score mt-1 w-full border-0 border-b border-[#B8B0A2] bg-transparent px-1 py-1.5 text-2xl tracking-wide text-[#1F3552] placeholder-[#B0A79B] transition focus:border-[#D9381E] focus:outline-none"
          />
        </div>

        {state.error && (
          <div
            role="alert"
            className="font-hand border-l-2 border-[#D9381E] bg-[#FCF3F0] px-4 py-3 text-base leading-relaxed text-[#B52812]"
          >
            {state.error}
          </div>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="mt-3 w-full rounded-[2px] bg-[#22201D] px-4 py-3 text-base font-medium tracking-widest text-[#FAF9F6] transition hover:bg-[#3A3631] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? "核對修課名單中..." : "查閱成績單"}
        </button>
      </form>

      <div className="mt-6 border-t border-dashed border-[#DCD5C7] pt-4">
        <div className="inline-block">
          <span className="font-hand text-sm font-bold text-[#7A7267]">
            填寫小提醒
          </span>
          <HandWavyUnderline className="-mt-0.5 h-1.5 w-20" />
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-[#7E766B] sm:text-sm">
          系統會自動忽略前後空白、姓名中間空格與信箱大小寫。如登入有問題，請於課堂時間直接洽詢老師。
        </p>
      </div>
    </div>
  );
}
