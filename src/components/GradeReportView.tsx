"use client";

import React, { useState } from "react";
import { formatScore, type GradeReport } from "@/lib/grading";
import { RedPenCircle } from "@/components/RedPenCircle";
import { GradeScaleModal } from "@/components/GradeScaleModal";

interface GradeReportViewProps {
  report: GradeReport;
  footerSlot?: React.ReactNode;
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
      {/* ── 左欄：固定總評卷宗卡（Sticky Dossier + 直排書脊邊條） ── */}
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
            {/* 學生名牌區 */}
            <div className="border-b-2 border-[#22201D] pb-4">
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#7A7267] uppercase">
                Student Dossier · 2026
              </p>
              <h2 className="font-serif-title mt-1.5 text-2xl font-bold tracking-tight text-[#22201D]">
                {report.student.name}
              </h2>
              <div className="mt-2 space-y-0.5 font-mono text-xs text-[#676056]">
                <p>學號 {report.student.studentId}</p>
                <p className="truncate text-[11px] text-[#857D72]">
                  {report.student.email}
                </p>
              </div>
            </div>
            <div className="mt-[3px] border-t border-[#22201D]/30" />

            {/* 老師手繪紅筆總分圈選 */}
            <div className="flex flex-col items-center py-6">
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
                className="mt-2.5 text-xs font-medium text-[#B82914] underline decoration-[#D9381E]/45 underline-offset-4 transition hover:text-[#D9381E] hover:decoration-[#D9381E]"
              >
                查看等級制換算對照表 ↗
              </button>
            </div>

            {/* 書籍目錄式點線配分速覽 */}
            <div className="border-t border-[#DCD5C7] pt-4">
              <p className="mb-2.5 font-mono text-[10px] tracking-[0.14em] text-[#8A8176] uppercase">
                Score Breakdown
              </p>
              <ul className="space-y-2 text-xs">
                {summaryRows.map((row) => (
                  <li key={row.label} className="flex items-baseline gap-2">
                    <span className="shrink-0 text-[#575047]">{row.label}</span>
                    <span className="flex-1 border-b border-dotted border-[#CFC8BA]" />
                    <span className="shrink-0 font-mono">
                      <strong
                        className={
                          row.highlight
                            ? "font-semibold text-[#D9381E]"
                            : "font-semibold text-[#22201D]"
                        }
                      >
                        {row.value}
                      </strong>{" "}
                      <span className="text-[11px] text-[#8A8176]">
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

      {/* ── 右欄：不對稱編輯式成績展頁（全部項目一次清楚呈現） ── */}
      <div className="space-y-6 lg:col-span-8">
        {/* 01 出席紀錄（全寬點名卡） */}
        <section className="paper-sheet rounded-[3px] px-6 py-6 sm:px-8 sm:py-7">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DCD5C7] pb-3.5">
            <div>
              <span className="font-mono text-xs text-[#8C8377]">01</span>
              <h3 className="font-serif-title ml-2 inline text-lg font-bold text-[#22201D]">
                出席紀錄
              </h3>
              <span className="mt-1 block text-xs text-[#787065] sm:mt-0 sm:ml-2.5 sm:inline">
                14 週計分（出席 +1、基本分 1；W1 9/9 與 W10 11/11 不計分）
              </span>
            </div>
            <div className="flex items-baseline gap-1">
              <span
                className={`font-score text-4xl leading-none font-bold ${
                  attendance.isZeroed ? "text-[#D9381E]" : "text-[#22201D]"
                }`}
              >
                {attendance.score}
              </span>
              <span className="font-mono text-xs text-[#787065]">/ 15 分</span>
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
              提醒：目前已未出席 4 次，若再缺席 1 次，出席總分將直接歸零。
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
                  <div className="mt-1 flex h-5 items-center justify-center">
                    {week.status === "present" && (
                      <span
                        aria-label="出席"
                        className="text-sm font-semibold text-[#22201D]"
                      >
                        ○
                      </span>
                    )}
                    {week.status === "absent" && (
                      <span
                        aria-label="未出席"
                        className="font-hand text-base font-bold text-[#D9381E]"
                      >
                        ✕
                      </span>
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
                <span className="font-medium text-[#D9381E]">
                  {attendance.absentWeeks.map((w) => w.label).join("、")}
                </span>
              ) : (
                <span className="text-[#5C554C]">無缺席紀錄</span>
              )}
              <span className="ml-2 text-[11px] text-[#8A8176]">
                （尚未上課週次暫不計入）
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-3 font-mono text-[11px] text-[#7A7267]">
              <span>○ 出席 ({attendance.attendedCount})</span>
              <span className="text-[#D9381E]">
                ✕ 缺席 ({attendance.absentCount})
              </span>
              <span>· 未上課 ({attendance.pendingCount})</span>
            </div>
          </div>
        </section>

        {/* 02 五次小作業（全寬五格評分條） */}
        <section className="paper-sheet rounded-[3px] px-6 py-6 sm:px-8 sm:py-7">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DCD5C7] pb-3.5">
            <div>
              <span className="font-mono text-xs text-[#8C8377]">02</span>
              <h3 className="font-serif-title ml-2 inline text-lg font-bold text-[#22201D]">
                五次小作業分數
              </h3>
              <span className="mt-1 block text-xs text-[#787065] sm:mt-0 sm:ml-2.5 sm:inline">
                取最高 {homework.keepCount} 次加總，自動以紅筆劃掉最低{" "}
                {homework.droppedCount} 次
              </span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="font-score text-4xl leading-none font-bold text-[#22201D]">
                {formatScore(homework.countedTotal)}
              </span>
              <span className="font-mono text-xs text-[#787065]">/ 40 分</span>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 border-t border-l border-[#CFC8BA] bg-[#FFFEFB] sm:grid-cols-5">
            {homework.items.map((hw) => {
              // 極簡紙本刻度條（依滿分 10 分估算比例，視覺化但低調不搶眼）
              const tickRatio = Math.min(100, Math.max(0, (hw.score / 10) * 100));
              return (
                <div
                  key={hw.key}
                  className={`relative flex flex-col items-center justify-between border-r border-b border-[#CFC8BA] px-2.5 py-4 text-center ${
                    hw.isDropped ? "bg-[#FBF6F3]" : ""
                  }`}
                >
                  <span className="font-mono text-[11px] tracking-wider text-[#7A7267]">
                    {hw.label}
                  </span>

                  <div className="my-3 flex min-h-[40px] items-center justify-center">
                    {hw.isDropped ? (
                      <span
                        className={`red-strike font-bold text-[#8E857B] ${
                          hw.isMissing
                            ? "font-hand text-sm whitespace-nowrap"
                            : "font-score text-4xl leading-none"
                        }`}
                      >
                        {hw.isMissing
                          ? "0 分 / 未交"
                          : `${formatScore(hw.score)}`}
                      </span>
                    ) : hw.isMissing ? (
                      <span className="font-hand text-sm text-[#8C8378]">
                        0 分 / 未交
                      </span>
                    ) : (
                      <span className="font-score text-4xl leading-none font-bold text-[#22201D]">
                        {formatScore(hw.score)}
                      </span>
                    )}
                  </div>

                  <span
                    className={`text-[11px] ${
                      hw.isDropped
                        ? "font-hand font-bold text-[#D9381E]"
                        : "text-[#8A8176]"
                    }`}
                  >
                    {hw.isDropped ? "最低分剔除" : "採計"}
                  </span>

                  {/* 底部極細 2px 墨線刻度 */}
                  <div
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#EFEAE0]"
                  >
                    <div
                      className={`h-full ${
                        hw.isDropped ? "bg-[#D9381E]/30" : "bg-[#22201D]/65"
                      }`}
                      style={{ width: `${tickRatio}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 03 期中期末 & 04 額外加分：不對稱雙欄並排（5 : 7 比例，打破單欄單調感） */}
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-12">
          {/* 03 期中與期末評量（精煉垂直雙格） */}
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
                    <p className="mt-0.5 text-[11px] text-[#9A9185]">
                      尚未登錄或 0 分
                    </p>
                  )}
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="font-score text-4xl leading-none font-bold text-[#22201D]">
                    {formatScore(midterm)}
                  </span>
                  <span className="font-mono text-xs text-[#787065]">/ 20</span>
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
                    <p className="mt-0.5 text-[11px] text-[#9A9185]">
                      尚未登錄或 0 分
                    </p>
                  )}
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="font-score text-4xl leading-none font-bold text-[#22201D]">
                    {formatScore(final)}
                  </span>
                  <span className="font-mono text-xs text-[#787065]">/ 20</span>
                </div>
              </div>
            </div>
          </section>

          {/* 04 額外加分（紙膠帶貼附的米黃便箋卡，微傾 0.5° 增添書桌層次） */}
          <section className="cream-note-card relative flex flex-col justify-between rounded-[2px] px-6 py-6 transition-transform duration-300 md:col-span-7 md:rotate-[0.45deg] md:hover:rotate-0">
            {/* 頂部半透明和紙膠帶 */}
            <div
              aria-hidden="true"
              className="masking-tape pointer-events-none absolute -top-2.5 left-1/2 h-5 w-20 -translate-x-1/2 -rotate-1"
            />

            <div>
              <div className="flex items-baseline justify-between gap-2 border-b border-dashed border-[#DDD1B0] pb-3">
                <div>
                  <span className="font-mono text-xs text-[#91815D]">04</span>
                  <h3 className="font-serif-title ml-2 inline text-lg font-bold text-[#2B251B]">
                    額外加分項目
                  </h3>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="font-score text-4xl leading-none font-bold text-[#D9381E]">
                    +{formatScore(bonusPoints)}
                  </span>
                  <span className="font-mono text-xs text-[#7A6B4B]">分</span>
                </div>
              </div>

              <div className="mt-4">
                <p className="text-[11px] tracking-wide text-[#857551]">
                  個人加分備註
                </p>
                <p className="font-hand mt-1.5 whitespace-pre-wrap text-[15px] leading-relaxed text-[#2B251B]">
                  {bonusNote ?? "無額外加分紀錄"}
                </p>
              </div>
            </div>

            <div className="mt-5 border-t border-dashed border-[#DDD1B0] pt-3.5 text-xs leading-relaxed text-[#66593C]">
              <p className="font-medium text-[#473D27]">加分規則</p>
              <ul className="mt-1 space-y-1">
                <li>
                  · 校內外藝術或科技相關徵件、競賽（一項{" "}
                  <span className="font-mono font-semibold text-[#B82914]">
                    +5
                  </span>{" "}
                  分）
                </li>
                <li>
                  · 課外自學（一項{" "}
                  <span className="font-mono font-semibold text-[#B82914]">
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
