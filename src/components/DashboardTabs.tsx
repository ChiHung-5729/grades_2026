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
      {/* 紙本卷宗索引分頁列 */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-[#CFC8BA]">
        <div role="tablist" aria-label="功能分頁" className="flex items-end gap-1.5">
          <button
            type="button"
            role="tab"
            id="tab-grades"
            aria-selected={activeTab === "grades"}
            aria-controls="panel-grades"
            onClick={() => setActiveTab("grades")}
            className={`relative -mb-px rounded-t-[3px] border px-5 py-2.5 text-base font-medium transition ${
              activeTab === "grades"
                ? "border-[#CFC8BA] border-t-2 border-t-[#22201D] border-b-[#F3F0E8] bg-[#FAF9F6] font-serif-title font-bold text-[#22201D]"
                : "border-transparent bg-[#EBE6DC]/75 text-[#676056] hover:bg-[#F3EFE6] hover:text-[#22201D]"
            }`}
          >
            個人成績單
          </button>

          <button
            type="button"
            role="tab"
            id="tab-course-info"
            aria-selected={activeTab === "course-info"}
            aria-controls="panel-course-info"
            onClick={() => setActiveTab("course-info")}
            className={`relative -mb-px rounded-t-[3px] border px-5 py-2.5 text-base font-medium transition ${
              activeTab === "course-info"
                ? "border-[#CFC8BA] border-t-2 border-t-[#D9381E] border-b-[#F3F0E8] bg-[#FAF9F6] font-serif-title font-bold text-[#22201D]"
                : "border-transparent bg-[#EBE6DC]/75 text-[#676056] hover:bg-[#F3EFE6] hover:text-[#22201D]"
            }`}
          >
            課程資訊
          </button>
        </div>

        <button
          type="button"
          onClick={jumpToFeedback}
          className="pb-2.5 text-sm text-[#5E574E] underline-offset-4 transition hover:text-[#22201D] hover:underline"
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
