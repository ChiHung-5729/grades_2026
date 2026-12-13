"use client";

import { useState } from "react";
import { HandWavyUnderline } from "@/components/HandMarks";

const NOTION_URL =
  "https://app.notion.com/p/39a07c5624b080ffa10ede22e4d69306?source=copy_link";
const TEACHER_EMAIL = "popo31514@gmail.com";

export function CourseInfoPanel() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(TEACHER_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: 若瀏覽器不支援 Clipboard API 則直接開啟 mailto
      window.location.href = `mailto:${TEACHER_EMAIL}`;
    }
  };

  return (
    <article className="paper-sheet mx-auto max-w-3xl rounded-[3px] px-6 py-8 sm:px-10 sm:py-10">
      {/* 印刷表頭雙底線 */}
      <header className="border-b-2 border-[#22201D] pb-4">
        <p className="font-mono text-xs tracking-[0.14em] text-[#7A7267] uppercase">
          Course Information · 2026
        </p>
        <h2 className="font-serif-title mt-1.5 text-2xl font-bold tracking-tight text-[#22201D] sm:text-[26px]">
          課程資訊
        </h2>
      </header>
      <div className="mt-[3px] border-t border-[#22201D]/30" />

      <div className="divide-y divide-[#DCD5C7]">
        {/* 01 課程講義連結 */}
        <section className="py-7">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-sm text-[#8C8377]">01</span>
            <h3 className="font-serif-title text-xl font-bold text-[#22201D]">
              課程講義連結
            </h3>
          </div>

          <a
            href={NOTION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-4 flex flex-col justify-between gap-2 border border-[#CFC8BA] bg-[#FFFEFB] px-5 py-4 transition hover:border-[#22201D] hover:bg-[#FAF7F0] sm:flex-row sm:items-center"
          >
            <div>
              <p className="font-hand text-xl font-bold text-[#1F3552] transition group-hover:text-[#D9381E]">
                🦕 跨領域媒材整合程式設計
              </p>
              <p className="mt-1 font-mono text-xs text-[#8A8176]">
                Notion 課程講義與教材總覽
              </p>
            </div>
            <span className="shrink-0 text-sm font-medium text-[#B82914] underline decoration-[#D9381E]/45 underline-offset-4 group-hover:decoration-[#D9381E]">
              前往查看 ↗
            </span>
          </a>
        </section>

        {/* 02 老師聯繫方式 */}
        <section className="pt-7">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-sm text-[#8C8377]">02</span>
            <h3 className="font-serif-title text-xl font-bold text-[#22201D]">
              老師聯繫方式
            </h3>
          </div>

          <div className="mt-4 border border-[#CFC8BA] bg-[#FFFEFB] px-5 py-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <a
                href={`mailto:${TEACHER_EMAIL}`}
                className="font-mono text-lg font-medium text-[#1F3552] underline decoration-[#1F3552]/35 underline-offset-4 transition hover:text-[#D9381E] hover:decoration-[#D9381E] sm:text-xl"
              >
                {TEACHER_EMAIL}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="rounded-[2px] border border-[#CFC8BA] bg-[#FAF9F6] px-3.5 py-1.5 text-sm text-[#4A443D] transition hover:border-[#22201D] hover:text-[#22201D]"
              >
                {copied ? "已複製信箱 ✓" : "複製信箱"}
              </button>
            </div>

            <div className="mt-3.5 inline-block">
              <p className="font-hand text-lg font-bold text-[#D9381E]">
                → 請記得要打你的名字！
              </p>
              <HandWavyUnderline className="-mt-0.5 h-2 w-44" />
            </div>
          </div>
        </section>
      </div>
    </article>
  );
}
