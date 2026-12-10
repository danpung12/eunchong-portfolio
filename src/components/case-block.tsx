import type { ReactNode } from "react";
import type { Metric, ProjectCase } from "@/data/types";
import { ExternalLink } from "./external-link";
import { StepList } from "./step-list";
import { sourceLink } from "./styles";
import { keepTogether } from "./keep-together";

// 문제 해결 사례: 문제 → 원인 → 조치 → 확인 결과 순서의 <dl>과 근거 링크. 데이터에 없는 항목은 줄째 뺀다
export function CaseBlock({ item }: { item: ProjectCase }) {
  const hasResult = Boolean(item.result) || Boolean(item.metrics?.length) || Boolean(item.scopeNote);
  const rows: { label: string; content: ReactNode }[] = [];

  if (item.problem) rows.push({ label: "문제", content: <p>{keepTogether(item.problem)}</p> });
  if (item.cause) rows.push({ label: "원인", content: <p>{keepTogether(item.cause)}</p> });
  // 단계(steps)는 조치를 실제 순서대로 나눈 것이라 조치 줄 안에 둔다
  if (item.action || item.steps?.length) {
    rows.push({
      label: "조치",
      content: (
        <>
          {item.action && <p>{keepTogether(item.action)}</p>}
          {item.steps?.length ? <StepList steps={item.steps} className={item.action ? "mt-4" : ""} /> : null}
        </>
      ),
    });
  }
  if (hasResult) {
    rows.push({
      label: "확인 결과",
      content: (
        <>
          {item.result && <p>{keepTogether(item.result)}</p>}
          {item.metrics?.length ? <MetricList metrics={item.metrics} className={item.result ? "mt-4" : ""} /> : null}
          {/* 수치 바로 아래에 측정 범위를 붙인다 */}
          {item.scopeNote && <p className="mt-3 text-caption text-muted">{keepTogether(item.scopeNote)}</p>}
        </>
      ),
    });
  }

  return (
    <article className="rounded-card border border-line bg-surface p-5 sm:p-7 lg:p-8">
      <h3 className="text-block">{keepTogether(item.title)}</h3>

      {/* 데스크톱은 왼쪽 120px 라벨 열 + 오른쪽 내용 열, 모바일은 라벨이 위에 오는 한 열 */}
      <dl className="mt-5">
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid gap-1.5 border-t border-line py-4 first:border-t-0 first:pt-0 sm:grid-cols-[120px_minmax(0,1fr)] sm:items-baseline sm:gap-6"
          >
            <dt className="text-label leading-[1.7] text-muted">{row.label}</dt>
            <dd className="max-w-text">{row.content}</dd>
          </div>
        ))}
      </dl>

      {item.evidenceLinks.length > 0 && (
        <div className="mt-2 flex flex-col gap-x-6 border-t border-line pt-3 sm:grid sm:grid-cols-[120px_minmax(0,1fr)] sm:items-baseline">
          <p className="pt-3 text-label leading-[1.7] text-muted sm:pt-0">근거</p>
          <ul className="flex flex-wrap gap-x-5">
            {item.evidenceLinks.map((link) => (
              <li key={link.url}>
                <ExternalLink href={link.url} className={sourceLink}>
                  {link.label}
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}

// 변경 전·후 지표. 화살표는 읽지 않고 "에서"로 이어 읽게 한다
function MetricList({ metrics, className }: { metrics: Metric[]; className?: string }) {
  return (
    <dl className={`grid gap-3 sm:grid-cols-2 ${className ?? ""}`}>
      {metrics.map((metric) => (
        <div key={metric.label} className="rounded-panel border border-line bg-bg px-4 py-3">
          <dt className="text-caption text-muted">{keepTogether(metric.label)}</dt>
          <dd className="mt-1 font-semibold tabular-nums">
            {metric.before}
            <span aria-hidden="true"> → </span>
            <span className="sr-only">에서 </span>
            {metric.after}
          </dd>
          {metric.note && <dd className="mt-1 text-caption text-muted">{keepTogether(metric.note)}</dd>}
        </div>
      ))}
    </dl>
  );
}
