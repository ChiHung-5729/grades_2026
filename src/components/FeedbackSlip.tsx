"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import {
  submitFeedbackAction,
  type SubmitFeedbackState,
} from "@/app/actions/messages";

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
      <div className="mb-6 flex items-center gap-3 text-[11px] tracking-[0.2em] text-[#8E867B]">
        <div className="flex-1 border-t border-dashed border-[#C8C0B2]" />
        <span>意見回饋聯</span>
        <div className="flex-1 border-t border-dashed border-[#C8C0B2]" />
      </div>

      <div className="paper-sheet rounded-[3px] px-6 py-7 sm:px-11 sm:py-9">
        <div className="flex flex-col justify-between gap-2 border-b border-[#DCD5C7] pb-4 sm:flex-row sm:items-baseline">
          <div>
            <p className="font-mono text-[11px] tracking-[0.12em] text-[#7A7267] uppercase">
              Anonymous Course Feedback
            </p>
            <h2 className="font-serif-title mt-1 text-xl font-bold text-[#22201D]">
              匿名課程意見回饋
            </h2>
          </div>
          <span className="text-xs text-[#787065]">
            全程匿名送出 · 僅授課教師後台查閱
          </span>
        </div>

        <div className="mt-4 space-y-1 text-xs leading-relaxed text-[#5E574E]">
          <p>
            歡迎針對本學期的課程內容、教學節奏、教材或實作方向留下想法與建議。送出後內容不會公開顯示，其他同學無法看到彼此的回饋。
          </p>
          <p className="text-[#8C3B2B]">
            ※ 本表單僅供課程內容回饋；若對個人成績計算有任何疑問，請於課堂時間直接找老師確認。
          </p>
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
            placeholder="請寫下對課程內容的建議、心得或希望老師補充的主題..."
            className="notebook-ruled w-full resize-y rounded-[2px] border border-[#CFC8BA] bg-[#FFFEFB] px-4 py-2.5 text-sm leading-8 text-[#22201D] placeholder-[#A8A094] transition focus:border-[#22201D] focus:outline-none"
          />

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[11px] text-[#8A8176]">
              {content.length} / 1000
            </span>

            <button
              type="submit"
              disabled={isPending || content.trim().length === 0}
              className="rounded-[2px] bg-[#22201D] px-5 py-2 text-xs font-medium tracking-wider text-[#FAF9F6] transition hover:bg-[#3A3631] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isPending ? "送出中..." : "送出匿名回饋"}
            </button>
          </div>

          {state.error && (
            <div
              role="alert"
              className="mt-3 border-l-2 border-[#D9381E] bg-[#FCF3F0] px-3.5 py-2 text-xs text-[#B52812]"
            >
              {state.error}
            </div>
          )}

          {showThankYou && (
            <div
              role="status"
              className="mt-4 flex items-center justify-between border border-[#D9381E]/35 bg-[#FDF6F3] px-4 py-3 text-xs text-[#9C2A17]"
            >
              <span>
                <strong className="font-hand text-sm font-bold text-[#D9381E]">
                  已收到回饋，謝謝你！
                </strong>{" "}
                您的匿名意見已傳送至老師後台。
              </span>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
