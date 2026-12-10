import type { Evidence as EvidenceData } from "@/data/types";
import { Highlight } from "./Highlight";

interface EvidenceProps {
  evidence: EvidenceData;
  size?: "card" | "hero";
}

/**
 * 대표 근거 문장(형광펜 1곳)과 측정 범위 캡션을 항상 짝으로 렌더링한다.
 */
export function Evidence({ evidence, size = "card" }: EvidenceProps) {
  const { lead, highlight, tail, caveat } = evidence;
  const needsSpaceAfterLead = lead.length > 0 && !/\s$/.test(lead);
  const keepDotTogether = (text: string) =>
    text.replace(/(\S)·(\S)/g, "$1\u2060·\u2060$2");

  return (
    <div className="space-y-1.5">
      <p
        className={
          size === "hero"
            ? "max-w-[40rem] text-[1.0625rem] leading-[1.65] font-medium tracking-[-0.01em] text-text md:text-[1.1875rem]"
            : "text-[1rem] leading-[1.6] font-medium tracking-[-0.005em] text-text md:text-[1.0625rem]"
        }
      >
        {keepDotTogether(lead)}
        {needsSpaceAfterLead ? " " : null}
        <Highlight>{highlight}</Highlight>
        {tail ? keepDotTogether(tail) : null}
      </p>
      <p className="text-[0.8125rem] leading-[1.6] text-muted tabular-nums md:text-[0.875rem]">
        {caveat}
      </p>
    </div>
  );
}
