"use client";

import React, { useRef, useState } from "react";

export interface FlipSheetItem {
  id: string;
  code: string;
  title: string;
  summaryScore: string;
  summaryTone?: "default" | "red";
  content: React.ReactNode;
}

interface FlipPaperStackProps {
  sheets: FlipSheetItem[];
}

export function FlipPaperStack({ sheets }: FlipPaperStackProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFlatMode, setIsFlatMode] = useState(false);
  const [isCornerHovered, setIsCornerHovered] = useState(false);
  const [dragLiftDeg, setDragLiftDeg] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartYRef = useRef<number | null>(null);
  const didDragMoveRef = useRef(false);

  const total = sheets.length;
  const canFlipNext = activeIndex < total - 1;
  const canFlipPrev = activeIndex > 0;

  const flipNext = () => {
    if (!canFlipNext) return;
    setIsCornerHovered(false);
    setActiveIndex((prev) => Math.min(total - 1, prev + 1));
  };

  const flipPrev = () => {
    if (!canFlipPrev) return;
    setIsCornerHovered(false);
    setActiveIndex((prev) => Math.max(0, prev - 1));
  };

  const resetStack = () => {
    setIsCornerHovered(false);
    setActiveIndex(0);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!canFlipNext) return;
    dragStartYRef.current = e.clientY;
    didDragMoveRef.current = false;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!isDragging || dragStartYRef.current === null) return;
    const deltaUp = dragStartYRef.current - e.clientY;
    if (Math.abs(deltaUp) > 6) {
      didDragMoveRef.current = true;
    }
    const clampedDeg = Math.max(0, Math.min(62, deltaUp * 0.42));
    setDragLiftDeg(clampedDeg);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!isDragging) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    const finalDeg = dragLiftDeg;
    setIsDragging(false);
    setDragLiftDeg(0);
    dragStartYRef.current = null;

    // 上拉超過 18° 或單純點擊掀紙角皆直接掀開下一張
    if (!didDragMoveRef.current || finalDeg >= 18) {
      flipNext();
    }
  };

  const handlePointerCancel = () => {
    setIsDragging(false);
    setDragLiftDeg(0);
    dragStartYRef.current = null;
  };

  // ── 攤開全部檢視模式（方便截圖、列印或一次瀏覽全部） ──
  if (isFlatMode) {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[#676056]">
          <span>已全部攤開（共 {total} 張紙本紀錄）</span>
          <button
            type="button"
            onClick={() => setIsFlatMode(false)}
            className="font-medium text-[#22201D] underline decoration-[#22201D]/40 underline-offset-4 transition hover:text-[#D9381E] hover:decoration-[#D9381E]"
          >
            切換回 3D 活頁掀紙 ↺
          </button>
        </div>

        <div className="space-y-5">
          {sheets.map((sheet) => (
            <div
              key={sheet.id}
              className="paper-sheet rounded-[3px] px-6 py-7 sm:px-10 sm:py-8"
            >
              {sheet.content}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ── 3D 上掀式裝訂活頁模式 ──
  const liftedSheets = sheets.slice(0, activeIndex);
  const remainingSheets = sheets.slice(activeIndex + 1);

  return (
    <div className="space-y-3">
      {/* 活頁冊控制列 */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[#676056]">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] tracking-wider text-[#7A7267]">
            SHEET 0{activeIndex + 1} / 0{total}
          </span>
          <span className="text-[#C8C0B2]">·</span>
          <span>點擊或向上拉起紙角可掀開下一張分數紀錄</span>
        </div>

        <div className="flex items-center gap-3">
          {canFlipPrev && (
            <button
              type="button"
              onClick={flipPrev}
              className="text-[#5E574E] underline-offset-4 transition hover:text-[#22201D] hover:underline"
            >
              ↓ 蓋回上一張
            </button>
          )}
          <button
            type="button"
            onClick={() => setIsFlatMode(true)}
            className="text-[#5E574E] underline-offset-4 transition hover:text-[#22201D] hover:underline"
          >
            攤開全部
          </button>
        </div>
      </div>

      {/* 已向上掀開的紙張索引條（點擊可蓋回該張紙） */}
      {liftedSheets.length > 0 && (
        <div className="space-y-1">
          {liftedSheets.map((sheet, idx) => (
            <button
              key={sheet.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group flex w-full items-center justify-between rounded-t-[2px] border border-[#D4CCC0] bg-[#EFEBE2]/90 px-5 py-2 text-left text-xs transition hover:border-[#22201D]/45 hover:bg-[#F7F4EC]"
            >
              <span className="flex items-center gap-2.5 text-[#5A534A] group-hover:text-[#22201D]">
                <span className="font-mono text-[10px] text-[#8C8377]">
                  ↓ {sheet.code}
                </span>
                <span className="font-serif-title font-medium">
                  {sheet.title}
                </span>
                <span className="text-[11px] text-[#8E867B]">
                  （已掀開，點擊蓋回）
                </span>
              </span>
              <span
                className={`font-mono text-xs font-medium ${
                  sheet.summaryTone === "red"
                    ? "text-[#D9381E]"
                    : "text-[#4A443D]"
                }`}
              >
                {sheet.summaryScore}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* 3D 紙張堆疊舞台（CSS Grid 同格疊放，高度自動適應最長紙張） */}
      <div
        className="paper-3d-stage relative"
        style={{
          paddingBottom: `${remainingSheets.length * 14}px`,
        }}
      >
        <div className="grid">
          {sheets.map((sheet, index) => {
            const isLifted = index < activeIndex;
            const isActive = index === activeIndex;
            const depth = index - activeIndex; // > 0 代表壓在下方

            let transform = "translateY(0px) rotateX(0deg) scale(1)";
            let opacity = 1;
            let zIndex = 30;
            let filter = "none";
            let boxShadow =
              "0 2px 5px rgba(34, 32, 29, 0.06), 0 14px 28px -16px rgba(34, 32, 29, 0.16)";

            if (isLifted) {
              // 繞頂部樞軸向上掀翻超過 105 度並於翻過 75 度後收折淡出
              transform = "rotateX(108deg) translateY(-6px) translateZ(14px)";
              opacity = 0;
              zIndex = 40 + (activeIndex - index);
              boxShadow = "0 28px 36px -18px rgba(34, 32, 29, 0.3)";
            } else if (isActive) {
              const liftAngle = isDragging
                ? dragLiftDeg
                : isCornerHovered && canFlipNext
                  ? 7.5
                  : 0;
              transform = `rotateX(${liftAngle}deg) translateZ(${
                liftAngle > 0 ? 10 : 0
              }px)`;
              zIndex = 30;
              if (liftAngle > 0) {
                const shadowBlur = 26 + liftAngle * 0.7;
                const shadowOffset = 14 + liftAngle * 0.55;
                boxShadow = `0 ${shadowOffset}px ${shadowBlur}px -10px rgba(34, 32, 29, 0.24)`;
              }
            } else {
              // 壓在當前紙張下方的紙（露出立體紙張厚度與微陰影）
              const yOffset = depth * 12;
              const zOffset = -depth * 22;
              const scale = 1 - depth * 0.014;
              transform = `translateY(${yOffset}px) translateZ(${zOffset}px) scale(${scale})`;
              zIndex = 30 - depth;
              filter = `brightness(${Math.max(0.93, 1 - depth * 0.025)})`;
              boxShadow = "0 3px 10px -4px rgba(34, 32, 29, 0.12)";
            }

            // 跳多頁時的階梯延遲，讓每張紙依序掀開或蓋回；掀開時延後淡出以完整看見 3D 翻起過程
            const staggerMs = isLifted
              ? index * 55
              : isActive
                ? 0
                : Math.max(0, depth - 1) * 40;

            const transition = isDragging
              ? "none"
              : isLifted
                ? `transform 680ms cubic-bezier(0.22, 1, 0.36, 1) ${staggerMs}ms, opacity 260ms ease ${staggerMs + 220}ms, box-shadow 520ms ease ${staggerMs}ms`
                : `transform 680ms cubic-bezier(0.22, 1, 0.36, 1) ${staggerMs}ms, opacity 200ms ease ${staggerMs}ms, box-shadow 520ms ease ${staggerMs}ms, filter 460ms ease ${staggerMs}ms`;

            return (
              <div
                key={sheet.id}
                aria-hidden={!isActive}
                className={`paper-3d-sheet col-start-1 row-start-1 flex flex-col justify-between rounded-[3px] border border-[#D4CCC0] bg-[#FAF9F6] ${
                  isActive && canFlipNext ? "paper-corner-curl" : ""
                } ${isActive && isDragging ? "paper-3d-sheet-dragging" : ""}`}
                style={{
                  transform,
                  opacity,
                  zIndex,
                  filter,
                  boxShadow,
                  pointerEvents: isActive ? "auto" : "none",
                  transition,
                }}
              >
                {/* 紙張頂部活頁裝訂孔列 */}
                <div className="flex items-center justify-between border-b border-dashed border-[#DFD8CA] bg-[#F6F3EC] px-6 py-2.5 sm:px-10">
                  <div
                    aria-hidden="true"
                    className="flex items-center gap-6 sm:gap-10"
                  >
                    <span className="binder-hole" />
                    <span className="binder-hole" />
                    <span className="binder-hole hidden sm:inline-block" />
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-[#8A8176] uppercase">
                    Page {sheet.code} / 0{total}
                  </span>
                </div>

                {/* 紙張主內容 */}
                <div className="flex-1 px-6 py-6 sm:px-10 sm:py-8">
                  {sheet.content}
                </div>

                {/* 紙張底部：翻頁操控列 + 右下角可拖曳掀紙區 */}
                <div className="flex items-center justify-between border-t border-[#E6E0D4] px-6 py-3 sm:px-10">
                  <div className="text-[11px] text-[#8A8176]">
                    {canFlipPrev ? (
                      <button
                        type="button"
                        onClick={flipPrev}
                        className="underline-offset-4 transition hover:text-[#22201D] hover:underline"
                      >
                        ← 蓋回：{sheets[activeIndex - 1].title}
                      </button>
                    ) : (
                      <span>第一張 · 向下瀏覽或掀開此頁</span>
                    )}
                  </div>

                  {canFlipNext ? (
                    <button
                      type="button"
                      onMouseEnter={() => setIsCornerHovered(true)}
                      onMouseLeave={() => setIsCornerHovered(false)}
                      onPointerDown={handlePointerDown}
                      onPointerMove={handlePointerMove}
                      onPointerUp={handlePointerUp}
                      onPointerCancel={handlePointerCancel}
                      className="touch-none select-none pr-6 text-xs font-medium text-[#B82914] transition hover:text-[#D9381E]"
                    >
                      向上掀開 → {sheets[activeIndex + 1].title} ↑
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={resetStack}
                      className="text-xs font-medium text-[#22201D] underline decoration-[#22201D]/35 underline-offset-4 transition hover:text-[#D9381E] hover:decoration-[#D9381E]"
                    >
                      已至最後一張 · 全部蓋回第一張 ↺
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 疊在下方的其餘紙張快速頁籤（一目了然所有分數摘要，點擊直接掀開到該張） */}
      {remainingSheets.length > 0 && (
        <div className="space-y-1 pt-1">
          {remainingSheets.map((sheet, offset) => {
            const targetIdx = activeIndex + 1 + offset;
            return (
              <button
                key={sheet.id}
                type="button"
                onClick={() => setActiveIndex(targetIdx)}
                className="group flex w-full items-center justify-between rounded-b-[2px] border border-[#D4CCC0] bg-[#F7F4EC] px-5 py-2.5 text-left text-xs transition hover:-translate-y-0.5 hover:border-[#22201D]/45 hover:bg-[#FFFEFB] hover:shadow-sm"
              >
                <span className="flex items-center gap-2.5 text-[#4A443D] group-hover:text-[#22201D]">
                  <span className="font-mono text-[10px] text-[#8C8377]">
                    ↑ {sheet.code}
                  </span>
                  <span className="font-serif-title font-medium">
                    {sheet.title}
                  </span>
                  <span className="hidden text-[11px] text-[#8E867B] sm:inline">
                    （點擊掀開檢視）
                  </span>
                </span>
                <span
                  className={`font-mono text-xs font-semibold ${
                    sheet.summaryTone === "red"
                      ? "text-[#D9381E]"
                      : "text-[#22201D]"
                  }`}
                >
                  {sheet.summaryScore}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
