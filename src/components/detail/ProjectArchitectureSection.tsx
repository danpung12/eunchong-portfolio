import type { ArchitectureBlock } from "@/data/types";
import { ArrowRightIcon } from "./DetailIcons";

interface ProjectArchitectureSectionProps {
  blocks: ArchitectureBlock[];
}

export function ProjectArchitectureSection({ blocks }: ProjectArchitectureSectionProps) {
  if (blocks.length === 0) return null;

  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="scroll-mt-16 border-t border-[#EAE3D8] bg-[#F4EFE8] py-14 sm:py-16"
    >
      <div className="mx-auto w-full max-w-[1080px] px-5 sm:px-6">
        <header className="max-w-[60ch]">
          <h2
            id="architecture-heading"
            className="text-[26px] leading-[1.25] font-bold tracking-[-0.025em] text-[#2458D3] sm:text-[30px]"
          >
            구조와 동작 흐름
          </h2>
          <p className="mt-2 break-keep text-[15px] leading-[1.6] text-[#5A5753]">
            데이터 저장 기준, 시스템 구성 요소, 핵심 요청의 처리 순서를 정리했습니다.
          </p>
          <div className="mt-4 h-[2px] w-10 bg-[#1F2024]" aria-hidden="true" />
        </header>

        <div className="mt-10 space-y-10">
          {blocks.map((block) => (
            <div key={block.title} className="space-y-4">
              <div>
                <h3 className="break-keep text-[19px] leading-[1.35] font-bold tracking-[-0.02em] text-[#1F2024] sm:text-[20px]">
                  {block.title}
                </h3>
                {block.summary && (
                  <p className="mt-1.5 max-w-[64ch] break-keep text-[15px] leading-[1.6] text-[#45423E]">
                    {block.summary}
                  </p>
                )}
              </div>

              {block.kind === "table" ? (
                <div className="overflow-x-auto rounded-[16px] border border-[#E4DCD1] bg-white shadow-[0_1px_8px_rgba(31,32,36,0.03)]">
                  <table className="w-full border-collapse text-left text-[14.5px] tabular-nums">
                    <thead>
                      <tr className="border-b border-[#E6DFD5] bg-[#FAF7F2]">
                        {block.columns.map((column, colIndex) => (
                          <th
                            key={column}
                            scope="col"
                            className={`px-4 py-3 text-[13px] font-bold text-[#2458D3] sm:px-5 ${
                              colIndex === 0 ? "sm:whitespace-nowrap" : ""
                            }`}
                          >
                            {column}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFE9E0]">
                      {block.rows.map((row, rowIndex) => (
                        <tr key={`${block.title}-${rowIndex}`} className="align-top">
                          {row.map((cell, cellIndex) =>
                            cellIndex === 0 ? (
                              <th
                                key={`${rowIndex}-${cellIndex}`}
                                scope="row"
                                className="break-keep px-4 py-3.5 font-semibold text-[#1F2024] sm:px-5 sm:whitespace-nowrap"
                              >
                                {cell}
                              </th>
                            ) : (
                              <td
                                key={`${rowIndex}-${cellIndex}`}
                                className="break-keep px-4 py-3.5 leading-[1.6] text-[#3D3A37] sm:px-5"
                              >
                                {cell}
                              </td>
                            ),
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <ol className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
                  {block.steps.map((step, stepIndex) => {
                    const isLast = stepIndex === block.steps.length - 1;
                    return (
                      <li
                        key={step.title}
                        className="relative flex flex-col rounded-[16px] border border-[#E4DCD1] bg-white p-5 shadow-[0_1px_8px_rgba(31,32,36,0.03)]"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EBF2FF] text-[13px] font-bold text-[#2458D3] tabular-nums">
                            {stepIndex + 1}
                          </span>
                          <h4 className="break-keep text-[15.5px] font-bold text-[#1F2024]">{step.title}</h4>
                        </div>
                        {step.body && (
                          <p className="mt-3 break-keep text-[14.5px] leading-[1.62] text-[#45423E]">{step.body}</p>
                        )}
                        {!isLast && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none hidden md:inline-flex md:absolute md:top-1/2 md:-right-[18px] md:z-10 md:h-7 md:w-7 md:-translate-y-1/2 md:items-center md:justify-center md:rounded-full md:border md:border-[#E4DCD1] md:bg-[#FCFAF7] md:text-[#2458D3]"
                          >
                            <ArrowRightIcon className="h-3.5 w-3.5" />
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ol>
              )}

              {block.note && (
                <p className="break-keep text-[13.5px] leading-[1.55] text-[#5A5753] tabular-nums">
                  {block.note}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
