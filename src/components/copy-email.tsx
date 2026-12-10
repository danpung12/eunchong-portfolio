"use client";

import { useState } from "react";

// 복사 권한이 없으면 화면의 주소를 직접 복사할 수 있도록 안내한다.
export function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("주소를 복사했습니다.");
    } catch {
      setMessage("위 이메일 주소를 선택해 복사해 주세요.");
    }
  }
  return (
    <div className="copy-email">
      <button type="button" onClick={copyEmail}>
        <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="7" y="7" width="10" height="10" rx="2" /><path d="M12 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h1" />
        </svg>
        주소 복사
      </button>
      <span role="status">{message}</span>
    </div>
  );
}
