"use client";

import { useEffect, useRef, useState } from "react";

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("error");
    }

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setStatus("idle"), 2000);
  }

  return (
    <span className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-button border border-line-strong bg-surface px-4 text-[0.875rem] font-semibold text-text transition-colors duration-150 hover:border-text hover:bg-surface-muted"
      >
        {status === "copied" ? "복사됨" : "이메일 복사"}
      </button>
      <span className="sr-only" aria-live="polite">
        {status === "copied"
          ? `${email} 주소가 클립보드에 복사되었습니다.`
          : status === "error"
            ? "이메일 복사에 실패했습니다. 직접 선택해 복사해 주세요."
            : ""}
      </span>
    </span>
  );
}
