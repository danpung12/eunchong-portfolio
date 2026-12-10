import type { Project } from "@/data/types";
import { ExternalLink } from "./external-link";
import { sourceLink } from "./styles";
import { keepTogether } from "./keep-together";

const rowClass = "grid gap-1.5 border-t border-line py-5 first:border-t-0 first:pt-0 sm:grid-cols-[120px_minmax(0,1fr)] sm:items-baseline sm:gap-6";
const termClass = "text-label leading-[1.7] text-muted";

// 검증과 출처: 측정 범위, 남은 과제(있을 때만), AI 활용 범위, 원문 링크 목록
export function VerificationList({ project }: { project: Project }) {
  const { scope, remaining, sources } = project.verification;

  return (
    <dl className="max-w-article">
      {scope.length > 0 && (
        <div className={rowClass}>
          <dt className={termClass}>측정 범위</dt>
          <dd>
            <BulletList items={scope} />
          </dd>
        </div>
      )}
      {remaining.length > 0 && (
        <div className={rowClass}>
          <dt className={termClass}>남은 과제</dt>
          <dd>
            <BulletList items={remaining} />
          </dd>
        </div>
      )}
      <div className={rowClass}>
        <dt className={termClass}>AI 활용</dt>
        <dd className="max-w-text">{keepTogether(project.aiUsage)}</dd>
      </div>
      {sources.length > 0 && (
        <div className={rowClass}>
          <dt className={termClass}>출처</dt>
          <dd>
            <ul className="-my-2.5 flex flex-wrap gap-x-5">
              {sources.map((source) => (
                <li key={source.url}>
                  <ExternalLink href={source.url} className={sourceLink}>
                    {source.label}
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </dd>
        </div>
      )}
    </dl>
  );
}

// 짧은 글머리 목록(측정 범위·남은 과제)
function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="max-w-text space-y-1.5 tabular-nums">
      {items.map((item) => (
        <li key={item} className="relative pl-4">
          <span aria-hidden="true" className="absolute top-[0.8em] left-0 size-1.5 -translate-y-1/2 rounded-full bg-line-strong" />
          {keepTogether(item)}
        </li>
      ))}
    </ul>
  );
}
