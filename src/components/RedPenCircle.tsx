import React from "react";

interface RedPenCircleProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * 手繪批改紅筆圈選效果（用於總分與等級標示）
 */
export function RedPenCircle({ children, className = "" }: RedPenCircleProps) {
  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
    >
      <svg
        viewBox="0 0 210 138"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      >
        {/* 主手繪紅筆橢圓圈 */}
        <path
          d="M 108 11 C 158 7, 198 30, 199 69 C 200 108, 156 129, 102 128 C 46 127, 10 105, 11 67 C 12 31, 56 13, 116 14 C 141 14, 162 20, 173 28"
          stroke="#D9381E"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.92"
        />
        {/* 筆壓二次輕描 */}
        <path
          d="M 38 25 C 18 40, 14 78, 36 105 C 62 132, 134 134, 174 111"
          stroke="#D9381E"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.48"
        />
      </svg>
      <div className="relative z-10 flex flex-col items-center justify-center px-8 py-5">
        {children}
      </div>
    </div>
  );
}
