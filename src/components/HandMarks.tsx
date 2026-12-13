import React from "react";

/** 手繪紅筆雙底線（置於重點分數下方） */
export function HandDoubleUnderline({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 88 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <path
        d="M 3 5.5 C 24 3.5, 58 4.2, 85 4.8"
        stroke="#D9381E"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.88"
      />
      <path
        d="M 8 10.5 C 32 9.4, 62 9.8, 82 10.6"
        stroke="#D9381E"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.72"
      />
    </svg>
  );
}

/** 手繪細波浪紅筆底線（用於強調警示或小標題） */
export function HandWavyUnderline({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 110 10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <path
        d="M 2 6 Q 11 1.5, 20 5.5 T 38 5.5 T 56 5.5 T 74 5.5 T 92 5.5 T 108 5"
        stroke="#D9381E"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.78"
      />
    </svg>
  );
}

/** 手繪打勾（點名出席標記） */
export function HandCheckMark({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="出席"
      className={className}
    >
      <path
        d="M 4.5 13.2 C 6.8 15.2, 8.6 17.4, 9.8 19 C 12.2 14.3, 15.6 9.3, 20.2 5.2"
        stroke="#1F3552"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** 手繪紅筆叉號（點名缺席標記） */
export function HandRedCross({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="未出席"
      className={className}
    >
      <path
        d="M 5.5 6 C 9.8 10.2, 14.1 14.4, 18.6 18.5"
        stroke="#D9381E"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M 18.2 5.4 C 14.3 9.7, 10.1 14.2, 5.4 18.8"
        stroke="#D9381E"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** 手繪紅筆斜劃線（劃掉剔除的小作業分數） */
export function HandRedSlash({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 96 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <path
        d="M 6 28 C 32 21, 64 13, 91 7"
        stroke="#D9381E"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.92"
      />
      <path
        d="M 14 31 C 38 24, 67 17, 86 12"
        stroke="#D9381E"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}

/** 手繪紅筆小星星（滿分作業或額外加分旁的小記號） */
export function HandRedStar({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M 12.2 3.2 L 14.5 9.1 L 20.8 9.4 L 15.8 13.2 L 17.5 19.3 L 12 15.6 L 6.4 19.2 L 8.2 13.1 L 3.3 9.3 L 9.6 9.1 Z"
        stroke="#D9381E"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="rgba(217, 56, 30, 0.08)"
      />
    </svg>
  );
}

/** 手繪彎曲指示箭頭（加分便箋用） */
export function HandCurvedArrow({ className = "h-6 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 42 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M 38 4 C 31 15, 20 20, 6 19"
        stroke="#D9381E"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M 12 14 L 5.5 19.2 L 12.5 23.5"
        stroke="#D9381E"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.8"
      />
    </svg>
  );
}
