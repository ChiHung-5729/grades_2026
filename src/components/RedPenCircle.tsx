import React from "react";

interface RedPenCircleProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * 手繪批改紅筆圈選效果（微傾手寫筆觸，呈現老師於紙本右上角圈分質感）
 */
export function RedPenCircle({ children, className = "" }: RedPenCircleProps) {
  return (
    <div
      className={`relative inline-flex -rotate-[2deg] items-center justify-center ${className}`}
    >
      <svg
        viewBox="0 0 216 136"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      >
        <path
          d="M 114 10 C 166 7, 205 29, 204 68 C 203 106, 159 127, 102 126 C 45 125, 10 103, 12 65 C 14 29, 60 12, 122 14 C 148 15, 169 21, 181 30"
          stroke="#D9381E"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.9"
        />
        <path
          d="M 36 27 C 16 42, 14 80, 39 105 C 66 130, 138 131, 178 109"
          stroke="#D9381E"
          strokeWidth="1.25"
          strokeLinecap="round"
          opacity="0.42"
        />
      </svg>
      <div className="relative z-10 flex flex-col items-center justify-center px-8 py-5">
        {children}
      </div>
    </div>
  );
}
