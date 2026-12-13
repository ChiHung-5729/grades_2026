"use client";

import { useEffect } from "react";
import { NTHU_GRADE_SCALE, formatScore } from "@/lib/grading";

interface GradeScaleModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentGrade: string;
  totalScore: number;
}

export function GradeScaleModal({
  isOpen,
  onClose,
  currentGrade,
  totalScore,
}: GradeScaleModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#22201D]/45 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="grade-scale-modal-title"
      onClick={onClose}
    >
      <div
        className="paper-sheet flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-[3px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b-2 border-[#22201D] px-6 py-5">
          <div>
            <p className="font-mono text-[11px] tracking-[0.12em] text-[#787065] uppercase">
              NTHU Grading Scale Reference
            </p>
            <h2
              id="grade-scale-modal-title"
              className="font-serif-title mt-1 text-lg font-bold text-[#22201D] sm:text-xl"
            >
              清華大學等級制成績與百分制換算對照表
            </h2>
            <p className="mt-1 text-xs text-[#676056]">
              目前總分{" "}
              <span className="font-mono font-semibold text-[#D9381E]">
                {formatScore(totalScore)}
              </span>{" "}
              分，對應等第{" "}
              <span className="font-score text-lg font-bold text-[#D9381E]">
                {currentGrade}
              </span>
              （已於下表標亮）。
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉視窗"
            className="px-2 py-1 text-xs text-[#676056] underline-offset-4 transition hover:text-[#22201D] hover:underline"
          >
            關閉 ✕
          </button>
        </div>

        {/* Table */}
        <div className="overflow-y-auto px-6 py-5">
          <table className="w-full border-collapse border border-[#D4CCC0] text-left text-sm">
            <thead>
              <tr className="border-b border-[#22201D]/60 bg-[#F2EEE5] text-xs font-medium text-[#4A443D]">
                <th className="border-r border-[#DCD5C7] px-3 py-2.5 sm:px-4">
                  等第
                </th>
                <th className="border-r border-[#DCD5C7] px-3 py-2.5 sm:px-4">
                  百分制分數區間
                </th>
                <th className="border-r border-[#DCD5C7] px-3 py-2.5 text-center sm:px-4">
                  積分
                </th>
                <th className="px-3 py-2.5 text-center sm:px-4">轉換分數</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E3DDD1] bg-[#FFFEFB]">
              {NTHU_GRADE_SCALE.map((row) => {
                const isCurrent = row.grade === currentGrade;
                return (
                  <tr
                    key={row.grade}
                    className={
                      isCurrent
                        ? "highlighter-row relative font-semibold text-[#22201D] outline-2 -outline-offset-2 outline-[#D9381E]"
                        : "text-[#38342F] hover:bg-[#FAF7F1]"
                    }
                  >
                    <td className="border-r border-[#E3DDD1] px-3 py-2 sm:px-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`font-score text-xl leading-none font-bold ${
                            isCurrent ? "text-[#D9381E]" : "text-[#22201D]"
                          }`}
                        >
                          {row.grade}
                        </span>
                        {row.note && (
                          <span className="text-[11px] font-normal text-[#787065]">
                            （{row.note}）
                          </span>
                        )}
                        {isCurrent && (
                          <span className="font-hand text-xs font-bold text-[#D9381E]">
                            ← 目前落點
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="border-r border-[#E3DDD1] px-3 py-2 text-xs sm:px-4 sm:text-sm">
                      {row.rangeLabel}
                    </td>
                    <td className="border-r border-[#E3DDD1] px-3 py-2 text-center font-mono text-xs sm:px-4 sm:text-sm">
                      {row.gpa}
                    </td>
                    <td className="px-3 py-2 text-center font-mono text-xs sm:px-4 sm:text-sm">
                      {row.convertedScore}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="mt-3 text-[11px] text-[#7E766B]">
            註：總分含小數時依四捨五入對應等第級距；超過 100 分亦對應為 A+。
          </p>
        </div>
      </div>
    </div>
  );
}
