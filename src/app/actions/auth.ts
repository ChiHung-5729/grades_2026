"use server";

import { redirect } from "next/navigation";
import { getSupabaseServerClient } from "@/lib/supabase";
import {
  normalizeEmail,
  normalizeName,
  normalizeStudentId,
} from "@/lib/normalize";
import { clearSessionCookie, setSessionCookie } from "@/lib/session";
import type { StudentRecord } from "@/types/database";

export interface LoginActionState {
  error?: string;
}

function escapeIlikePattern(value: string): string {
  return value.replace(/[\\%_]/g, "\\$&");
}

export async function loginAction(
  _prevState: LoginActionState,
  formData: FormData
): Promise<LoginActionState> {
  const rawName = String(formData.get("name") ?? "");
  const rawEmail = String(formData.get("email") ?? "");
  const rawStudentId = String(formData.get("studentId") ?? "");

  const normName = normalizeName(rawName);
  const normEmail = normalizeEmail(rawEmail);
  const normStudentId = normalizeStudentId(rawStudentId);

  if (!normName || !normEmail || !normStudentId) {
    return {
      error: "請完整填寫「姓名」、「信箱」與「學號」。",
    };
  }

  let matchedStudent: StudentRecord | null = null;

  try {
    const supabase = getSupabaseServerClient();
    const pattern = `%${escapeIlikePattern(normStudentId)}%`;

    const { data, error } = await supabase
      .from("students")
      .select("id, name, email, student_id")
      .ilike("student_id", pattern)
      .limit(20);

    if (error) {
      console.error("Supabase login query error:", error);
      return {
        error: "系統連線異常，請稍後再試或聯繫授課教師。",
      };
    }

    const candidates = (data ?? []) as Pick<
      StudentRecord,
      "id" | "name" | "email" | "student_id"
    >[];

    const found = candidates.find(
      (row) =>
        normalizeStudentId(row.student_id ?? "") === normStudentId &&
        normalizeEmail(row.email ?? "") === normEmail &&
        normalizeName(row.name ?? "") === normName
    );

    if (found) {
      matchedStudent = found as StudentRecord;
    }
  } catch (err) {
    console.error("Login unexpected error:", err);
    return {
      error: "伺服器設定異常，請確認環境變數設定是否完整。",
    };
  }

  if (!matchedStudent) {
    return {
      error: "查無相符的學生資料，請確認姓名、信箱與學號皆與修課名單一致。",
    };
  }

  await setSessionCookie({
    studentUuid: matchedStudent.id,
    studentId: matchedStudent.student_id.trim(),
    name: matchedStudent.name.trim(),
    email: matchedStudent.email.trim(),
  });

  redirect("/dashboard");
}

export async function logoutAction(): Promise<void> {
  await clearSessionCookie();
  redirect("/");
}
