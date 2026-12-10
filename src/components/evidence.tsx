import type { Evidence as EvidenceData } from "@/data/types";
import { Highlight } from "./highlight";
import { keepTogether } from "./keep-together";

type EvidenceProps = {
  evidence: EvidenceData;
  // card: 홈 카드(본문 크기), hero: 상세 상단 대표 결과(리드 크기)
  variant?: "card" | "hero";
  className?: string;
};

// 대표 근거 문장 + 측정 범위 캡션. 형광펜은 highlight 한 곳에만 쓰고 caveat를 바로 아래에 붙인다
export function Evidence({ evidence, variant = "card", className }: EvidenceProps) {
  const { lead, highlight, tail, caveat } = evidence;
  // lead 끝에 띄어쓰기가 없는 데이터도 있어(PickOn 카드) lead와 형광펜 사이 공백을 한 칸으로 맞춘다.
  // tail은 조사로 시작하므로("로 줄였습니다") 형광펜 바로 뒤에 붙인다
  const leadText = lead.trimEnd();

  return (
    <div className={className}>
      <p className={variant === "hero" ? "text-lead font-medium" : "font-medium"}>
        {keepTogether(leadText)}
        {leadText && " "}
        <Highlight>{highlight}</Highlight>
        {tail && keepTogether(tail)}
      </p>
      <p className="mt-1.5 text-caption text-muted tabular-nums">{keepTogether(caveat)}</p>
    </div>
  );
}
