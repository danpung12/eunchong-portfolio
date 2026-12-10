import type { LabeledValue } from "@/data/types";

interface MetaGridProps {
  items: LabeledValue[];
}

/**
 * 상세 상단의 메타 정보 상자(기간·직접 담당·스택).
 * 모바일은 한 열 <dl>, md 이상은 3열 가로 그리드로 표시한다.
 */
export function MetaGrid({ items }: MetaGridProps) {
  if (items.length === 0) return null;

  return (
    <dl className="grid divide-y divide-line rounded-panel border border-line bg-surface md:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)_minmax(0,1.65fr)] md:divide-x md:divide-y-0">
      {items.map((item) => (
        <div key={item.label} className="space-y-1 p-4 lg:p-5">
          <dt className="text-[0.8125rem] leading-[1.4] font-semibold text-muted">
            {item.label}
          </dt>
          <dd className="text-[0.9375rem] leading-[1.55] font-medium text-text tabular-nums">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
