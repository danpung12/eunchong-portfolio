"use client";

import { useState } from "react";

interface CopyEmailButtonProps {
  email: string;
  variant?: "light" | "dark";
}

// 이메일 주소를 클립보드에 복사하고 짧은 확인 상태를 보여 준다
export function CopyEmailButton({ email, variant = "light" }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // 클립보드 권한이 막힌 환경에서는 메일 앱 열기로 폴백한다
      window.location.href = `mailto:${email}`;
    }
  }

  const baseClass =
    "inline-flex cursor-pointer items-center justify-center gap-2 rounded-[10px] px-4 py-2.5 text-sm font-semibold transition-colors";
  const variantClass =
    variant === "dark"
      ? "border border-[#3A3C44] bg-[#2A2C32] text-[#F7F4EF] hover:border-[#555864] hover:bg-[#33363E]"
      : "border border-[#DED6CA] bg-white text-[#1F2024] hover:border-[#C8BEB0] hover:bg-[#F9F6F1]";

  return (
    <button type="button" onClick={handleCopy} className={`${baseClass} ${variantClass}`} aria-live="polite">
      {copied ? (
        <>
          <svg
            viewBox="0 0 16 16"
            fill="none"
            className="h-4 w-4 shrink-0 text-[#2458D3]"
            aria-hidden="true"
          >
            <path
              d="M3.5 8.5L6.5 11.5L12.5 4.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>복사됨</span>
        </>
      ) : (
        <>
          <svg
            viewBox="0 0 16 16"
            fill="none"
            className="h-4 w-4 shrink-0 opacity-75"
            aria-hidden="true"
          >
            <rect x="5.5" y="5.5" width="7.5" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
            <path
              d="M3.5 10.5H3C2.45 10.5 2 10.05 2 9.5V3C2 2.45 2.45 2 3 2H9.5C10.05 2 10.5 2.45 10.5 3V3.5"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
          <span>이메일 복사</span>
        </>
      )}
    </button>
  );
}
