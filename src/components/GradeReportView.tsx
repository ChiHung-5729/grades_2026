"use client";

import React, { useState } from "react";
import { formatScore, type GradeReport } from "@/lib/grading";
import { RedPenCircle } from "@/components/RedPenCircle";
import { GradeScaleModal } from "@/components/GradeScaleModal";
import {
  HandCheckMark,
  HandCurvedArrow,
  HandDoubleUnderline,
  HandRedCross,
  HandRedSlash,
  HandRedStar,
  HandWavyUnderline,
} from "@/components/HandMarks";

interface GradeReportViewProps {
  report: GradeReport;
  footerSlot?: React.ReactNode;
}

function getTeacherMarginRemark(totalScore: number): string | null {
  if (totalScore <= 0) return null;
  if (totalScore >= 90) return "Very good!";
  if (totalScore >= 80) return "表現很棒!";
  if (totalScore >= 70) return "穩定進步中";
  if (totalScore >= 60) return "再多衝一點!";
  return "課堂記得聊聊";
}

export function GradeReportView({ report, footerSlot }: GradeReportViewProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    attendance,
    homework,
    midterm,
    final,
    bonusPoints,
    bonusNote,
    totalScore,
    letterGrade,
  } = report;

  const teacherRemark = getTeacherMarginRemark(totalScore);
  const isPerfectAttendance =
    !attendance.isZeroed &&
    attendance.absentCount === 0 &&
    attendance.attendedCount > 0;

  const summaryRows = [
    {
      label: "01 出席紀錄",
      value: `${attendance.score}`,
      max: "/ 15",
      highlight: attendance.isZeroed,
    },
    {
      label: "02 五次小作業",
      value: formatScore(homework.countedTotal),
      max: "/ 40",
      highlight: false,
    },
    {
      label: "03 期中評量",
      value: formatScore(midterm),
      max: "/ 20",
      highlight: false,
    },
    {
      label: "03 期末評量",
      value: formatScore(final),
      max: "/ 20",
      highlight: false,
    },
    {
      label: "04 額外加分",
      value: `+${formatScore(bonusPoints)}`,
      max: "分",
      highlight: bonusPoints > 0,
    },
  ];

  return (
    <div
      id="grade-report"
      className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-7"
    >
      {/* ── 左欄：固定總評卷宗卡（印刷表頭 × 學生藍黑手寫填名 × 老師紅筆批改） ── */}
      <aside className="lg:sticky lg:top-6 lg:col-span-4">
        <div className="paper-sheet relative flex overflow-hidden rounded-[3px]">
          {/* 最左側直排中文書脊邊欄 */}
          <div
            aria-hidden="true"
            className="hidden w-9 shrink-0 flex-col items-center justify-between border-r border-[#DCD5C7] bg-[#F4F0E7] py-6 sm:flex"
          >
            <span className="font-mono text-[10px] tracking-widest text-[#8C8377]">
              26
            </span>
            <span className="vertical-colophon font-serif-title text-[11px] font-medium text-[#6C645A]">
              跨領域媒材整合程式設計
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#D9381E]/75" />
          </div>

          {/* 卷宗主內容 */}
          <div className="flex-1 px-6 py-7">
            {/* 學生手寫填入欄（仿考卷/成績單姓名底線） */}
            <div className="border-b-2 border-[#22201D] pb-4">
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#7A7267] uppercase">
                Student Dossier · 2026
              </p>

              <div className="mt-3 space-y-2.5">
                <div className="flex items-baseline gap-2.5">
                  <span className="shrink-0 text-xs text-[#7A7267]">姓　名</span>
                  <span className="font-hand flex-1 border-b border-[#B8B0A2] pb-0.5 text-2xl leading-tight font-bold text-[#1F3552]">
                    {report.student.name}
                  </span>
                </div>

                <div className="flex items-baseline gap-2.5">
                  <span className="shrink-0 text-xs text-[#7A7267]">學　號</span>
                  <span className="font-score flex-1 border-b border-[#CFC8BA] pb-0.5 text-xl leading-none font-semibold tracking-wide text-[#1F3552]">
                    {report.student.studentId}
                  </span>
                </div>

                <p className="truncate pt-0.5 font-mono text-[11px] text-[#857D72]">
                  {report.student.email}
                </p>
              </div>
            </div>
            <div className="mt-[3px] border-t border-[#22201D]/30" />

            {/* 老師手繪紅筆總分圈選 + 手寫旁註 */}
            <div className="relative flex flex-col items-center py-6">
              {teacherRemark && (
                <span className="font-hand pointer-events-none absolute top-3 right-0 rotate-[7deg] text-sm font-bold text-[#D9381E]/90">
                  {teacherRemark}
                </span>
              )}

              <RedPenCircle className="min-w-[188px]">
                <span className="font-hand text-xs font-bold tracking-widest text-[#D9381E]">
                  目前學期總分
                </span>
                <div className="mt-0.5 flex items-baseline gap-2">
                  <span className="font-score text-5xl leading-none font-bold text-[#D9381E]">
                    {formatScore(totalScore)}
                  </span>
                  <span className="font-score text-3xl leading-none font-bold text-[#B82914]">
                    {letterGrade.grade}
                  </span>
                </div>
                <span className="mt-1 font-mono text-[11px] text-[#7D6C62]">
                  GPA {letterGrade.gpa} · 換算 {letterGrade.convertedScore}
                </span>
              </RedPenCircle>

              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="font-hand mt-2.5 text-sm font-bold text-[#B82914] underline decoration-[#D9381E]/50 decoration-wavy underline-offset-4 transition hover:text-[#D9381E]"
              >
                查看等級制換算對照表 ↗
              </button>
            </div>

            {/* 書籍目錄式點線配分速覽（數字採手寫分數體） */}
            <div className="border-t border-[#DCD5C7] pt-4">
              <p className="mb-2.5 font-mono text-[10px] tracking-[0.14em] text-[#8A8176] uppercase">
                Score Breakdown
              </p>
              <ul className="space-y-2 text-xs">
                {summaryRows.map((row) => (
                  <li key={row.label} className="flex items-baseline gap-2">
                    <span className="shrink-0 text-[#575047]">{row.label}</span>
                    <span className="flex-1 border-b border-dotted border-[#CFC8BA]" />
                    <span className="shrink-0">
                      <strong
                        className={`font-score text-xl leading-none font-bold ${
                          row.highlight ? "text-[#D9381E]" : "text-[#1F3552]"
                        }`}
                      >
                        {row.value}
                      </strong>{" "}
                      <span className="font-mono text-[11px] text-[#8A8176]">
                        {row.max}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </aside>

      {/* ── 右欄：不對稱編輯式成績展頁（印刷紙格 × 手寫批改痕跡） ── */}
      <div className="space-y-6 lg:col-span-8">
        {/* 01 出席紀錄（全寬點名卡） */}
        <section className="paper-sheet rounded-[3px] px-6 py-6 sm:px-8 sm:py-7">
          <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#DCD5C7] pb-3.5">
            <div>
              <span className="font-mono text-xs text-[#8C8377]">01</span>
              <h3 className="font-serif-title ml-2 inline text-lg font-bold text-[#22201D]">
                出席紀錄
              </h3>
              {isPerfectAttendance && (
                <span className="font-hand ml-2.5 inline-block -rotate-2 text-sm font-bold text-[#D9381E]">
                  目前全勤！
                </span>
              )}
              <span className="mt-1 block text-xs text-[#787065]">
                14 週計分（出席 +1、基本分 1；W1 9/9 與 W10 11/11 不計分）
              </span>
            </div>
            <div className="flex flex-col items-end">
              <div className="flex items-baseline gap-1">
                <span
                  className={`font-score text-4xl leading-none font-bold ${
                    attendance.isZeroed ? "text-[#D9381E]" : "text-[#22201D]"
                  }`}
                >
                  {attendance.score}
                </span>
                <span className="font-mono text-xs text-[#787065]">
                  / 15 分
                </span>
              </div>
              <HandDoubleUnderline className="mt-0.5 h-2.5 w-16" />
            </div>
          </div>

          {attendance.isZeroed && (
            <div
              role="alert"
              className="mt-4 border-l-2 border-[#D9381E] bg-[#FCF3F0] px-4 py-2.5 text-xs leading-relaxed text-[#B52812]"
            >
              <span className="font-hand text-sm font-bold text-[#D9381E]">
                紅筆警示：
              </span>
              未出席累計達 {attendance.absentCount} 次（達 5 次以上），出席總分已依規定歸零（0 分）。
            </div>
          )}

          {!attendance.isZeroed && attendance.absentCount === 4 && (
            <div className="mt-4 border-l-2 border-[#D9381E]/60 bg-[#FDF8F5] px-4 py-2 text-xs text-[#A6311C]">
              <span className="font-hand font-bold text-[#D9381E]">提醒：</span>
              目前已未出席 4 次，若再缺席 1 次，出席總分將直接歸零。
            </div>
          )}

          <div className="mt-5 overflow-x-auto">
            <div className="grid min-w-[480px] grid-cols-8 border-t border-l border-[#CFC8BA] bg-[#FFFEFB]">
              {attendance.semesterWeeks.map((week) => (
                <div
                  key={week.week}
                  title={week.label}
                  className={`flex flex-col items-center justify-between border-r border-b border-[#CFC8BA] px-1 py-2.5 text-center ${
                    week.status === "unscored" ? "unscored-hatch" : ""
                  }`}
                >
                  <span className="font-mono text-[10px] text-[#7A7267]">
                    W{week.week}
                  </span>
                  <span className="font-mono text-[9px] text-[#9A9185]">
                    {week.date}
                  </span>
                  <div className="mt-1 flex h-6 items-center justify-center">
                    {week.status === "present" && (
                      <HandCheckMark className="h-[18px] w-[18px]" />
                    )}
                    {week.status === "absent" && (
                      <HandRedCross className="h-[18px] w-[18px]" />
                    )}
                    {week.status === "pending" && (
                      <span
                        aria-label="尚未上課"
                        className="text-xs text-[#B4ABA0]"
                      >
                        ·
                      </span>
                    )}
                    {week.status === "unscored" && (
                      <span className="text-[9px] text-[#8C8377]">不計分</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3.5 flex flex-col justify-between gap-2 text-xs text-[#676056] sm:flex-row sm:items-start">
            <div>
              <span className="font-medium text-[#38342F]">
                未出席週次明細：
              </span>
              {attendance.absentWeeks.length > 0 ? (
                <span className="font-hand text-sm font-bold text-[#D9381E]">
                  {attendance.absentWeeks.map((w) => w.label).join("、")}
                </span>
              ) : (
                <span className="font-hand text-sm text-[#1F3552]">
                  無缺席紀錄
                </span>
              )}
              <span className="ml-2 text-[11px] text-[#8A8176]">
                （尚未上課週次暫不計入）
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-3 font-mono text-[11px] text-[#7A7267]">
              <span className="text-[#1F3552]">
                ✓ 出席 ({attendance.attendedCount})
              </span>
              <span className="text-[#D9381E]">
                ✕ 缺席 ({attendance.absentCount})
              </span>
              <span>· 未上課 ({attendance.pendingCount})</span>
            </div>
          </div>
        </section>

        {/* 02 五次小作業（全寬五格評分條 + 手繪紅筆斜劃與滿分星號） */}
        <section className="paper-sheet rounded-[3px] px-6 py-6 sm:px-8 sm:py-7">
          <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#DCD5C7] pb-3.5">
            <div>
              <span className="font-mono text-xs text-[#8C8377]">02</span>
              <h3 className="font-serif-title ml-2 inline text-lg font-bold text-[#22201D]">
                五次小作業分數
              </h3>
              <span className="mt-1 block text-xs text-[#787065]">
                取最高 {homework.keepCount} 次加總，自動以紅筆劃掉最低{" "}
                {homework.droppedCount} 次
              </span>
            </div>
            <div className="flex flex-col items-end">
              <div className="flex items-baseline gap-1">
                <span className="font-score text-4xl leading-none font-bold text-[#22201D]">
                  {formatScore(homework.countedTotal)}
                </span>
                <span className="font-mono text-xs text-[#787065]">
                  / 40 分
                </span>
              </div>
              <HandDoubleUnderline className="mt-0.5 h-2.5 w-16" />
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 border-t border-l border-[#CFC8BA] bg-[#FFFEFB] sm:grid-cols-5">
            {homework.items.map((hw) => {
              const tickRatio = Math.min(
                100,
                Math.max(0, (hw.score / 10) * 100)
              );
              const isFullTen = !hw.isDropped && hw.score >= 10;

              return (
                <div
                  key={hw.key}
                  className={`relative flex flex-col items-center justify-between border-r border-b border-[#CFC8BA] px-2.5 py-4 text-center ${
                    hw.isDropped ? "bg-[#FBF6F3]" : ""
                  }`}
                >
                  {/* 滿分 10 分右上角加上手繪紅筆小星星 */}
                  {isFullTen && (
                    <span
                      title="滿分表現"
                      className="pointer-events-none absolute top-2 right-2 rotate-12"
                    >
                      <HandRedStar className="h-3.5 w-3.5" />
                    </span>
                  )}

                  <span className="font-mono text-[11px] tracking-wider text-[#7A7267]">
                    {hw.label}
                  </span>

                  <div className="relative my-3 flex min-h-[42px] items-center justify-center">
                    {hw.isDropped ? (
                      <div className="relative inline-flex items-center justify-center px-1">
                        <span
                          className={`font-bold text-[#958C82] ${
                            hw.isMissing
                              ? "font-hand text-sm whitespace-nowrap"
                              : "font-score text-4xl leading-none"
                          }`}
                        >
                          {hw.isMissing
                            ? "0 分 / 未交"
                            : `${formatScore(hw.score)}`}
                        </span>
                        <HandRedSlash className="absolute -inset-x-2 inset-y-0 m-auto h-8 w-full" />
                      </div>
                    ) : hw.isMissing ? (
                      <span className="font-hand text-sm text-[#8C8378]">
                        0 分 / 未交
                      </span>
                    ) : (
                      <span className="font-score text-4xl leading-none font-bold text-[#1F3552]">
                        {formatScore(hw.score)}
                      </span>
                    )}
                  </div>

                  <span
                    className={`text-[11px] ${
                      hw.isDropped
                        ? "font-hand -rotate-2 font-bold text-[#D9381E]"
                        : "text-[#8A8176]"
                    }`}
                  >
                    {hw.isDropped ? "最低分剔除" : "採計"}
                  </span>

                  <div
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#EFEAE0]"
                  >
                    <div
                      className={`h-full ${
                        hw.isDropped ? "bg-[#D9381E]/30" : "bg-[#1F3552]/55"
                      }`}
                      style={{ width: `${tickRatio}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 03 期中期末 & 04 額外加分：不對稱雙欄並排 */}
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-12">
          {/* 03 期中與期末評量 */}
          <section className="paper-sheet flex flex-col justify-between rounded-[3px] px-6 py-6 md:col-span-5">
            <div className="border-b border-[#DCD5C7] pb-3">
              <span className="font-mono text-xs text-[#8C8377]">03</span>
              <h3 className="font-serif-title ml-2 inline text-lg font-bold text-[#22201D]">
                期中與期末
              </h3>
            </div>

            <div className="my-auto divide-y divide-dashed divide-[#D9D2C5] py-2">
              <div className="flex items-center justify-between py-4">
                <div>
                  <p className="font-mono text-[10px] tracking-widest text-[#8A8176] uppercase">
                    Midterm
                  </p>
                  <p className="font-serif-title mt-0.5 text-sm font-bold text-[#22201D]">
                    期中分數
                  </p>
                  {midterm === 0 && (
                    <p className="font-hand mt-0.5 text-xs text-[#9A9185]">
                      尚未登錄或 0 分
                    </p>
                  )}
                </div>
                <div className="flex flex-col items-end">
                  <div className="flex items-baseline gap-1">
                    <span className="font-score text-4xl leading-none font-bold text-[#1F3552]">
                      {formatScore(midterm)}
                    </span>
                    <span className="font-mono text-xs text-[#787065]">
                      / 20
                    </span>
                  </div>
                  {midterm > 0 && (
                    <HandDoubleUnderline className="mt-0.5 h-2 w-12" />
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between py-4">
                <div>
                  <p className="font-mono text-[10px] tracking-widest text-[#8A8176] uppercase">
                    Final
                  </p>
                  <p className="font-serif-title mt-0.5 text-sm font-bold text-[#22201D]">
                    期末分數
                  </p>
                  {final === 0 && (
                    <p className="font-hand mt-0.5 text-xs text-[#9A9185]">
                      尚未登錄或 0 分
                    </p>
                  )}
                </div>
                <div className="flex flex-col items-end">
                  <div className="flex items-baseline gap-1">
                    <span className="font-score text-4xl leading-none font-bold text-[#1F3552]">
                      {formatScore(final)}
                    </span>
                    <span className="font-mono text-xs text-[#787065]">
                      / 20
                    </span>
                  </div>
                  {final > 0 && (
                    <HandDoubleUnderline className="mt-0.5 h-2 w-12" />
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* 04 額外加分（紙膠帶米黃手寫便箋卡 + 手繪箭頭與波浪底線） */}
          <section className="cream-note-card relative flex flex-col justify-between rounded-[2px] px-6 py-6 transition-transform duration-300 md:col-span-7 md:rotate-[0.5deg] md:hover:rotate-0">
            <div
              aria-hidden="true"
              className="masking-tape pointer-events-none absolute -top-2.5 left-1/2 h-5 w-20 -translate-x-1/2 -rotate-1"
            />

            <div>
              <div className="flex items-baseline justify-between gap-2 border-b border-dashed border-[#DDD1B0] pb-3">
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-xs text-[#91815D]">04</span>
                  <h3 className="font-serif-title text-lg font-bold text-[#2B251B]">
                    額外加分項目
                  </h3>
                  {bonusPoints > 0 && (
                    <HandRedStar className="ml-0.5 h-4 w-4 -rotate-6" />
                  )}
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="font-score text-4xl leading-none font-bold text-[#D9381E]">
                    +{formatScore(bonusPoints)}
                  </span>
                  <span className="font-mono text-xs text-[#7A6B4B]">分</span>
                </div>
              </div>

              <div className="relative mt-4">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] tracking-wide text-[#857551]">
                    個人加分備註
                  </p>
                  {bonusPoints > 0 && (
                    <HandCurvedArrow className="-mt-2 h-5 w-7 opacity-80" />
                  )}
                </div>
                <p className="font-hand mt-1 whitespace-pre-wrap text-base leading-relaxed text-[#1F3552]">
                  {bonusNote ?? "無額外加分紀錄"}
                </p>
              </div>
            </div>

            <div className="mt-5 border-t border-dashed border-[#DDD1B0] pt-3.5 text-xs leading-relaxed text-[#66593C]">
              <div className="inline-block">
                <p className="font-hand text-sm font-bold text-[#473D27]">
                  加分規則小提醒
                </p>
                <HandWavyUnderline className="-mt-0.5 h-2 w-24" />
              </div>
              <ul className="font-hand mt-1.5 space-y-1 text-[13px]">
                <li>
                  · 校內外藝術或科技相關徵件、競賽（一項{" "}
                  <span className="font-score text-base font-bold text-[#D9381E]">
                    +5
                  </span>{" "}
                  分）
                </li>
                <li>
                  · 課外自學（一項{" "}
                  <span className="font-score text-base font-bold text-[#D9381E]">
                    +2
                  </span>{" "}
                  分）
                </li>
              </ul>
            </div>
          </section>
        </div>

        {/* 右欄底部接續放置匿名意見回饋聯 */}
        {footerSlot}
      </div>

      {/* 清華大學等級制換算彈窗 */}
      <GradeScaleModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        currentGrade={letterGrade.grade}
        totalScore={totalScore}
      />
    </div>
  );
}
