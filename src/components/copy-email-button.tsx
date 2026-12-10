"use client";

import { useEffect, useRef, useState } from "react";

type CopyStatus = "idle" | "copied" | "failed";

const messages: Record<CopyStatus, string> = {
  idle: "",
  copied: "이메일 주소를 복사했어요",
  failed: "복사하지 못했어요. 주소를 직접 선택해 주세요",
};

// 이메일 주소 복사 버튼. 결과는 버튼 옆 상태 문구(role="status")로 보여 주고 스크린리더에도 알린다
export function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus("idle"), 3000);
  }

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex min-h-11 items-center justify-center rounded-button border border-line-strong bg-surface px-4 text-[0.9375rem] font-semibold transition-colors duration-150 hover:border-muted"
      >
        주소 복사
      </button>
      <p role="status" className="text-caption text-muted">
        {messages[status]}
      </p>
    </div>
  );
}
