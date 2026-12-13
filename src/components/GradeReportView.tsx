"use client";

import { useState } from "react";
import {
  AlertTriangle,
  CalendarCheck2,
  Check,
  FileSpreadsheet,
  GraduationCap,
  Info,
  Minus,
  Sparkles,
  Table2,
  X as XIcon,
} from "lucide-react";
import { formatScore, type GradeReport } from "@/lib/grading";
import { RedPenCircle } from "@/components/RedPenCircle";
import { GradeScaleModal } from "@/components/GradeScaleModal";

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

  return (
    <section id="grade-report" className="space-y-6">
      {/* 項目 6：目前學期總分 & 等級制換算（置頂總覽批改卡） */}
      <div className="paper-card relative overflow-hidden rounded-2xl">
        <div className="h-1.5 w-full bg-[#D9381E]" />
        <div className="flex flex-col items-center justify-between gap-6 p-6 md:flex-row md:px-8 md:py-7">
          <div className="flex-1 space-y-3 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#E4DDD0] bg-[#FAF6EE] px-3 py-1 text-xs font-medium text-[#665E55]">
              <GraduationCap className="h-3.5 w-3.5 text-[#D9381E]" />
              <span>學期成績總覽（即時計算）</span>
            </div>

            <h2 className="font-hand text-2xl font-bold text-[#262320] sm:text-3xl">
              {report.student.name} 的個人成績單
            </h2>

            {/* 總分組成算式 */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs text-[#665E55] sm:text-sm md:justify-start">
              <span className="rounded-md bg-[#F5F1E8] px-2 py-1">
                出席 <strong className="text-[#262320]">{attendance.score}</strong>
              </span>
              <span>+</span>
              <span className="rounded-md bg-[#F5F1E8] px-2 py-1">
                小作業{" "}
                <strong className="text-[#262320]">
                  {formatScore(homework.countedTotal)}
                </strong>
              </span>
              <span>+</span>
              <span className="rounded-md bg-[#F5F1E8] px-2 py-1">
                期中 <strong className="text-[#262320]">{formatScore(midterm)}</strong>
              </span>
              <span>+</span>
              <span className="rounded-md bg-[#F5F1E8] px-2 py-1">
                期末 <strong className="text-[#262320]">{formatScore(final)}</strong>
              </span>
              <span>+</span>
              <span className="rounded-md bg-[#F5F1E8] px-2 py-1">
                加分{" "}
                <strong className="text-[#262320]">
                  {formatScore(bonusPoints)}
                </strong>
              </span>
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-lg border border-[#D9381E]/40 bg-[#FDF0ED] px-4 py-2 text-sm font-medium text-[#B82914] transition hover:border-[#D9381E] hover:bg-[#FCE3DD]"
              >
                <Table2 className="h-4 w-4" />
                查看等級制換算對照表
              </button>
            </div>
          </div>

          {/* 紅筆手繪圈選總分與等級 */}
          <div className="flex shrink-0 flex-col items-center">
            <RedPenCircle className="min-w-[200px]">
              <span className="font-hand text-xs font-bold tracking-wider text-[#D9381E]">
                目前學期總分
              </span>
              <div className="mt-0.5 flex items-baseline gap-2.5">
                <span className="font-score text-5xl leading-none font-bold text-[#D9381E] sm:text-6xl">
                  {formatScore(totalScore)}
                </span>
                <span className="font-score text-3xl leading-none font-bold text-[#B82914] sm:text-4xl">
                  {letterGrade.grade}
                </span>
              </div>
              <span className="mt-1.5 text-[11px] font-medium text-[#7A6B62]">
                積分 {letterGrade.gpa} · 轉換分數 {letterGrade.convertedScore}
              </span>
            </RedPenCircle>
          </div>
        </div>
      </div>

      {/* 項目 1：出席總分數（滿分 15 分） */}
      <div className="paper-card rounded-2xl p-6 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-dashed border-[#E4DDD0] pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <CalendarCheck2 className="h-5 w-5 text-[#D9381E]" />
              <h3 className="font-hand text-xl font-bold text-[#262320]">
                1. 出席總分數
              </h3>
            </div>
            <p className="text-xs leading-relaxed text-[#665E55]">
              全學期 16 週（9/9 ~ 12/23，每週三）。第 1 週 (9/9) 與第 10 週
              (11/11) 不計分；其餘 14 週每出席 1 週得 1 分，外加基本分 1
              分。
            </p>
          </div>
          <div className="text-right">
            <div className="flex items-baseline justify-end gap-1">
              <span
                className={`font-score text-4xl font-bold ${
                  attendance.isZeroed ? "text-[#D9381E]" : "text-[#262320]"
                }`}
              >
                {attendance.score}
              </span>
              <span className="text-sm text-[#665E55]">
                / {attendance.maxScore} 分
              </span>
            </div>
            <p className="mt-0.5 text-xs text-[#7A7166]">
              已出席 {attendance.attendedCount} 週 · 未出席{" "}
              <span
                className={
                  attendance.absentCount >= 4
                    ? "font-semibold text-[#D9381E]"
                    : ""
                }
              >
                {attendance.absentCount}
              </span>{" "}
              週
              {attendance.pendingCount > 0 &&
                ` · 尚未上課 ${attendance.pendingCount} 週`}
            </p>
          </div>
        </div>

        {/* 缺席歸零警示或預警 */}
        {attendance.isZeroed && (
          <div
            role="alert"
            className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#D9381E]/40 bg-[#FDF0ED] px-4 py-3 text-sm text-[#B32813]"
          >
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#D9381E]" />
            <div>
              <p className="font-hand font-bold text-[#D9381E]">
                紅筆警示：缺席達 5 次以上，出席分數已歸零！
              </p>
              <p className="mt-0.5 text-xs text-[#9E2412]">
                目前計分週次未出席累計達 {attendance.absentCount}{" "}
                次，依課程規定出席總分（含基本分）直接歸零計算。
              </p>
            </div>
          </div>
        )}

        {!attendance.isZeroed && attendance.absentCount === 4 && (
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#D9381E]/30 bg-[#FFF8F6] px-4 py-2.5 text-xs text-[#B32813]">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#D9381E]" />
            <span>
              提醒：您已累計未出席 4 次，再缺席 1 次出席總分將直接歸零，請留意後續出席狀況。
            </span>
          </div>
        )}

        {/* 16 週出席狀態一覽表 */}
        <div className="mt-5">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#574F46]">
              各週出缺席紀錄（第 1 週 ~ 第 16 週）
            </span>
            <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#665E55]">
              <span className="inline-flex items-center gap-1">
                <span className="inline-flex h-4 w-4 items-center justify-center rounded bg-[#EAF4EC] text-[#236B36]">
                  <Check className="h-3 w-3" />
                </span>
                出席 (+1)
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="inline-flex h-4 w-4 items-center justify-center rounded bg-[#FDF0ED] text-[#D9381E]">
                  <XIcon className="h-3 w-3" />
                </span>
                未出席
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="inline-flex h-4 w-4 items-center justify-center rounded border border-dashed border-[#CFC7BA] bg-[#FAF8F4] text-[#8E857A]">
                  <Minus className="h-3 w-3" />
                </span>
                尚未上課
              </span>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
            {attendance.semesterWeeks.map((week) => {
              const styleByStatus = {
                present:
                  "border-[#CDE4D2] bg-[#F3FAF4] text-[#236B36]",
                absent:
                  "border-[#D9381E]/45 bg-[#FDF0ED] text-[#D9381E]",
                pending:
                  "border-dashed border-[#D9D1C3] bg-[#FAF8F4] text-[#8C8378]",
                unscored:
                  "border-[#EAE4D9] bg-[#F4F0E8] text-[#9A9186]",
              }[week.status];

              return (
                <div
                  key={week.week}
                  title={week.label}
                  className={`flex flex-col items-center justify-center rounded-lg border px-1.5 py-2 text-center ${styleByStatus}`}
                >
                  <span className="text-[11px] font-semibold">
                    W{week.week}
                  </span>
                  <span className="text-[10px] opacity-80">{week.date}</span>
                  <div className="mt-1 flex h-4 items-center justify-center">
                    {week.status === "present" && (
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                    )}
                    {week.status === "absent" && (
                      <XIcon className="h-3.5 w-3.5 stroke-[2.5]" />
                    )}
                    {week.status === "pending" && (
                      <Minus className="h-3.5 w-3.5" />
                    )}
                    {week.status === "unscored" && (
                      <span className="text-[10px]">不計分</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 未出席週次明細（僅列出 false 週次，並註明尚未上課週次暫不計入） */}
        <div className="mt-5 rounded-xl border border-[#ECE6DA] bg-[#FAF8F3] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-xs font-semibold text-[#4A433B]">
              未出席週次明細
            </h4>
            <span className="inline-flex items-center gap-1 text-[11px] text-[#7A7166]">
              <Info className="h-3.5 w-3.5" />
              尚未上課週次暫不計入
            </span>
          </div>

          {attendance.absentWeeks.length > 0 ? (
            <div className="mt-2.5 flex flex-wrap gap-2">
              {attendance.absentWeeks.map((week) => (
                <span
                  key={week.key}
                  className="inline-flex items-center gap-1 rounded-full border border-[#D9381E]/35 bg-[#FDF0ED] px-3 py-1 text-xs font-medium text-[#B82914]"
                >
                  <XIcon className="h-3 w-3 text-[#D9381E]" />
                  {week.label}
                </span>
              ))}
            </div>
          ) : (
            <p className="mt-2 text-xs text-[#4C7A57]">
              目前已上課週次皆無缺席紀錄。
            </p>
          )}
        </div>
      </div>

      {/* 項目 2：五次小作業分數（滿分 40 分） */}
      <div className="paper-card rounded-2xl p-6 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-dashed border-[#E4DDD0] pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <FileSpreadsheet className="h-5 w-5 text-[#D9381E]" />
              <h3 className="font-hand text-xl font-bold text-[#262320]">
                2. 五次小作業分數
              </h3>
            </div>
            <p className="text-xs text-[#665E55]">
              取最高的 {homework.keepCount} 次加總（自動以紅筆劃掉最低的{" "}
              {homework.droppedCount} 次不計分；0 分標註為未交）。
            </p>
          </div>

          <div className="text-right">
            <div className="flex items-baseline justify-end gap-1">
              <span className="font-score text-4xl font-bold text-[#262320]">
                {formatScore(homework.countedTotal)}
              </span>
              <span className="text-sm text-[#665E55]">
                / {homework.maxScore} 分
              </span>
            </div>
            <p className="mt-0.5 text-xs text-[#7A7166]">小作業採計總分</p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {homework.items.map((hw) => (
            <div
              key={hw.key}
              className={`relative flex flex-col justify-between rounded-xl border p-4 transition ${
                hw.isDropped
                  ? "border-[#D9381E]/30 bg-[#FFF8F6]"
                  : "border-[#E4DDD0] bg-white"
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-xs font-semibold text-[#574F46]">
                  {hw.label}
                </span>
                <span className="font-mono text-[10px] uppercase text-[#9A9186]">
                  {hw.key}
                </span>
              </div>

              <div className="my-3 text-center">
                {hw.isDropped ? (
                  <span
                    className={`red-strike font-bold text-[#8E857A] ${
                      hw.isMissing
                        ? "font-hand text-lg whitespace-nowrap"
                        : "font-score text-4xl"
                    }`}
                  >
                    {hw.isMissing
                      ? "0 分 / 未交"
                      : `${formatScore(hw.score)} 分`}
                  </span>
                ) : hw.isMissing ? (
                  <span className="font-hand text-lg font-bold whitespace-nowrap text-[#8C8378]">
                    0 分 / 未交
                  </span>
                ) : (
                  <div className="flex items-baseline justify-center gap-0.5">
                    <span className="font-score text-4xl font-bold text-[#262320]">
                      {formatScore(hw.score)}
                    </span>
                    <span className="text-xs text-[#7A7166]">分</span>
                  </div>
                )}
              </div>

              <div className="text-center">
                {hw.isDropped ? (
                  <span className="font-hand inline-block rounded bg-[#FDF0ED] px-2 py-0.5 text-[11px] font-bold text-[#D9381E]">
                    最低分剔除
                  </span>
                ) : (
                  <span className="inline-block rounded bg-[#F3F0E8] px-2 py-0.5 text-[11px] text-[#665E55]">
                    列入採計
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 項目 3 & 4：期中分數（滿分 20 分）與 期末分數（滿分 20 分） */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="paper-card rounded-2xl p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-hand text-xl font-bold text-[#262320]">
                3. 期中分數
              </h3>
              <p className="mt-1 text-xs text-[#665E55]">期中評量成績</p>
            </div>
            <div className="text-right">
              <span className="font-score text-4xl font-bold text-[#262320]">
                {formatScore(midterm)}
              </span>
              <span className="ml-1 text-sm text-[#665E55]">/ 20 分</span>
            </div>
          </div>
          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#EFEAE0]">
            <div
              className="h-full rounded-full bg-[#262320] transition-all"
              style={{
                width: `${Math.min(100, Math.max(0, (midterm / 20) * 100))}%`,
              }}
            />
          </div>
          {midterm === 0 && (
            <p className="mt-2 text-[11px] text-[#8C8377]">
              尚未登錄或目前為 0 分
            </p>
          )}
        </div>

        <div className="paper-card rounded-2xl p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-hand text-xl font-bold text-[#262320]">
                4. 期末分數
              </h3>
              <p className="mt-1 text-xs text-[#665E55]">期末作品 / 評量成績</p>
            </div>
            <div className="text-right">
              <span className="font-score text-4xl font-bold text-[#262320]">
                {formatScore(final)}
              </span>
              <span className="ml-1 text-sm text-[#665E55]">/ 20 分</span>
            </div>
          </div>
          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#EFEAE0]">
            <div
              className="h-full rounded-full bg-[#D9381E] transition-all"
              style={{
                width: `${Math.min(100, Math.max(0, (final / 20) * 100))}%`,
              }}
            />
          </div>
          {final === 0 && (
            <p className="mt-2 text-[11px] text-[#8C8377]">
              尚未登錄或目前為 0 分
            </p>
          )}
        </div>
      </div>

      {/* 項目 5：額外加分項目 */}
      <div className="paper-card rounded-2xl p-6 sm:p-7">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-5">
          <div className="space-y-3 md:col-span-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-[#D9381E]" />
                <h3 className="font-hand text-xl font-bold text-[#262320]">
                  5. 額外加分項目
                </h3>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-score text-4xl font-bold text-[#D9381E]">
                  +{formatScore(bonusPoints)}
                </span>
                <span className="text-sm text-[#665E55]">分</span>
              </div>
            </div>

            <div className="rounded-xl border border-[#E6DFD2] bg-[#FAF8F3] px-4 py-3.5">
              <p className="text-xs font-semibold text-[#665E55]">
                個人加分紀錄與備註
              </p>
              <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-[#262320]">
                {bonusNote ?? "無額外加分紀錄"}
              </p>
            </div>
          </div>

          {/* 便利貼風格加分規則說明 */}
          <div className="sticky-note rounded-xl p-4 md:col-span-2">
            <p className="font-hand text-sm font-bold text-[#7A5B14]">
              加分規則說明
            </p>
            <ul className="mt-2 space-y-2 text-xs leading-relaxed text-[#5C4A1E]">
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9381E]" />
                <span>
                  自行參加校內外藝術或科技相關徵件、競賽：
                  <strong className="font-semibold text-[#B82914]">
                    一項 +5 分
                  </strong>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9381E]" />
                <span>
                  課外自學：
                  <strong className="font-semibold text-[#B82914]">
                    一項 +2 分
                  </strong>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* 清華大學等級制換算彈窗 */}
      <GradeScaleModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        currentGrade={letterGrade.grade}
        totalScore={totalScore}
      />
    </section>
  );
}
