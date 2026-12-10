import type { LabeledValue } from "@/data/types";
import { keepTogether } from "./keep-together";

// 상세 상단 메타 정보(기간·직접 담당·스택). 모바일은 라벨이 위에 오는 한 열 목록, md 이상은 세 칸 가로 배치
export function MetaGrid({ items }: { items: LabeledValue[] }) {
  return (
    <dl className="grid gap-5 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.1fr)_minmax(0,1.4fr)] md:gap-8">
      {items.map((item) => (
        <div key={item.label}>
          <dt className="text-label text-muted">{item.label}</dt>
          <dd className="mt-1 tabular-nums">{keepTogether(item.value)}</dd>
        </div>
      ))}
    </dl>
  );
}
