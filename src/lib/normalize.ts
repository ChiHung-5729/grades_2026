/**
 * 去除姓名中的所有空白（包含半形空白、全形空白 \u3000 與定位字元），
 * 讓資料庫的「蔡壹」與輸入「蔡  壹」皆可正確比對。
 */
export function normalizeName(value: string): string {
  return value.replace(/[\s\u3000]+/g, "").toLowerCase();
}

/**
 * 去除信箱前後空白並轉為小寫。
 */
export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

/**
 * 去除學號前後空白並統一大寫，避免大小寫差異造成登入失敗。
 */
export function normalizeStudentId(value: string): string {
  return value.trim().toUpperCase();
}

/**
 * 遮罩學號，用於匿名顯示選項預覽或備用（例如 114012334 -> 114****34）。
 */
export function maskStudentId(studentId: string): string {
  const clean = studentId.trim();
  if (clean.length <= 4) {
    return "匿名同學";
  }
  const prefix = clean.slice(0, 3);
  const suffix = clean.slice(-2);
  const stars = "*".repeat(Math.max(3, clean.length - 5));
  return `${prefix}${stars}${suffix}`;
}
