"use client";

import { useState } from "react";
import { formatScore, type GradeReport } from "@/lib/grading";
import { RedPenCircle } from "@/components/RedPenCircle";
import { GradeScaleModal } from "@/components/GradeScaleModal";
import {
  FlipPaperStack,
  type FlipSheetItem,
} from "@/components/FlipPaperStack";

interface GradeReportViewProps {
  report: GradeReport;
}

export function GradeReportView({ report }: GradeReportViewProps) {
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

  const sheets: FlipSheetItem[] = [
    {
      id: "attendance",
      code: "01",
      title: "出席紀錄",
      summaryScore: `${attendance.score} / 15 分`,
      summaryTone: attendance.isZeroed ? "red" : "default",
      content: (
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <span className="font-mono text-xs text-[#8C8377]">01</span>
              <h3 className="font-serif-title ml-2 inline text-lg font-bold text-[#22201D]">
                出席紀錄
              </h3>
              <span className="ml-2.5 block text-xs text-[#787065] sm:inline">
                14 週計分（出席 +1、基本分 1 分；W1 9/9 與 W10 11/11 不計分）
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
            <div className="grid min-w-[520px] grid-cols-8 border-t border-l border-[#CFC8BA] bg-[#FFFEFB]">
              {attendance.semesterWeeks.map((week) => (
                <div
                  key={week.week}
                  title={week.label}
                  className={`flex flex-col items-center justify-between border-r border-b border-[#CFC8BA] px-1.5 py-2.5 text-center ${
                    week.status === "unscored" ? "unscored-hatch" : ""
                  }`}
                >
                  <span className="font-mono text-[10px] text-[#7A7267]">
                    W{week.week} · {week.date}
                  </span>
                  <div className="mt-1.5 flex h-6 items-center justify-center">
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
                      <span className="text-[10px] text-[#8C8377]">不計分</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-col justify-between gap-2 text-xs text-[#676056] sm:flex-row sm:items-start">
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
                ✕ 未出席 ({attendance.absentCount})
              </span>
              <span>· 尚未上課 ({attendance.pendingCount})</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "homework",
      code: "02",
      title: "五次小作業分數",
      summaryScore: `${formatScore(homework.countedTotal)} / 40 分`,
      content: (
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <span className="font-mono text-xs text-[#8C8377]">02</span>
              <h3 className="font-serif-title ml-2 inline text-lg font-bold text-[#22201D]">
                五次小作業分數
              </h3>
              <span className="ml-2.5 block text-xs text-[#787065] sm:inline">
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

          <div className="mt-6 grid grid-cols-2 border-t border-l border-[#CFC8BA] bg-[#FFFEFB] sm:grid-cols-5">
            {homework.items.map((hw) => (
              <div
                key={hw.key}
                className={`flex flex-col items-center justify-between border-r border-b border-[#CFC8BA] px-3 py-5 text-center ${
                  hw.isDropped ? "bg-[#FBF6F3]" : ""
                }`}
              >
                <span className="font-mono text-[11px] tracking-wider text-[#7A7267] uppercase">
                  {hw.label}
                </span>

                <div className="my-3.5 flex min-h-[42px] items-center justify-center">
                  {hw.isDropped ? (
                    <span
                      className={`red-strike font-bold text-[#8E857B] ${
                        hw.isMissing
                          ? "font-hand text-base whitespace-nowrap"
                          : "font-score text-4xl leading-none"
                      }`}
                    >
                      {hw.isMissing
                        ? "0 分 / 未交"
                        : `${formatScore(hw.score)}`}
                    </span>
                  ) : hw.isMissing ? (
                    <span className="font-hand text-base text-[#8C8378]">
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
              </div>
            ))}
          </div>

          <p className="mt-4 text-xs text-[#7A7267]">
            註：0 分或尚未登錄者標示為「0 分 / 未交」；若未來作業次數超過 5 次，系統仍會自動採計最高的 4 次加總。
          </p>
        </div>
      ),
    },
    {
      id: "exams",
      code: "03",
      title: "期中與期末分數",
      summaryScore: `期中 ${formatScore(midterm)} · 期末 ${formatScore(final)}`,
      content: (
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <span className="font-mono text-xs text-[#8C8377]">03</span>
              <h3 className="font-serif-title ml-2 inline text-lg font-bold text-[#22201D]">
                期中與期末分數
              </h3>
              <span className="ml-2.5 block text-xs text-[#787065] sm:inline">
                各佔學期總分 20 分（合計滿分 40 分）
              </span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="font-score text-4xl leading-none font-bold text-[#22201D]">
                {formatScore(midterm + final)}
              </span>
              <span className="font-mono text-xs text-[#787065]">/ 40 分</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 border-t border-l border-[#CFC8BA] bg-[#FFFEFB] sm:grid-cols-2">
            <div className="flex items-center justify-between border-r border-b border-[#CFC8BA] px-6 py-7">
              <div>
                <p className="font-serif-title text-base font-bold text-[#22201D]">
                  期中分數
                </p>
                <p className="mt-1 text-xs text-[#8A8176]">
                  {midterm === 0 ? "尚未登錄或 0 分" : "期中評量成績"}
                </p>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-score text-5xl leading-none font-bold text-[#22201D]">
                  {formatScore(midterm)}
                </span>
                <span className="font-mono text-xs text-[#787065]">
                  / 20 分
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between border-r border-b border-[#CFC8BA] px-6 py-7">
              <div>
                <p className="font-serif-title text-base font-bold text-[#22201D]">
                  期末分數
                </p>
                <p className="mt-1 text-xs text-[#8A8176]">
                  {final === 0 ? "尚未登錄或 0 分" : "期末評量成績"}
                </p>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-score text-5xl leading-none font-bold text-[#22201D]">
                  {formatScore(final)}
                </span>
                <span className="font-mono text-xs text-[#787065]">
                  / 20 分
                </span>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "bonus",
      code: "04",
      title: "額外加分項目",
      summaryScore: `+${formatScore(bonusPoints)} 分`,
      summaryTone: bonusPoints > 0 ? "red" : "default",
      content: (
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <span className="font-mono text-xs text-[#8C8377]">04</span>
              <h3 className="font-serif-title ml-2 inline text-lg font-bold text-[#22201D]">
                額外加分項目
              </h3>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="font-score text-4xl leading-none font-bold text-[#D9381E]">
                +{formatScore(bonusPoints)}
              </span>
              <span className="font-mono text-xs text-[#787065]">分</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-5">
            <div className="border-l-2 border-[#CFC8BA] pl-4 md:col-span-3">
              <p className="text-xs text-[#7A7267]">加分紀錄備註</p>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[#22201D]">
                {bonusNote ?? "無額外加分紀錄"}
              </p>
            </div>

            <aside className="border border-dashed border-[#D3C8B2] bg-[#FAF6EC] px-4 py-3.5 text-xs leading-relaxed text-[#5C5345] md:col-span-2">
              <p className="font-medium text-[#3B342A]">加分規則參考</p>
              <ul className="mt-2 list-disc space-y-1.5 pl-4">
                <li>
                  自行參加校內外藝術或科技相關徵件、競賽（一項{" "}
                  <span className="font-mono font-semibold text-[#B82914]">
                    +5
                  </span>{" "}
                  分）
                </li>
                <li>
                  課外自學（一項{" "}
                  <span className="font-mono font-semibold text-[#B82914]">
                    +2
                  </span>{" "}
                  分）
                </li>
              </ul>
            </aside>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div id="grade-report" className="space-y-7">
      {/* ── 成績總覽封面紙（永遠固定於上方，含手繪紅筆圈選總分） ── */}
      <article className="paper-sheet rounded-[3px] px-6 py-7 sm:px-10 sm:py-9">
        <header className="flex flex-col justify-between gap-7 border-b-2 border-[#22201D] pb-6 md:flex-row md:items-end">
          <div className="space-y-4">
            <div>
              <p className="font-mono text-[11px] tracking-[0.14em] text-[#7A7267] uppercase">
                Academic Grade Report · 2026
              </p>
              <h2 className="font-serif-title mt-1.5 text-2xl font-bold tracking-tight text-[#22201D] sm:text-[26px]">
                2026跨領域媒材整合程式設計-成績查詢
              </h2>
            </div>

            <dl className="grid max-w-md grid-cols-[auto_1fr] gap-x-5 gap-y-1.5 border-t border-[#DCD5C7] pt-3.5 text-sm">
              <dt className="text-xs tracking-wider text-[#7A7267]">姓　名</dt>
              <dd className="font-medium text-[#22201D]">
                {report.student.name}
              </dd>
              <dt className="text-xs tracking-wider text-[#7A7267]">學　號</dt>
              <dd className="font-mono text-[#22201D]">
                {report.student.studentId}
              </dd>
              <dt className="text-xs tracking-wider text-[#7A7267]">信　箱</dt>
              <dd className="truncate font-mono text-xs text-[#544E46]">
                {report.student.email}
              </dd>
            </dl>
          </div>

          <div className="flex flex-col items-center md:items-end">
            <RedPenCircle className="min-w-[196px]">
              <span className="font-hand text-xs font-bold tracking-widest text-[#D9381E]">
                目前總分
              </span>
              <div className="mt-0.5 flex items-baseline gap-2.5">
                <span className="font-score text-5xl leading-none font-bold text-[#D9381E] sm:text-[56px]">
                  {formatScore(totalScore)}
                </span>
                <span className="font-score text-3xl leading-none font-bold text-[#B82914] sm:text-4xl">
                  {letterGrade.grade}
                </span>
              </div>
              <span className="mt-1 font-mono text-[11px] text-[#7D6C62]">
                GPA {letterGrade.gpa} / 換算 {letterGrade.convertedScore}
              </span>
            </RedPenCircle>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="mt-2 text-xs font-medium text-[#B82914] underline decoration-[#D9381E]/50 underline-offset-4 transition hover:text-[#D9381E] hover:decoration-[#D9381E]"
            >
              查看等級制換算對照表 ↗
            </button>
          </div>
        </header>
        <div className="mt-[3px] border-t border-[#22201D]/30" />

        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 text-xs text-[#676056]">
          <span>總分計算式</span>
          <span className="font-mono text-[#38342F]">
            出席 {attendance.score} + 小作業 {formatScore(homework.countedTotal)}{" "}
            + 期中 {formatScore(midterm)} + 期末 {formatScore(final)} + 加分{" "}
            {formatScore(bonusPoints)} ={" "}
            <strong className="font-semibold text-[#D9381E]">
              {formatScore(totalScore)}
            </strong>
          </span>
        </div>
      </article>

      {/* ── 四小區分數紀錄：3D 上掀式裝訂活頁紙冊 ── */}
      <FlipPaperStack sheets={sheets} />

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
