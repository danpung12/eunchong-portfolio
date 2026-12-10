import type { Step } from "@/data/types";
import { keepTogether } from "./keep-together";

// 실제 순서가 있는 단계 목록. 번호는 순서가 있는 곳에만 붙인다(DESIGN.md 6.3절)
export function StepList({ steps, className }: { steps: Step[]; className?: string }) {
  return (
    // list-style을 끄면 Safari가 목록 의미를 지우므로 role="list"를 다시 준다
    <ol role="list" className={`space-y-3 ${className ?? ""}`}>
      {steps.map((step, index) => (
        <li key={step.title} className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-3">
          <span
            aria-hidden="true"
            className="mt-0.5 flex size-7 items-center justify-center rounded-full border border-line-strong text-caption font-semibold tabular-nums text-muted"
          >
            {index + 1}
          </span>
          <div>
            <p className="font-semibold">{keepTogether(step.title)}</p>
            {step.body && <p className="mt-0.5 text-muted">{keepTogether(step.body)}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
