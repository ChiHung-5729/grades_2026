"use client";

import { useState } from "react";
import type { GradeReport } from "@/lib/grading";
import { GradeReportView } from "@/components/GradeReportView";
import { FeedbackSlip } from "@/components/FeedbackSlip";
import { CourseInfoPanel } from "@/components/CourseInfoPanel";

interface DashboardTabsProps {
  report: GradeReport;
}

type TabKey = "grades" | "course-info";

export function DashboardTabs({ report }: DashboardTabsProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("grades");

  const jumpToFeedback = () => {
    setActiveTab("grades");
    requestAnimationFrame(() => {
      document
        .getElementById("course-feedback")
        ?.scrollIntoView({ behavior: "smooth" });
    });
  };

  return (
    <div>
      {/* 便條紙／書籤式索引分頁列 */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-dashed border-[#C9C0B1] pb-0">
        <div
          role="tablist"
          aria-label="功能分頁"
          className="flex items-end gap-2.5 sm:gap-3.5"
        >
          {/* 書籤標籤 1：個人成績單（米黃便條紙 + 紅筆色條） */}
          <button
            type="button"
            role="tab"
            id="tab-grades"
            aria-selected={activeTab === "grades"}
            aria-controls="panel-grades"
            onClick={() => setActiveTab("grades")}
            className={`bookmark-tab group flex min-h-[46px] items-center gap-2.5 overflow-hidden border px-4 pr-6 sm:px-5 sm:pr-7 ${
              activeTab === "grades"
                ? "bookmark-tab-active z-10 -mb-px -translate-y-0.5 border-[#D8CBA7] border-b-[#FAF6E8] bg-[#FAF6E8] pt-3 pb-3 text-[#22201D]"
                : "bookmark-tab-inactive mb-0.5 translate-y-0.5 -rotate-[0.8deg] border-[#DCD3BD] bg-[#F2ECDC]/90 py-2.5 text-[#676056] hover:-translate-y-0.5 hover:rotate-0 hover:bg-[#F8F3E4] hover:text-[#22201D]"
            }`}
          >
            {/* 左側書籤色帶（紅筆色） */}
            <span
              aria-hidden="true"
              className={`absolute top-0 bottom-0 left-0 w-1.5 transition-all ${
                activeTab === "grades"
                  ? "bg-[#D9381E]"
                  : "bg-[#D9381E]/45 group-hover:bg-[#D9381E]/80"
              }`}
            />
            <span className="font-hand pl-1 text-base font-bold tracking-wide sm:text-lg">
              個人成績單
            </span>
            {activeTab === "grades" && (
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#D9381E]"
              />
            )}
          </button>

          {/* 書籤標籤 2：課程資訊（淡青灰便條紙 + 鋼筆藍黑色條） */}
          <button
            type="button"
            role="tab"
            id="tab-course-info"
            aria-selected={activeTab === "course-info"}
            aria-controls="panel-course-info"
            onClick={() => setActiveTab("course-info")}
            className={`bookmark-tab group flex min-h-[46px] items-center gap-2.5 overflow-hidden border px-4 pr-6 sm:px-5 sm:pr-7 ${
              activeTab === "course-info"
                ? "bookmark-tab-active z-10 -mb-px -translate-y-0.5 border-[#C2CCD4] border-b-[#EEF3F6] bg-[#EEF3F6] pt-3 pb-3 text-[#1F3552]"
                : "bookmark-tab-inactive mb-0.5 translate-y-0.5 rotate-[0.8deg] border-[#CFD6DC] bg-[#EAEFF2]/85 py-2.5 text-[#5E6872] hover:-translate-y-0.5 hover:rotate-0 hover:bg-[#F1F5F8] hover:text-[#1F3552]"
            }`}
          >
            {/* 左側書籤色帶（鋼筆藍黑色） */}
            <span
              aria-hidden="true"
              className={`absolute top-0 bottom-0 left-0 w-1.5 transition-all ${
                activeTab === "course-info"
                  ? "bg-[#1F3552]"
                  : "bg-[#1F3552]/45 group-hover:bg-[#1F3552]/80"
              }`}
            />
            <span className="font-hand pl-1 text-base font-bold tracking-wide sm:text-lg">
              課程資訊
            </span>
            {activeTab === "course-info" && (
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#1F3552]"
              />
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={jumpToFeedback}
          className="font-hand pb-2.5 text-sm font-bold text-[#676056] underline decoration-[#C8C0B2] underline-offset-4 transition hover:text-[#D9381E] hover:decoration-[#D9381E]"
        >
          前往意見回饋 ↓
        </button>
      </div>

      {/* 分頁內容區 */}
      <div
        role="tabpanel"
        id="panel-grades"
        aria-labelledby="tab-grades"
        hidden={activeTab !== "grades"}
      >
        <GradeReportView report={report} footerSlot={<FeedbackSlip />} />
      </div>

      <div
        role="tabpanel"
        id="panel-course-info"
        aria-labelledby="tab-course-info"
        hidden={activeTab !== "course-info"}
      >
        <CourseInfoPanel />
      </div>
    </div>
  );
}
