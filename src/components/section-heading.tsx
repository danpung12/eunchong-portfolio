import type { ReactNode } from "react";

interface SectionHeadingProps {
  id: string;
  title: string;
  description?: ReactNode;
  tone?: "light" | "dark";
}

// 구역 제목: 파란 펜색 마침표 제목 + 한 줄 설명 + 아래 2px 먹선(태성식). 먹색 띠 위에서는 흰 글씨로 바꾼다
export function SectionHeading({ id, title, description, tone = "light" }: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div className={`border-b-2 pb-6 ${dark ? "border-white/25" : "border-ink"}`}>
      <h2
        id={id}
        className={`text-[clamp(1.875rem,1.4rem+1.5vw,2.5rem)] leading-[1.25] font-extrabold tracking-[-0.03em] ${
          dark ? "text-paper" : "text-pen"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p className={`mt-3 max-w-[40em] text-[16px] leading-[1.7] ${dark ? "text-white/70" : "text-graphite"}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
