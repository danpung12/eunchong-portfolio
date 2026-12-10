import type { ReactNode } from "react";

// 형광펜 강조. 스크린리더에서도 강조 의미가 남도록 <strong>으로 감싼다(DESIGN.md 3절)
export function Highlight({ children }: { children: ReactNode }) {
  return <strong className="hl">{children}</strong>;
}
