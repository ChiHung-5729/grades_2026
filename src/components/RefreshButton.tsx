"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { RefreshCw } from "lucide-react";

export function RefreshButton() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleRefresh = () => {
    startTransition(() => {
      router.refresh();
    });
  };

  return (
    <button
      type="button"
      onClick={handleRefresh}
      disabled={isPending}
      title="從資料庫重新讀取最新成績與留言"
      className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8CFC0] bg-white px-3 py-1.5 text-xs font-medium text-[#4A433B] transition hover:border-[#262320]/40 hover:text-[#262320] disabled:opacity-60"
    >
      <RefreshCw className={`h-3.5 w-3.5 ${isPending ? "animate-spin" : ""}`} />
      <span className="hidden sm:inline">
        {isPending ? "更新中..." : "重新整理"}
      </span>
    </button>
  );
}
