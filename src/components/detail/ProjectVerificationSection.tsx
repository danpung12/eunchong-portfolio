import type { Project } from "@/data/types";
import { DetailNoteMascotIcon, ExternalArrowIcon } from "./DetailIcons";

interface ProjectVerificationSectionProps {
  project: Project;
}

export function ProjectVerificationSection({ project }: ProjectVerificationSectionProps) {
  const { scope, remaining, sources } = project.verification;
  const hasScope = scope.length > 0;
  const hasRemaining = remaining.length > 0;
  const hasSources = sources.length > 0;
  const hasAiUsage = Boolean(project.aiUsage);

  // 모든 하위 항목이 비어 있다면 구역을 렌더링하지 않는다
  if (!hasScope && !hasRemaining && !hasSources && !hasAiUsage) return null;

  return (
    <section
      id="verification"
      aria-labelledby="verification-heading"
      className="scroll-mt-16 border-t border-[#EAE3D8] bg-[#F4EFE8] py-14 sm:py-16"
    >
      <div className="mx-auto w-full max-w-[1080px] px-5 sm:px-6">
        {/* 홈의 '학력 · 자격 · 특허' 구역과 같은 열린 2열 타이포 그리드 + 미니 마스코트 한 스푼 */}
        <header className="flex items-center gap-3">
          <DetailNoteMascotIcon className="h-10 w-10 shrink-0 sm:h-11 sm:w-11" />
          <div>
            <h2
              id="verification-heading"
              className="text-[26px] leading-[1.25] font-bold tracking-[-0.025em] text-[#1F2024] sm:text-[30px]"
            >
              검증 범위와 참고 출처
            </h2>
          </div>
        </header>

        <div className="mt-9 grid grid-cols-1 gap-x-14 gap-y-9 md:grid-cols-2">
          {/* 측정 범위와 기준 */}
          {hasScope && (
            <div>
              <h3 className="text-[14px] font-bold text-[#2458D3]">측정 범위와 기준</h3>
              <ul className="mt-3.5 space-y-2.5 text-[15px] leading-[1.65] text-[#353330] tabular-nums">
                {scope.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B2B26]" aria-hidden="true" />
                    <span className="break-keep">{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 참고 출처 */}
          {hasSources && (
            <div>
              <h3 className="text-[14px] font-bold text-[#2458D3]">참고 출처</h3>
              <ul className="mt-3.5 space-y-2.5 text-[15px]">
                {sources.map((link) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#1F2024] underline decoration-[#D4CBBF] underline-offset-4 transition-colors hover:text-[#2458D3] hover:decoration-[#2458D3]"
                    >
                      <span>{link.label}</span>
                      <ExternalArrowIcon className="h-3.5 w-3.5 opacity-75" />
                    </a>
                    {link.note && (
                      <p className="mt-0.5 break-keep text-[13px] text-[#5A5753]">{link.note}</p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 남은 과제 (비어 있으면 블록 자체를 생략한다 — 예: LeeSNS) */}
          {hasRemaining && (
            <div className="border-t border-[#E4DCD1] pt-7">
              <h3 className="text-[14px] font-bold text-[#2458D3]">남은 과제</h3>
              <ul className="mt-3.5 space-y-2.5 text-[15px] leading-[1.65] text-[#353330] tabular-nums">
                {remaining.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B2B26]" aria-hidden="true" />
                    <span className="break-keep">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* AI 활용 범위 */}
          {hasAiUsage && (
            <div className={`border-t border-[#E4DCD1] pt-7 ${!hasRemaining ? "md:col-span-2" : ""}`}>
              <h3 className="text-[14px] font-bold text-[#2458D3]">AI 활용 범위</h3>
              <p className="mt-3.5 max-w-[60ch] break-keep text-[15px] leading-[1.65] text-[#353330]">
                {project.aiUsage}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
