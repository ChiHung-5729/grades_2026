"use client";

import { useEffect } from "react";
import { X, Award } from "lucide-react";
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#262320]/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="grade-scale-modal-title"
      onClick={onClose}
    >
      <div
        className="paper-card relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 頂部紅線 */}
        <div className="h-1.5 w-full shrink-0 bg-[#D9381E]" />

        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E4DDD0] px-5 py-4 sm:px-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#D9381E]">
              <Award className="h-4 w-4" />
              <span>NTHU Grading Scale</span>
            </div>
            <h2
              id="grade-scale-modal-title"
              className="font-hand mt-0.5 text-xl font-bold text-[#262320] sm:text-2xl"
            >
              清華大學等級制成績與百分制換算對照表
            </h2>
            <p className="mt-1 text-xs text-[#665E55]">
              您目前的學期總分為{" "}
              <strong className="font-semibold text-[#D9381E]">
                {formatScore(totalScore)} 分
              </strong>
              ，對應等第為{" "}
              <strong className="font-semibold text-[#D9381E]">
                {currentGrade}
              </strong>
              （已於下表標亮）。
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉換算對照表"
            className="rounded-lg p-1.5 text-[#665E55] transition hover:bg-[#F3EEE4] hover:text-[#262320]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Table Content */}
        <div className="overflow-y-auto px-5 py-4 sm:px-6">
          <div className="overflow-hidden rounded-xl border border-[#E4DDD0]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E4DDD0] bg-[#F6F2EA] text-xs font-semibold text-[#574F46]">
                  <th className="px-3 py-2.5 sm:px-4">等第</th>
                  <th className="px-3 py-2.5 sm:px-4">百分制分數區間</th>
                  <th className="px-3 py-2.5 text-center sm:px-4">積分</th>
                  <th className="px-3 py-2.5 text-center sm:px-4">轉換分數</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDE7DC] bg-white">
                {NTHU_GRADE_SCALE.map((row) => {
                  const isCurrent = row.grade === currentGrade;
                  return (
                    <tr
                      key={row.grade}
                      className={
                        isCurrent
                          ? "highlighter-row relative font-semibold text-[#262320] outline-2 -outline-offset-2 outline-[#D9381E]"
                          : "text-[#38332E] hover:bg-[#FAF8F3]"
                      }
                    >
                      <td className="px-3 py-2.5 sm:px-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`font-score text-lg leading-none font-bold ${
                              isCurrent ? "text-[#D9381E]" : "text-[#262320]"
                            }`}
                          >
                            {row.grade}
                          </span>
                          {row.note && (
                            <span className="rounded bg-[#F3EEE4] px-1.5 py-0.5 text-[11px] font-normal text-[#665E55]">
                              {row.note}
                            </span>
                          )}
                          {isCurrent && (
                            <span className="font-hand rounded-full border border-[#D9381E] bg-[#FDF0ED] px-2 py-0.5 text-xs font-bold text-[#D9381E]">
                              目前等第
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-3 py-2.5 text-xs sm:px-4 sm:text-sm">
                        {row.rangeLabel}
                      </td>
                      <td className="px-3 py-2.5 text-center font-mono text-xs sm:px-4 sm:text-sm">
                        {row.gpa}
                      </td>
                      <td className="px-3 py-2.5 text-center font-mono text-xs sm:px-4 sm:text-sm">
                        {row.convertedScore}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-[#7A7166]">
            註：總分含小數時依四捨五入對應等第區間；總分超過 100 分亦對應為 A+。
          </p>
        </div>

        {/* Modal Footer */}
        <div className="flex justify-end border-t border-[#E4DDD0] bg-[#FAF8F3] px-5 py-3 sm:px-6">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[#262320] px-4 py-2 text-sm font-medium text-[#FAF9F6] transition hover:bg-[#3A3530]"
          >
            關閉
          </button>
        </div>
      </div>
    </div>
  );
}
