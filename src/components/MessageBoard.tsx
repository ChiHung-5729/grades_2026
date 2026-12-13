"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageSquareText,
  PenLine,
  Send,
  UserCheck,
  UserRound,
} from "lucide-react";
import {
  postMessageAction,
  type PostMessageActionState,
} from "@/app/actions/messages";
import type { PublicMessage } from "@/types/database";

interface MessageBoardProps {
  initialMessages: PublicMessage[];
  studentName: string;
}

const initialState: PostMessageActionState = {};

function formatTimestamp(isoString: string): string {
  try {
    const date = new Date(isoString);
    return new Intl.DateTimeFormat("zh-TW", {
      timeZone: "Asia/Taipei",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(date);
  } catch {
    return isoString;
  }
}

export function MessageBoard({
  initialMessages,
  studentName,
}: MessageBoardProps) {
  const router = useRouter();
  const [messages, setMessages] = useState<PublicMessage[]>(initialMessages);
  const [content, setContent] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [showSuccessBanner, setShowSuccessBanner] = useState(false);
  const lastHandledIdRef = useRef<string | null>(null);

  const [state, formAction, isPending] = useActionState(
    postMessageAction,
    initialState
  );

  // 當伺服器重新整理帶來新初始資料時同步列表
  useEffect(() => {
    setMessages(initialMessages);
  }, [initialMessages]);

  // 留言成功後立即清空輸入框並加入列表頂端
  useEffect(() => {
    if (
      state.success &&
      state.postedMessage &&
      state.postedMessage.id !== lastHandledIdRef.current
    ) {
      const posted = state.postedMessage;
      lastHandledIdRef.current = posted.id;
      setMessages((prev) =>
        prev.some((m) => m.id === posted.id) ? prev : [posted, ...prev]
      );
      setContent("");
      setShowSuccessBanner(true);
      router.refresh();

      const timer = setTimeout(() => setShowSuccessBanner(false), 3500);
      return () => clearTimeout(timer);
    }
  }, [state, router]);

  return (
    <section id="message-board" className="space-y-6 pt-2">
      {/* 區塊標題 */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-score text-base text-[#D9381E]">
            Class Bulletin &amp; Sticky Notes
          </p>
          <h2 className="font-hand flex items-center gap-2 text-2xl font-bold text-[#262320] sm:text-3xl">
            <MessageSquareText className="h-6 w-6 text-[#D9381E]" />
            課程互動留言板
          </h2>
          <p className="mt-1 text-sm text-[#665E55]">
            歡迎在此提出分數疑問、課堂回饋或作品交流；老師的回覆會以紅筆手寫批註顯示在留言下方。
          </p>
        </div>
        <span className="rounded-full border border-[#E4DDD0] bg-[#FFFDF9] px-3 py-1 text-xs font-medium text-[#665E55]">
          共 {messages.length} 則公開留言
        </span>
      </div>

      {/* 發表留言卡片（筆記紙風格） */}
      <div className="paper-card overflow-hidden rounded-2xl">
        <div className="border-b border-[#ECE6DA] bg-[#FAF6EE] px-5 py-3 sm:px-6">
          <span className="font-hand text-sm font-bold text-[#4A433B]">
            寫一張新留言紙條
          </span>
        </div>

        <form action={formAction} className="p-5 sm:p-6">
          <div className="relative">
            <label htmlFor="message-content" className="sr-only">
              留言內容
            </label>
            <textarea
              id="message-content"
              name="content"
              rows={4}
              maxLength={1000}
              required
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="寫下想詢問的分數細節、上課心得或想跟大家分享的想法..."
              className="notebook-ruled w-full resize-y rounded-xl border border-[#D8CFC0] bg-[#FFFDF9] px-4 py-3 text-sm leading-8 text-[#262320] placeholder-[#A49B8F] transition focus:border-[#D9381E] focus:ring-2 focus:ring-[#D9381E]/15 focus:outline-none"
            />
            <span className="absolute right-3 bottom-2.5 rounded bg-[#FFFDF9]/90 px-1.5 text-[11px] text-[#8C8377]">
              {content.length} / 1000
            </span>
          </div>

          <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <label className="inline-flex cursor-pointer items-start gap-2.5 select-none">
              <input
                type="checkbox"
                name="isAnonymous"
                checked={isAnonymous}
                onChange={(e) => setIsAnonymous(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-[#C8BEB0] accent-[#D9381E]"
              />
              <span className="text-xs leading-relaxed text-[#574F46]">
                <strong className="font-semibold text-[#262320]">
                  以匿名方式顯示
                </strong>
                <span className="block text-[11px] text-[#7A7166]">
                  {isAnonymous
                    ? "前台將顯示為「匿名同學」（系統後端仍會紀錄真實學號供教師查閱）"
                    : `前台將顯示您的姓名：「${studentName}」`}
                </span>
              </span>
            </label>

            <button
              type="submit"
              disabled={isPending || content.trim().length === 0}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#262320] px-5 py-2.5 text-sm font-medium text-[#FAF9F6] shadow-sm transition hover:bg-[#3A3530] disabled:cursor-not-allowed disabled:opacity-55"
            >
              {isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  張貼中...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  張貼留言
                </>
              )}
            </button>
          </div>

          {state.error && (
            <div
              role="alert"
              className="mt-3 flex items-center gap-2 rounded-lg border border-[#D9381E]/35 bg-[#FDF0ED] px-3.5 py-2 text-xs text-[#B32813]"
            >
              <AlertCircle className="h-4 w-4 shrink-0 text-[#D9381E]" />
              <span>{state.error}</span>
            </div>
          )}

          {showSuccessBanner && (
            <div
              role="status"
              className="mt-3 flex items-center gap-2 rounded-lg border border-[#B7DFC1] bg-[#F2FAF4] px-3.5 py-2 text-xs text-[#236B36]"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>留言已成功張貼到課程留言板！</span>
            </div>
          )}
        </form>
      </div>

      {/* 留言清單（便利貼 / 筆記卡風格） */}
      {messages.length === 0 ? (
        <div className="paper-card rounded-2xl p-10 text-center">
          <p className="font-hand text-lg text-[#665E55]">
            目前還沒有任何留言，來貼上第一張便利貼吧！
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {messages.map((msg) => {
            const hasReply = Boolean(msg.teacher_reply?.trim());
            const isAnonDisplay = msg.display_name === "匿名同學";

            return (
              <article
                key={msg.id}
                className="sticky-note relative flex flex-col justify-between rounded-2xl p-5"
              >
                {/* 便利貼上方紙膠帶點綴 */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 left-1/2 h-4 w-16 -translate-x-1/2 -rotate-1 rounded-sm bg-[#E8D9A8]/65"
                />

                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-dashed border-[#E6D9A8] pb-2.5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-xs ${
                          isAnonDisplay
                            ? "bg-[#EFE7CC] text-[#7A6A3A]"
                            : "bg-[#EFEAE0] text-[#4A433B]"
                        }`}
                      >
                        {msg.is_mine ? (
                          <UserCheck className="h-3.5 w-3.5" />
                        ) : (
                          <UserRound className="h-3.5 w-3.5" />
                        )}
                      </span>
                      <span className="font-hand text-base font-bold text-[#262320]">
                        {msg.display_name}
                      </span>
                      {msg.is_mine && (
                        <span className="rounded-full bg-[#262320] px-2 py-0.5 text-[10px] font-medium text-[#FAF9F6]">
                          我
                        </span>
                      )}
                    </div>
                    <time
                      dateTime={msg.created_at}
                      className="text-[11px] text-[#8A7D5B]"
                    >
                      {formatTimestamp(msg.created_at)}
                    </time>
                  </div>

                  <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-[#2F2B26]">
                    {msg.content}
                  </p>
                </div>

                {/* 教師紅筆手寫批註回覆框 */}
                {hasReply && (
                  <div className="mt-4 rounded-xl border-2 border-dashed border-[#D9381E]/45 bg-[#FFF6F4] p-3.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#D9381E]">
                      <PenLine className="h-3.5 w-3.5" />
                      <span className="font-hand text-sm">老師回覆：</span>
                    </div>
                    <p className="font-hand mt-1 whitespace-pre-wrap text-sm leading-relaxed text-[#B82914]">
                      {msg.teacher_reply}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
