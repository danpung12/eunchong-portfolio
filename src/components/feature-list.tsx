import type { Step } from "@/data/types";
import { keepTogether } from "./keep-together";

// 핵심 기능 목록. 원본에 설명(body)이 없는 기능은 제목만 보여 준다
export function FeatureList({ features }: { features: Step[] }) {
  return (
    <ul role="list" className="grid gap-3 md:grid-cols-3 md:gap-4">
      {features.map((feature) => (
        <li key={feature.title} className="rounded-panel border border-line bg-surface px-5 py-4">
          <p className="font-semibold">{keepTogether(feature.title)}</p>
          {feature.body && <p className="mt-1 text-muted">{keepTogether(feature.body)}</p>}
        </li>
      ))}
    </ul>
  );
}
