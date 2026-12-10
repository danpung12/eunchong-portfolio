import type { ReactNode } from "react";

interface HighlightProps {
  children: ReactNode;
}

/**
 * 대표 근거의 수치·결과 문구에만 사용하는 살구 형광펜.
 * 스크린리더에서도 강조 의미가 남도록 <strong>을 사용한다.
 */
export function Highlight({ children }: HighlightProps) {
  return <strong className="hl tabular-nums">{children}</strong>;
}
