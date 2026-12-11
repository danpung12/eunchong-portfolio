import type { Project } from "@/data/types";
import { DetailSection } from "./DetailSection";
import { ExternalArrowIcon } from "./DetailIcons";
import { joinMiddleDots } from "./detailText";

// 검증 구역에 내용이 하나라도 있는지(목차 노출 여부와 같은 기준)
export function hasVerificationContent(project: Project): boolean {
  const { scope, remaining, sources } = project.verification;
  return scope.length > 0 || remaining.length > 0 || sources.length > 0 || Boolean(project.aiUsage);
}

function NoteList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-[14px] font-bold text-[#1F2024]">{title}</h3>
      <ul className="mt-2.5 space-y-2">
        {items.map((item) => (
          <li key={item} className="text-pretty tabular-nums">
            {joinMiddleDots(item)}
          </li>
        ))}
      </ul>
    </div>
  );
}

// 각주처럼 작고 조용하게: 작은 제목, 작은 글자, 장식 없음
export function ProjectVerificationSection({ project }: { project: Project }) {
  if (!hasVerificationContent(project)) return null;
  const { scope, remaining, sources } = project.verification;

  return (
    <DetailSection id="verification" title="검증 범위와 출처" variant="quiet">
      <div className="grid grid-cols-1 gap-x-12 gap-y-8 text-[14.5px] leading-[1.65] text-[#5A5753] md:grid-cols-2">
        <div className="space-y-8">
          {scope.length > 0 && <NoteList title="측정 범위와 기준" items={scope} />}
          {remaining.length > 0 && <NoteList title="남은 과제" items={remaining} />}
          {project.aiUsage && (
            <div>
              <h3 className="text-[14px] font-bold text-[#1F2024]">AI 활용 범위</h3>
              <p className="mt-2.5 text-pretty">{project.aiUsage}</p>
            </div>
          )}
        </div>

        {sources.length > 0 && (
          <div>
            <h3 className="text-[14px] font-bold text-[#1F2024]">출처</h3>
            <ul className="mt-2.5 space-y-2">
              {sources.map((link) => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#1F2024] underline decoration-[#CFC4B5] underline-offset-[5px] transition-colors hover:text-[#2458D3] hover:decoration-[#2458D3]"
                  >
                    {link.label}
                    <span className="sr-only"> (새 탭)</span>
                    <ExternalArrowIcon className="h-3.5 w-3.5 opacity-70" />
                  </a>
                  {link.note && <p className="mt-0.5 text-[13.5px] text-pretty">{link.note}</p>}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </DetailSection>
  );
}
