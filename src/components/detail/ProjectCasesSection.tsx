import type { ExternalLink, ProjectCase } from "@/data/types";
import { ExternalArrowIcon } from "./DetailIcons";

interface ProjectCasesSectionProps {
  cases: ProjectCase[];
}

interface NarrativeField {
  label: string;
  value: string;
  emphasis?: boolean;
}

export function ProjectCasesSection({ cases }: ProjectCasesSectionProps) {
  if (cases.length === 0) return null;

  return (
    <section
      id="cases"
      aria-labelledby="cases-heading"
      className="scroll-mt-16 border-t border-[#EAE3D8] bg-[#FCFAF7] py-14 sm:py-16"
    >
      <div className="mx-auto w-full max-w-[1080px] px-5 sm:px-6">
        <header className="max-w-[60ch]">
          <h2
            id="cases-heading"
            className="text-[26px] leading-[1.25] font-bold tracking-[-0.025em] text-[#2458D3] sm:text-[30px]"
          >
            문제 해결과 구현 사례
          </h2>
          <p className="mt-2 break-keep text-[15px] leading-[1.6] text-[#5A5753]">
            실제 개발·운영 과정에서 마주한 문제를 원인과 조치, 확인 결과 중심으로 남겼습니다.
          </p>
          <div className="mt-4 h-[2px] w-10 bg-[#1F2024]" aria-hidden="true" />
        </header>

        <div className="mt-8 divide-y divide-[#E6DFD5]">
          {cases.map((item) => {
            const narrativeFields: NarrativeField[] = [
              ...(item.problem ? [{ label: "문제", value: item.problem }] : []),
              ...(item.cause ? [{ label: "원인", value: item.cause }] : []),
              ...(item.action ? [{ label: "조치", value: item.action }] : []),
              ...(item.result ? [{ label: "결과", value: item.result, emphasis: true }] : []),
            ];

            const linkNotes = item.evidenceLinks.filter(
              (link): link is ExternalLink & { note: string } => Boolean(link.note),
            );

            return (
              <article key={item.title} className="py-9 first:pt-4 last:pb-0">
                <h3 className="break-keep text-[21px] leading-[1.32] font-bold tracking-[-0.02em] text-[#1F2024] sm:text-[23px]">
                  {item.title}
                </h3>

                {/* 문제 · 원인 · 조치 · 결과 (데이터에 존재하는 항목만 출력) */}
                {narrativeFields.length > 0 && (
                  <dl className="mt-5 space-y-3.5">
                    {narrativeFields.map((field) => (
                      <div
                        key={field.label}
                        className="grid grid-cols-1 gap-1.5 sm:grid-cols-[76px_1fr] sm:items-baseline sm:gap-4"
                      >
                        <dt className="text-[13.5px] font-bold text-[#2458D3]">{field.label}</dt>
                        <dd
                          className={`max-w-[66ch] break-keep text-[15.5px] leading-[1.68] tabular-nums ${
                            field.emphasis ? "font-semibold text-[#1F2024]" : "text-[#353330]"
                          }`}
                        >
                          {field.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}

                {/* 변경 전·후 비교 지표 (수치에는 반드시 scopeNote/note를 함께 표시) */}
                {item.metrics && item.metrics.length > 0 && (
                  <div className="mt-6 rounded-[16px] border border-[#E6DFD5] bg-[#F4EFE8]/75 p-4 sm:p-5">
                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      {item.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="rounded-[12px] border border-[#E6DFD5] bg-white px-4 py-3.5 shadow-[0_1px_6px_rgba(31,32,36,0.03)]"
                        >
                          <p className="text-[13px] font-semibold text-[#5A5753]">{metric.label}</p>
                          <div className="mt-2 flex flex-wrap items-baseline gap-2 tabular-nums">
                            <span className="text-[14.5px] font-medium text-[#6B6762] line-through decoration-[#C9BEB0]">
                              {metric.before}
                            </span>
                            <span className="text-[13px] font-semibold text-[#8E877E]" aria-hidden="true">
                              →
                            </span>
                            <span className="text-[19px] font-extrabold tracking-[-0.02em] text-[#2458D3]">
                              {metric.after}
                            </span>
                          </div>
                          {metric.note && (
                            <p className="mt-1.5 break-keep text-[12.5px] leading-[1.5] text-[#5A5753]">
                              {metric.note}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>

                    {item.scopeNote && (
                      <p className="mt-3 break-keep text-[13px] leading-[1.55] text-[#5A5753] tabular-nums">
                        측정 범위: {item.scopeNote}
                      </p>
                    )}
                  </div>
                )}

                {/* 지표는 없지만 scopeNote만 있는 경우에도 누락하지 않는다 */}
                {(!item.metrics || item.metrics.length === 0) && item.scopeNote && (
                  <p className="mt-4 break-keep text-[13.5px] leading-[1.55] text-[#5A5753] tabular-nums">
                    측정 범위: {item.scopeNote}
                  </p>
                )}

                {/* 순차 처리 단계 */}
                {item.steps && item.steps.length > 0 && (
                  <ol className="mt-6 ml-3 space-y-3.5 border-l-2 border-[#E6DFD5] pl-6">
                    {item.steps.map((step, stepIndex) => (
                      <li key={step.title} className="relative">
                        <span
                          aria-hidden="true"
                          className="absolute top-0.5 -left-[36px] inline-flex h-[22px] w-[22px] items-center justify-center rounded-full bg-[#EBF2FF] text-[11.5px] font-bold text-[#2458D3] ring-2 ring-[#FCFAF7] tabular-nums"
                        >
                          {stepIndex + 1}
                        </span>
                        <p className="break-keep text-[15px] font-bold text-[#1F2024]">{step.title}</p>
                        {step.body && (
                          <p className="mt-0.5 max-w-[64ch] break-keep text-[14.5px] leading-[1.62] text-[#45423E] tabular-nums">
                            {step.body}
                          </p>
                        )}
                      </li>
                    ))}
                  </ol>
                )}

                {/* 코드·PR·블로그 근거 링크 */}
                {item.evidenceLinks.length > 0 && (
                  <div className="mt-6 flex flex-wrap items-center gap-2.5">
                    {item.evidenceLinks.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-[#E2DAD0] bg-white px-3.5 py-1.5 text-[13.5px] font-semibold text-[#1F2024] transition-colors hover:border-[#2458D3] hover:text-[#2458D3]"
                      >
                        <span>{link.label}</span>
                        <ExternalArrowIcon className="h-3.5 w-3.5 opacity-75" />
                      </a>
                    ))}
                  </div>
                )}

                {linkNotes.length > 0 && (
                  <div className="mt-2 space-y-1">
                    {linkNotes.map((link) => (
                      <p key={link.url} className="break-keep text-[12.5px] leading-[1.5] text-[#5A5753]">
                        {link.label} 안내: {link.note}
                      </p>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
