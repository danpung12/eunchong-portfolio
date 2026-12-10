import type { ProjectCase } from "@/data/types";

interface CaseBlockProps {
  projectCase: ProjectCase;
}

/**
 * 문제 해결·구현 사례 카드.
 * - 문제 → 원인 → 조치 → 확인 결과 중 원본에 있는 항목만 <dl>로 표시
 * - 데스크톱은 120px 왼쪽 라벨 열 + 오른쪽 내용 열, 모바일은 한 열 스택
 * - 순서가 있는 단계(steps), 전후 비교 지표(metrics) + 측정 범위(scopeNote), 근거 링크를 하단에 배치
 */
export function CaseBlock({ projectCase }: CaseBlockProps) {
  const narrativeRows = [
    { label: "문제", value: projectCase.problem },
    { label: "원인", value: projectCase.cause },
    { label: "조치", value: projectCase.action },
    { label: "확인 결과", value: projectCase.result },
  ].filter((row): row is { label: string; value: string } => Boolean(row.value));

  return (
    <article className="space-y-6 rounded-card border border-line bg-surface p-5 lg:p-8">
      <h3 className="text-[1.25rem] leading-[1.35] font-bold tracking-[-0.02em] text-text lg:text-[1.5rem]">
        {projectCase.title}
      </h3>

      {narrativeRows.length > 0 ? (
        <dl className="divide-y divide-line border-y border-line">
          {narrativeRows.map((row) => (
            <div
              key={row.label}
              className="grid gap-1.5 py-4 md:grid-cols-[120px_minmax(0,1fr)] md:gap-6"
            >
              <dt className="text-[0.875rem] leading-[1.6] font-semibold text-muted">
                {row.label}
              </dt>
              <dd className="max-w-[40rem] text-[1rem] leading-[1.7] tracking-[-0.005em] text-text md:text-[1.0625rem]">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}

      {projectCase.steps && projectCase.steps.length > 0 ? (
        <div className="space-y-3">
          <p className="text-[0.875rem] font-semibold text-muted">세부 구성</p>
          <ul className="space-y-2.5">
            {projectCase.steps.map((step) => (
              <li
                key={step.title}
                className="rounded-panel border border-line bg-bg px-4 py-3.5"
              >
                <p className="text-[0.9375rem] font-semibold text-text">
                  {step.title}
                </p>
                {step.body ? (
                  <p className="mt-1 max-w-[40rem] text-[0.9375rem] leading-[1.65] text-muted">
                    {step.body}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {projectCase.metrics && projectCase.metrics.length > 0 ? (
        <div className="space-y-2.5">
          <p className="text-[0.875rem] font-semibold text-muted">전·후 비교 지표</p>
          <div className="grid gap-3 md:grid-cols-2">
            {projectCase.metrics.map((metric) => (
              <div
                key={metric.label}
                className="space-y-2 rounded-panel border border-line bg-bg p-4"
              >
                <p className="text-[0.875rem] font-semibold text-muted">
                  {metric.label}
                </p>
                <p className="flex flex-wrap items-baseline gap-2 text-[1.0625rem] leading-[1.4] tabular-nums">
                  <span className="text-muted">{metric.before}</span>
                  <span aria-hidden="true" className="text-muted">
                    →
                  </span>
                  <span className="font-bold text-text">{metric.after}</span>
                </p>
                {metric.note ? (
                  <p className="text-[0.8125rem] leading-[1.5] text-muted">
                    {metric.note}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
          {projectCase.scopeNote ? (
            <p className="text-[0.8125rem] leading-[1.6] text-muted tabular-nums md:text-[0.875rem]">
              측정 범위: {projectCase.scopeNote}
            </p>
          ) : null}
        </div>
      ) : projectCase.scopeNote ? (
        <p className="text-[0.8125rem] leading-[1.6] text-muted tabular-nums md:text-[0.875rem]">
          측정 범위: {projectCase.scopeNote}
        </p>
      ) : null}

      {projectCase.evidenceLinks.length > 0 ? (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4">
          <span className="text-[0.8125rem] font-semibold text-muted">근거</span>
          {projectCase.evidenceLinks.map((link) => (
            <a
              key={`${link.type}-${link.url}`}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1 text-[0.9375rem] font-semibold text-accent transition-colors duration-150 hover:text-accent-strong hover:underline hover:underline-offset-4"
            >
              <span>{link.label}</span>
              <span aria-hidden="true">↗</span>
              <span className="sr-only"> (새 탭)</span>
            </a>
          ))}
        </div>
      ) : null}
    </article>
  );
}
