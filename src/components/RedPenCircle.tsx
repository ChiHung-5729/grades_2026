import React from "react";

interface RedPenCircleProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * 手繪批改紅筆圈選效果（自適應寬高，避免三位數或小數總分壓線）
 */
export function RedPenCircle({ children, className = "" }: RedPenCircleProps) {
  return (
    <div
      className={`relative inline-flex max-w-full -rotate-[2deg] items-center justify-center ${className}`}
    >
      <svg
        viewBox="0 0 220 136"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      >
        <path
          d="M 116 9 C 170 6, 211 28, 210 68 C 209 107, 163 128, 104 127 C 45 126, 8 104, 10 66 C 12 29, 60 11, 124 13 C 151 14, 173 20, 185 29"
          stroke="#D9381E"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          opacity="0.9"
        />
        <path
          d="M 35 26 C 15 41, 13 80, 38 106 C 66 131, 141 132, 182 110"
          stroke="#D9381E"
          strokeWidth="1.25"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          opacity="0.42"
        />
      </svg>
      <div className="relative z-10 flex flex-col items-center justify-center px-10 py-6">
        {children}
      </div>
    </div>
  );
}
