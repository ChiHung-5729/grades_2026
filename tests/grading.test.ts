import test from "node:test";
import assert from "node:assert/strict";
import {
  normalizeEmail,
  normalizeName,
  normalizeStudentId,
} from "../src/lib/normalize";
import {
  buildGradeReport,
  calculateAttendance,
  calculateHomework,
  getNthuGrade,
} from "../src/lib/grading";
import type { StudentRecord } from "../src/types/database";

function makeBaseStudent(
  overrides: Partial<StudentRecord> = {}
): StudentRecord {
  return {
    id: "uuid-1",
    name: "蔡壹",
    email: "tsai@gapp.nthu.edu.tw",
    student_id: "114012334",
    w2_0916: null,
    w3_0923: null,
    w4_0930: null,
    w5_1007: null,
    w6_1014: null,
    w7_1021: null,
    w8_1028: null,
    w9_1104: null,
    w11_1118: null,
    w12_1125: null,
    w13_1202: null,
    w14_1209: null,
    w15_1216: null,
    w16_1223: null,
    hw1: null,
    hw2: null,
    hw3: null,
    hw4: null,
    hw5: null,
    midterm: null,
    final: null,
    bonus_points: null,
    bonus_note: null,
    ...overrides,
  };
}

test("normalizeName 忽略前後與中間所有空白（含全形空白）", () => {
  assert.equal(normalizeName("蔡壹"), normalizeName("  蔡  壹 "));
  assert.equal(normalizeName("蔡壹"), normalizeName("蔡\u3000壹"));
  assert.equal(normalizeEmail("  Test@GAPP.NTHU.EDU.TW "), "test@gapp.nthu.edu.tw");
  assert.equal(normalizeStudentId("  b11401234 "), "B11401234");
});

test("出席計算：null 視為尚未上課，既不加分亦不計入缺席", () => {
  const result = calculateAttendance(
    makeBaseStudent({
      w2_0916: true,
      w3_0923: true,
      w4_0930: false,
      w5_1007: null,
      w6_1014: null,
    })
  );

  assert.equal(result.attendedCount, 2);
  assert.equal(result.absentCount, 1);
  assert.equal(result.pendingCount, 11);
  assert.equal(result.isZeroed, false);
  // 2 週出席 + 1 基本分 = 3
  assert.equal(result.score, 3);
  assert.deepEqual(
    result.absentWeeks.map((w) => w.label),
    ["第 4 週 (9/30)"]
  );
});

test("出席計算：全出席滿分 15 分", () => {
  const result = calculateAttendance(
    makeBaseStudent({
      w2_0916: true,
      w3_0923: true,
      w4_0930: true,
      w5_1007: true,
      w6_1014: true,
      w7_1021: true,
      w8_1028: true,
      w9_1104: true,
      w11_1118: true,
      w12_1125: true,
      w13_1202: true,
      w14_1209: true,
      w15_1216: true,
      w16_1223: true,
    })
  );

  assert.equal(result.score, 15);
  assert.equal(result.isZeroed, false);
  assert.equal(result.absentWeeks.length, 0);
});

test("出席計算：false 累計達 5 次直接歸零，且只列出 false 週次", () => {
  const result = calculateAttendance(
    makeBaseStudent({
      w2_0916: true,
      w3_0923: true,
      w4_0930: false,
      w5_1007: false,
      w6_1014: false,
      w12_1125: false,
      w15_1216: false,
      w16_1223: null,
    })
  );

  assert.equal(result.absentCount, 5);
  assert.equal(result.isZeroed, true);
  assert.equal(result.score, 0);
  assert.deepEqual(
    result.absentWeeks.map((w) => w.label),
    [
      "第 4 週 (9/30)",
      "第 5 週 (10/7)",
      "第 6 週 (10/14)",
      "第 12 週 (11/25)",
      "第 15 週 (12/16)",
    ]
  );
});

test("小作業計算：5 次取最高 4 次，null 視為 0 分 / 未交並剔除最低 1 次", () => {
  const hw = calculateHomework(
    makeBaseStudent({
      hw1: 9,
      hw2: 8.5,
      hw3: null,
      hw4: 10,
      hw5: 7.5,
    })
  );

  assert.equal(hw.countedTotal, 35);
  assert.equal(hw.droppedCount, 1);
  const hw3 = hw.items.find((i) => i.key === "hw3");
  assert.equal(hw3?.isMissing, true);
  assert.equal(hw3?.isDropped, true);
});

test("小作業計算：若未來擴充至 6 次，自動剔除最低 2 次維持取最高 4 次", () => {
  const hw = calculateHomework(
    makeBaseStudent({
      hw1: 10,
      hw2: 6,
      hw3: 9,
      hw4: 8,
      hw5: 5,
      hw6: 9.5,
    })
  );

  assert.equal(hw.items.length, 6);
  assert.equal(hw.droppedCount, 2);
  assert.equal(hw.countedTotal, 36.5);
  assert.deepEqual(
    hw.items.filter((i) => i.isDropped).map((i) => i.key).sort(),
    ["hw2", "hw5"]
  );
});

test("清華大學等級制換算對照表邊界值測試", () => {
  assert.equal(getNthuGrade(105).grade, "A+");
  assert.equal(getNthuGrade(90).grade, "A+");
  assert.equal(getNthuGrade(89.5).grade, "A+");
  assert.equal(getNthuGrade(89).grade, "A");
  assert.equal(getNthuGrade(85).grade, "A");
  assert.equal(getNthuGrade(80).grade, "A−");
  assert.equal(getNthuGrade(77).grade, "B+");
  assert.equal(getNthuGrade(73).grade, "B");
  assert.equal(getNthuGrade(70).grade, "B−");
  assert.equal(getNthuGrade(67).grade, "C+");
  assert.equal(getNthuGrade(63).grade, "C");
  assert.equal(getNthuGrade(60).grade, "C−");
  assert.equal(getNthuGrade(50).grade, "D");
  assert.equal(getNthuGrade(49).grade, "F");
  assert.equal(getNthuGrade(0.3).grade, "F");
  assert.equal(getNthuGrade(0).grade, "X");
});

test("總分計算整合測試", () => {
  const report = buildGradeReport(
    makeBaseStudent({
      w2_0916: true,
      w3_0923: true,
      w4_0930: true,
      w5_1007: true,
      w6_1014: true,
      w7_1021: true,
      w8_1028: true,
      w9_1104: true,
      w11_1118: true,
      w12_1125: true,
      hw1: 9,
      hw2: 9,
      hw3: 8,
      hw4: 10,
      hw5: 5,
      midterm: 18,
      final: 19,
      bonus_points: 5,
      bonus_note: "參加校外媒體藝術徵件 +5",
    })
  );

  // 出席: 10 + 1 = 11
  // 小作業: 9 + 9 + 8 + 10 = 36 (剔除 hw5 = 5)
  // 期中: 18, 期末: 19, 加分: 5
  // 總分 = 11 + 36 + 18 + 19 + 5 = 89 -> A
  assert.equal(report.attendance.score, 11);
  assert.equal(report.homework.countedTotal, 36);
  assert.equal(report.totalScore, 89);
  assert.equal(report.letterGrade.grade, "A");
  assert.equal(report.bonusNote, "參加校外媒體藝術徵件 +5");
});
