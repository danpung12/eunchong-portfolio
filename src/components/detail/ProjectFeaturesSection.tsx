import type { Step } from "@/data/types";
import { DetailSection } from "./DetailSection";
import { joinMiddleDots } from "./detailText";

// 핵심 기능은 순서가 없는 나열이라 번호 없이 가로로 늘어놓는다. 설명이 없는 기능은 이름만 보여 준다
export function ProjectFeaturesSection({ features }: { features: Step[] }) {
  if (features.length === 0) return null;

  return (
    <DetailSection id="features" title="주요 기능" variant="follow">
      <ul className="grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-3">
        {features.map((feature) => (
          <li key={feature.title}>
            <p className="text-[17px] leading-[1.45] font-bold tracking-[-0.015em] text-balance text-[#1F2024]">
              {joinMiddleDots(feature.title)}
            </p>
            {feature.body && (
              <p className="mt-2 text-[15px] leading-[1.65] text-pretty text-[#5A5753]">{joinMiddleDots(feature.body)}</p>
            )}
          </li>
        ))}
      </ul>
    </DetailSection>
  );
}
