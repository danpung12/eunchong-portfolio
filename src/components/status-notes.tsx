import type { LabeledValue } from "@/data/types";
import { keepTogether } from "./keep-together";

// 출시 이력과 따로 보여 주는 구현·연동 현황(WithArt 새 예약·결제 백엔드 등). 라벨과 상태를 두 칸 목록으로 둔다
export function StatusNotes({ notes }: { notes: LabeledValue[] }) {
  return (
    <dl className="grid max-w-article gap-3 sm:grid-cols-2">
      {notes.map((note) => (
        <div key={note.label} className="rounded-panel border border-line bg-surface px-5 py-4">
          <dt className="text-label text-muted">{keepTogether(note.label)}</dt>
          <dd className="mt-1 font-semibold">{keepTogether(note.value)}</dd>
        </div>
      ))}
    </dl>
  );
}
