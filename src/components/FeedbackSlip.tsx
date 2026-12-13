"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import {
  submitFeedbackAction,
  type SubmitFeedbackState,
} from "@/app/actions/messages";
import { HandWavyUnderline } from "@/components/HandMarks";

const initialState: SubmitFeedbackState = {};

export function FeedbackSlip() {
  const [content, setContent] = useState("");
  const [showThankYou, setShowThankYou] = useState(false);
  const lastHandledRef = useRef<number | null>(null);

  const [state, formAction, isPending] = useActionState(
    submitFeedbackAction,
    initialState
  );

  useEffect(() => {
    if (
      state.success &&
      state.submittedAt &&
      state.submittedAt !== lastHandledRef.current
    ) {
      lastHandledRef.current = state.submittedAt;
      setContent("");
      setShowThankYou(true);
    }
  }, [state]);

  return (
    <section id="course-feedback" className="pt-2">
      {/* 虛線撕頁分隔線 */}
      <div className="mb-5 flex items-center gap-3 text-xs tracking-[0.2em] text-[#8E867B]">
        <div className="flex-1 border-t border-dashed border-[#C8C0B2]" />
        <span className="font-hand text-sm tracking-widest">✂ 意見回饋聯</span>
        <div className="flex-1 border-t border-dashed border-[#C8C0B2]" />
      </div>

      <div className="paper-sheet rounded-[3px] px-5 py-6 sm:px-8 sm:py-7">
        <div className="flex flex-col justify-between gap-2 border-b border-[#DCD5C7] pb-4 sm:flex-row sm:items-baseline">
          <div>
            <p className="font-mono text-xs tracking-[0.12em] text-[#7A7267] uppercase">
              Anonymous Course Feedback
            </p>
            <h2 className="font-serif-title mt-1 text-xl font-bold text-[#22201D] sm:text-2xl">
              匿名課程意見回饋
            </h2>
          </div>
          <span className="font-hand text-sm font-bold text-[#8A7E6E]">
            全程匿名 · 僅老師後台可見
          </span>
        </div>

        <div className="mt-4 space-y-1.5 text-sm leading-relaxed text-[#5E574E]">
          <p>
            歡迎針對本學期的課程內容、教學節奏、教材或實作方向留下想法與建議。送出後內容不會公開顯示，其他同學無法看到彼此的回饋。
          </p>
          <div className="pt-0.5">
            <p className="font-hand text-base font-bold text-[#B52812]">
              ※ 若對個人成績計算有任何疑問，請於課堂時間直接找老師確認。
            </p>
            <HandWavyUnderline className="h-1.5 w-40 opacity-70" />
          </div>
        </div>

        <form action={formAction} className="mt-5">
          <label htmlFor="feedback-content" className="sr-only">
            課程意見回饋內容
          </label>
          <textarea
            id="feedback-content"
            name="content"
            rows={4}
            maxLength={1000}
            required
            value={content}
            onChange={(e) => {
              setContent(e.target.value);
              if (showThankYou) setShowThankYou(false);
            }}
            placeholder="在橫線筆記紙上寫下對課程內容的想法、建議或希望補充的主題..."
            className="notebook-ruled font-hand w-full resize-y rounded-[2px] border border-[#CFC8BA] bg-[#FFFEFB] px-4 py-2 text-base leading-8 text-[#1F3552] placeholder-[#A8A094] transition focus:border-[#22201D] focus:outline-none"
          />

          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs text-[#8A8176]">
              {content.length} / 1000
            </span>

            <button
              type="submit"
              disabled={isPending || content.trim().length === 0}
              className="rounded-[2px] bg-[#22201D] px-6 py-2.5 text-sm font-medium tracking-wider text-[#FAF9F6] transition hover:bg-[#3A3631] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isPending ? "送出中..." : "送出匿名回饋"}
            </button>
          </div>

          {state.error && (
            <div
              role="alert"
              className="font-hand mt-3 border-l-2 border-[#D9381E] bg-[#FCF3F0] px-4 py-2.5 text-base text-[#B52812]"
            >
              {state.error}
            </div>
          )}

          {showThankYou && (
            <div
              role="status"
              className="mt-4 flex items-center gap-3 border border-dashed border-[#D9381E]/45 bg-[#FDF6F3] px-4 py-3 text-sm text-[#9C2A17]"
            >
              <span className="font-hand shrink-0 -rotate-3 rounded-sm border border-[#D9381E] px-2 py-0.5 text-sm font-bold text-[#D9381E]">
                已收件
              </span>
              <span className="font-hand text-base">
                已收到您的匿名課程意見回饋，謝謝分享！
              </span>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
