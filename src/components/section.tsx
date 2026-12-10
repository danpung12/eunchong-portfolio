import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  // true면 구역 구분 띠(surface-muted) 위에 둔다
  muted?: boolean;
  // true면 위쪽에 1px 구분선을 긋는다(같은 바탕의 구역이 이어질 때)
  divider?: boolean;
  children: ReactNode;
};

// 구역 공통 레이아웃: 위아래 여백(모바일 64px·데스크톱 96px)과 h2 제목
export function Section({ id, title, muted = false, divider = false, children }: SectionProps) {
  const titleId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={titleId} className={muted ? "bg-surface-muted" : undefined}>
      <div className="site-container">
        <div className={`py-16 lg:py-24 ${divider ? "border-t border-line" : ""}`}>
          <h2 id={titleId} className="text-section">
            {title}
          </h2>
          <div className="mt-8 lg:mt-10">{children}</div>
        </div>
      </div>
    </section>
  );
}
