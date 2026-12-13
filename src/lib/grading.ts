import type { AttendanceColumnKey, StudentRecord } from "@/types/database";

export interface AttendanceWeekMeta {
  key: AttendanceColumnKey;
  week: number;
  date: string;
  label: string;
}

export interface SemesterWeekItem {
  week: number;
  date: string;
  label: string;
  scored: boolean;
  key?: AttendanceColumnKey;
  note?: string;
}

/** 14 個計分週次（第 1 週 9/9 與第 10 週 11/11 不計分） */
export const ATTENDANCE_WEEKS: AttendanceWeekMeta[] = [
  { key: "w2_0916", week: 2, date: "9/16", label: "第 2 週 (9/16)" },
  { key: "w3_0923", week: 3, date: "9/23", label: "第 3 週 (9/23)" },
  { key: "w4_0930", week: 4, date: "9/30", label: "第 4 週 (9/30)" },
  { key: "w5_1007", week: 5, date: "10/7", label: "第 5 週 (10/7)" },
  { key: "w6_1014", week: 6, date: "10/14", label: "第 6 週 (10/14)" },
  { key: "w7_1021", week: 7, date: "10/21", label: "第 7 週 (10/21)" },
  { key: "w8_1028", week: 8, date: "10/28", label: "第 8 週 (10/28)" },
  { key: "w9_1104", week: 9, date: "11/4", label: "第 9 週 (11/4)" },
  { key: "w11_1118", week: 11, date: "11/18", label: "第 11 週 (11/18)" },
  { key: "w12_1125", week: 12, date: "11/25", label: "第 12 週 (11/25)" },
  { key: "w13_1202", week: 13, date: "12/2", label: "第 13 週 (12/2)" },
  { key: "w14_1209", week: 14, date: "12/9", label: "第 14 週 (12/9)" },
  { key: "w15_1216", week: 15, date: "12/16", label: "第 15 週 (12/16)" },
  { key: "w16_1223", week: 16, date: "12/23", label: "第 16 週 (12/23)" },
];

/** 完整 16 週課表對照（供出缺席總覽條呈現） */
export const FULL_SEMESTER_WEEKS: SemesterWeekItem[] = [
  { week: 1, date: "9/9", label: "第 1 週 (9/9)", scored: false, note: "不計分" },
  ...ATTENDANCE_WEEKS.slice(0, 8).map((w) => ({ ...w, scored: true })),
  {
    week: 10,
    date: "11/11",
    label: "第 10 週 (11/11)",
    scored: false,
    note: "不計分",
  },
  ...ATTENDANCE_WEEKS.slice(8).map((w) => ({ ...w, scored: true })),
];

export type AttendanceStatus = "present" | "absent" | "pending" | "unscored";

export interface AttendanceWeekResult {
  week: number;
  date: string;
  label: string;
  scored: boolean;
  status: AttendanceStatus;
}

export interface AttendanceSummary {
  score: number;
  maxScore: 15;
  baseScore: 1;
  attendedCount: number;
  absentCount: number;
  pendingCount: number;
  isZeroed: boolean;
  absentWeeks: AttendanceWeekMeta[];
  semesterWeeks: AttendanceWeekResult[];
}

export interface HomeworkItem {
  key: string;
  index: number;
  label: string;
  score: number;
  isMissing: boolean;
  isDropped: boolean;
}

export interface HomeworkSummary {
  items: HomeworkItem[];
  countedTotal: number;
  maxScore: 40;
  keepCount: 4;
  droppedCount: number;
}

export interface NthuGradeRow {
  grade: string;
  rangeLabel: string;
  gpa: string;
  convertedScore: number;
  minScore: number;
  maxScore: number | null;
  note?: string;
}

/** 清華大學等級制成績與百分制換算對照表 */
export const NTHU_GRADE_SCALE: NthuGradeRow[] = [
  {
    grade: "A+",
    rangeLabel: "90~100（含超過 100）",
    gpa: "4.3",
    convertedScore: 95,
    minScore: 90,
    maxScore: null,
  },
  {
    grade: "A",
    rangeLabel: "85~89",
    gpa: "4.0",
    convertedScore: 87,
    minScore: 85,
    maxScore: 89,
  },
  {
    grade: "A−",
    rangeLabel: "80~84",
    gpa: "3.7",
    convertedScore: 82,
    minScore: 80,
    maxScore: 84,
  },
  {
    grade: "B+",
    rangeLabel: "77~79",
    gpa: "3.3",
    convertedScore: 78,
    minScore: 77,
    maxScore: 79,
  },
  {
    grade: "B",
    rangeLabel: "73~76",
    gpa: "3.0",
    convertedScore: 75,
    minScore: 73,
    maxScore: 76,
  },
  {
    grade: "B−",
    rangeLabel: "70~72",
    gpa: "2.7",
    convertedScore: 71,
    minScore: 70,
    maxScore: 72,
    note: "研究生及格標準",
  },
  {
    grade: "C+",
    rangeLabel: "67~69",
    gpa: "2.3",
    convertedScore: 68,
    minScore: 67,
    maxScore: 69,
  },
  {
    grade: "C",
    rangeLabel: "63~66",
    gpa: "2.0",
    convertedScore: 65,
    minScore: 63,
    maxScore: 66,
  },
  {
    grade: "C−",
    rangeLabel: "60~62",
    gpa: "1.7",
    convertedScore: 61,
    minScore: 60,
    maxScore: 62,
    note: "學士班及格標準",
  },
  {
    grade: "D",
    rangeLabel: "50~59",
    gpa: "1.0",
    convertedScore: 55,
    minScore: 50,
    maxScore: 59,
  },
  {
    grade: "F",
    rangeLabel: "1~49",
    gpa: "0.0",
    convertedScore: 49,
    minScore: 1,
    maxScore: 49,
  },
  {
    grade: "X",
    rangeLabel: "0",
    gpa: "0.0",
    convertedScore: 0,
    minScore: 0,
    maxScore: 0,
  },
];

export interface GradeReport {
  student: {
    id: string;
    name: string;
    email: string;
    studentId: string;
  };
  attendance: AttendanceSummary;
  homework: HomeworkSummary;
  midterm: number;
  final: number;
  bonusPoints: number;
  bonusNote: string | null;
  totalScore: number;
  letterGrade: NthuGradeRow;
}

export function roundScore(value: number): number {
  return Math.round(value * 100) / 100;
}

export function parseNumericScore(value: unknown): number {
  if (value === null || value === undefined || value === "") {
    return 0;
  }
  const num = Number(value);
  if (!Number.isFinite(num)) {
    return 0;
  }
  return roundScore(num);
}

/**
 * 出席分數計算：
 * - 共 14 個計分週次（true = 出席 +1 分；false = 缺席；null/undefined = 尚未上課，不加分亦不計缺席）
 * - 基本分 1 分，滿分 15 分
 * - 若明確為 false 的缺席次數達 5 次（含以上），出席總分直接歸零（0 分）
 */
export function calculateAttendance(
  student: Partial<StudentRecord>
): AttendanceSummary {
  let attendedCount = 0;
  let absentCount = 0;
  let pendingCount = 0;
  const absentWeeks: AttendanceWeekMeta[] = [];

  for (const week of ATTENDANCE_WEEKS) {
    const raw = student[week.key];
    if (raw === true) {
      attendedCount += 1;
    } else if (raw === false) {
      absentCount += 1;
      absentWeeks.push(week);
    } else {
      pendingCount += 1;
    }
  }

  const isZeroed = absentCount >= 5;
  const score = isZeroed ? 0 : Math.min(15, attendedCount + 1);

  const semesterWeeks: AttendanceWeekResult[] = FULL_SEMESTER_WEEKS.map(
    (item) => {
      if (!item.scored || !item.key) {
        return {
          week: item.week,
          date: item.date,
          label: item.label,
          scored: false,
          status: "unscored",
        };
      }
      const raw = student[item.key];
      const status: AttendanceStatus =
        raw === true ? "present" : raw === false ? "absent" : "pending";
      return {
        week: item.week,
        date: item.date,
        label: item.label,
        scored: true,
        status,
      };
    }
  );

  return {
    score,
    maxScore: 15,
    baseScore: 1,
    attendedCount,
    absentCount,
    pendingCount,
    isZeroed,
    absentWeeks,
    semesterWeeks,
  };
}

/**
 * 小作業分數計算：
 * - 讀取 hw1 ~ hw5（若未來擴充 hw6 以上欄位亦自動偵測）
 * - 只取最高的 4 次加總（5 次時剔除最低 1 次；超過 5 次時剔除最低的 N-4 次，如 6 次剔除最低 2 次）
 * - null 或未輸入一律視為 0（標註為未交）
 */
export function calculateHomework(
  student: Partial<StudentRecord>
): HomeworkSummary {
  const dynamicKeys = Object.keys(student)
    .filter((k) => /^hw\d+$/.test(k))
    .map((k) => ({ key: k, num: Number(k.slice(2)) }))
    .filter((item) => Number.isInteger(item.num) && item.num >= 1);

  const keySet = new Map<number, string>([
    [1, "hw1"],
    [2, "hw2"],
    [3, "hw3"],
    [4, "hw4"],
    [5, "hw5"],
  ]);

  for (const item of dynamicKeys) {
    keySet.set(item.num, item.key);
  }

  const sortedEntries = Array.from(keySet.entries()).sort((a, b) => a[0] - b[0]);

  const rawItems = sortedEntries.map(([num, key], idx) => {
    const score = parseNumericScore(student[key]);
    return {
      key,
      index: idx,
      label: `小作業 ${num}`,
      score,
      isMissing: score === 0,
      isDropped: false,
    };
  });

  const keepCount = 4;
  const dropCount = Math.max(0, rawItems.length - keepCount);

  if (dropCount > 0) {
    // 依分數由低到高排序，同分時優先剔除較後面的作業，確保穩定唯一
    const indicesToDrop = [...rawItems]
      .sort((a, b) => {
        if (a.score !== b.score) return a.score - b.score;
        return b.index - a.index;
      })
      .slice(0, dropCount)
      .map((item) => item.index);

    const dropSet = new Set(indicesToDrop);
    for (const item of rawItems) {
      if (dropSet.has(item.index)) {
        item.isDropped = true;
      }
    }
  }

  const countedTotal = roundScore(
    rawItems
      .filter((item) => !item.isDropped)
      .reduce((acc, item) => acc + item.score, 0)
  );

  return {
    items: rawItems,
    countedTotal,
    maxScore: 40,
    keepCount: 4,
    droppedCount: dropCount,
  };
}

/**
 * 依據清華大學等級制成績與百分制換算對照表取得對應等級。
 * 0 分（含以下）為 X；大於 0 分以四捨五入後對照級距（避免小數如 89.5 落入空隙，同時 0 < 分數 < 0.5 仍歸類為 F）。
 */
export function getNthuGrade(totalScore: number): NthuGradeRow {
  if (totalScore <= 0) {
    return NTHU_GRADE_SCALE[NTHU_GRADE_SCALE.length - 1]; // X
  }

  const rounded = Math.round(totalScore);
  if (rounded >= 90) return NTHU_GRADE_SCALE[0]; // A+
  if (rounded >= 85) return NTHU_GRADE_SCALE[1]; // A
  if (rounded >= 80) return NTHU_GRADE_SCALE[2]; // A−
  if (rounded >= 77) return NTHU_GRADE_SCALE[3]; // B+
  if (rounded >= 73) return NTHU_GRADE_SCALE[4]; // B
  if (rounded >= 70) return NTHU_GRADE_SCALE[5]; // B−
  if (rounded >= 67) return NTHU_GRADE_SCALE[6]; // C+
  if (rounded >= 63) return NTHU_GRADE_SCALE[7]; // C
  if (rounded >= 60) return NTHU_GRADE_SCALE[8]; // C−
  if (rounded >= 50) return NTHU_GRADE_SCALE[9]; // D
  return NTHU_GRADE_SCALE[10]; // F
}

/**
 * 產生完整個人成績單資料。
 */
export function buildGradeReport(student: StudentRecord): GradeReport {
  const attendance = calculateAttendance(student);
  const homework = calculateHomework(student);
  const midterm = parseNumericScore(student.midterm);
  const final = parseNumericScore(student.final);
  const bonusPoints = parseNumericScore(student.bonus_points);
  const bonusNote = student.bonus_note?.trim() ? student.bonus_note.trim() : null;

  const totalScore = roundScore(
    attendance.score + homework.countedTotal + midterm + final + bonusPoints
  );
  const letterGrade = getNthuGrade(totalScore);

  return {
    student: {
      id: student.id,
      name: student.name,
      email: student.email,
      studentId: student.student_id,
    },
    attendance,
    homework,
    midterm,
    final,
    bonusPoints,
    bonusNote,
    totalScore,
    letterGrade,
  };
}

export function formatScore(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1).replace(/\.0$/, "");
}
