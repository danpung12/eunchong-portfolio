"use client";

import { useEffect, useRef, useState } from "react";

type CopyState = "idle" | "copied" | "failed";

const LABEL: Record<CopyState, string> = {
  idle: "주소 복사",
  copied: "복사했습니다",
  failed: "복사하지 못했습니다",
};

// 이메일 주소를 클립보드에 복사하고, 결과를 버튼 글자로 2초 동안 알려 준다
export function CopyEmailButton({ email, className }: { email: string; className?: string }) {
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef<number | undefined>(undefined);

  // 화면을 떠나면 되돌리기 타이머를 정리한다
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      // 권한이 없거나 HTTP 환경이면 복사가 막힌다. 주소는 바로 위에 보이므로 직접 선택할 수 있다
      setState("failed");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2000);
  }

  return (
    <button type="button" onClick={copy} className={className}>
      <span aria-live="polite">{LABEL[state]}</span>
    </button>
  );
}
