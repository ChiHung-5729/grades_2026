"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";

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
      title="重新讀取最新成績"
      className="py-1 text-sm text-[#5E574E] underline-offset-4 transition hover:text-[#22201D] hover:underline disabled:opacity-50"
    >
      {isPending ? "更新中..." : "重新整理"}
    </button>
  );
}
