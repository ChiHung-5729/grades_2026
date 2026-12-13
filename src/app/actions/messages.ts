"use server";

import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/session";
import { getSupabaseServerClient } from "@/lib/supabase";
import type { MessageRecord, PublicMessage } from "@/types/database";

export interface PostMessageActionState {
  error?: string;
  success?: boolean;
  postedMessage?: PublicMessage;
}

export async function postMessageAction(
  _prevState: PostMessageActionState,
  formData: FormData
): Promise<PostMessageActionState> {
  const session = await getSession();
  if (!session) {
    return {
      error: "登入狀態已過期，請重新登入後再發表留言。",
    };
  }

  const rawContent = String(formData.get("content") ?? "");
  const content = rawContent.trim();
  const isAnonymous = formData.get("isAnonymous") === "on";

  if (!content) {
    return {
      error: "請輸入留言內容後再送出。",
    };
  }

  if (content.length > 1000) {
    return {
      error: "留言內容請勿超過 1000 字。",
    };
  }

  try {
    const supabase = getSupabaseServerClient();

    // 重新確認學生資料，確保紀錄資料庫中最新的真實 student_id 與姓名
    const { data: student, error: studentError } = await supabase
      .from("students")
      .select("id, name, student_id")
      .eq("id", session.studentUuid)
      .maybeSingle();

    if (studentError || !student) {
      return {
        error: "無法驗證學生身分，請重新登入。",
      };
    }

    const displayName = isAnonymous ? "匿名同學" : student.name.trim();

    const { data: inserted, error: insertError } = await supabase
      .from("messages")
      .insert({
        student_id: student.student_id.trim(),
        display_name: displayName,
        content,
        is_visible: true,
      })
      .select("id, display_name, content, teacher_reply, created_at")
      .single();

    if (insertError || !inserted) {
      console.error("Insert message error:", insertError);
      return {
        error: "留言發表失敗，請稍後再試。",
      };
    }

    const row = inserted as Omit<MessageRecord, "student_id" | "is_visible">;

    revalidatePath("/dashboard");

    return {
      success: true,
      postedMessage: {
        id: row.id,
        display_name: row.display_name,
        content: row.content,
        teacher_reply: row.teacher_reply ?? null,
        created_at: row.created_at,
        is_mine: true,
      },
    };
  } catch (err) {
    console.error("Post message unexpected error:", err);
    return {
      error: "系統發生錯誤，請稍後再試。",
    };
  }
}
