"use server";

import { getSession } from "@/lib/session";
import { getSupabaseServerClient } from "@/lib/supabase";

export interface SubmitFeedbackState {
  error?: string;
  success?: boolean;
  submittedAt?: number;
}

export async function submitFeedbackAction(
  _prevState: SubmitFeedbackState,
  formData: FormData
): Promise<SubmitFeedbackState> {
  const session = await getSession();
  if (!session) {
    return {
      error: "登入狀態已失效，請重新登入後再送出回饋。",
    };
  }

  const content = String(formData.get("content") ?? "").trim();

  if (!content) {
    return {
      error: "請先輸入意見回饋內容再送出。",
    };
  }

  if (content.length > 1000) {
    return {
      error: "回饋內容請控制在 1000 字以內。",
    };
  }

  try {
    const supabase = getSupabaseServerClient();

    const { data: student, error: studentError } = await supabase
      .from("students")
      .select("id, student_id")
      .eq("id", session.studentUuid)
      .maybeSingle();

    if (studentError || !student) {
      return {
        error: "無法驗證學生身分，請重新登入。",
      };
    }

    // 一律採匿名寫入，前台不公開顯示，僅供授課教師於資料庫後台查閱
    const { error: insertError } = await supabase.from("messages").insert({
      student_id: student.student_id.trim(),
      display_name: "匿名同學",
      content,
      is_visible: true,
    });

    if (insertError) {
      console.error("Insert feedback error:", insertError);
      return {
        error: "送出失敗，請稍後再試。",
      };
    }

    return {
      success: true,
      submittedAt: Date.now(),
    };
  } catch (err) {
    console.error("Submit feedback unexpected error:", err);
    return {
      error: "系統發生異常，請稍後再試。",
    };
  }
}
