import { Fragment } from "react";
import { projectTints } from "@/components/projects/projectTints";
import type { ArchitectureBlock, ProjectSlug } from "@/data/types";
import { DetailSection } from "./DetailSection";
import { joinMiddleDots } from "./detailText";

interface ProjectArchitectureSectionProps {
  slug: ProjectSlug;
  blocks: ArchitectureBlock[];
}

type TableBlock = Extract<ArchitectureBlock, { kind: "table" }>;
type FlowBlock = Extract<ArchitectureBlock, { kind: "flow" }>;

// 표는 상자 없이 먹색 머리줄과 옅은 행 구분선만 둔다
function LightTable({ block }: { block: TableBlock }) {
  return (
    <div className="mt-5 overflow-x-auto">
      <table className="w-full border-collapse text-left text-[15px] leading-[1.6] tabular-nums">
        <thead>
          <tr className="border-b border-[#1F2024]">
            {block.columns.map((column) => (
              <th
                key={column}
                scope="col"
                className="py-2.5 pr-5 text-[13.5px] font-semibold whitespace-nowrap text-[#6B6762] last:pr-0"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row, rowIndex) => (
            <tr key={`${block.title}-${rowIndex}`} className="border-b border-[#DDD3C6] align-top">
              {row.map((cell, cellIndex) =>
                cellIndex === 0 ? (
                  <th
                    key={cellIndex}
                    scope="row"
                    className="py-3.5 pr-5 font-semibold text-pretty text-[#1F2024] sm:min-w-[9.5rem]"
                  >
                    {joinMiddleDots(cell)}
                  </th>
                ) : (
                  <td key={cellIndex} className="py-3.5 pr-5 text-pretty text-[#45423E] last:pr-0">
                    {joinMiddleDots(cell)}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// 흐름은 실제 순서가 있으므로 큰 단계 번호를 프로젝트 색 선으로 잇는다. 좁은 화면에서는 세로로 내려간다
// 갈림길(branches)이 있으면 마지막에 두 칸 너비로 "A 또는 B"를 나란히 둔다
function StepTrack({ block, trackColor }: { block: FlowBlock; trackColor: string }) {
  const branches = block.branches;
  const columns = Math.min(block.steps.length + (branches ? 2 : 0), 4);
  const mdColumns = ["md:grid-cols-1", "md:grid-cols-2", "md:grid-cols-3", "md:grid-cols-4"][columns - 1];

  return (
    <ol className={`mt-6 grid grid-cols-1 md:gap-x-6 ${mdColumns}`}>
      {block.steps.map((step, index) => {
        const isLast = index === block.steps.length - 1 && !branches;
        return (
          <li key={step.title} className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-4 md:block">
            <div className="flex flex-col items-center md:flex-row md:items-center md:gap-4">
              <StepNumber value={index + 1} />
              {!isLast && <TrackLine color={trackColor} />}
            </div>
            <div className={`pt-1 md:pt-0 ${isLast ? "" : "pb-7 md:pb-0"}`}>
              <h4 className="text-[17px] leading-[1.4] font-bold tracking-[-0.015em] text-[#1F2024] md:mt-4">
                {step.title}
              </h4>
              {step.body && (
                <p className="mt-1.5 text-[15px] leading-[1.65] text-pretty text-[#45423E] tabular-nums">{joinMiddleDots(step.body)}</p>
              )}
            </div>
          </li>
        );
      })}

      {branches && (
        <li className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-4 md:col-span-2 md:block">
          <div className="flex flex-col items-center md:flex-row md:items-center md:gap-4">
            <StepNumber value={block.steps.length + 1} />
          </div>
          <div className="pt-1 md:pt-0">
            <h4 className="text-[17px] leading-[1.4] font-bold tracking-[-0.015em] text-[#1F2024] md:mt-4">
              {branches.label}
              <span className="ml-2 text-[13px] font-semibold text-[#6B6762]">둘 중 하나</span>
            </h4>
            <div className="mt-3 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
              {branches.options.map((option, index) => (
                <Fragment key={option.title}>
                  {index > 0 && (
                    <span className="self-center justify-self-center text-[13px] font-bold text-[#8A847C]">또는</span>
                  )}
                  <div className="rounded-xl border border-[#E4DCD1] bg-[#FCFAF7] px-4 py-3">
                    <p className="text-[15.5px] font-bold text-[#1F2024]">{option.title}</p>
                    {option.body && (
                      <p className="mt-1 text-[14px] leading-[1.6] text-pretty text-[#45423E] tabular-nums">
                        {joinMiddleDots(option.body)}
                      </p>
                    )}
                  </div>
                </Fragment>
              ))}
            </div>
          </div>
        </li>
      )}
    </ol>
  );
}

function StepNumber({ value }: { value: number }) {
  return (
    <span className="text-[34px] leading-none font-extrabold tracking-[-0.04em] text-[#1F2024] tabular-nums md:text-[40px]">
      {value}
    </span>
  );
}

function TrackLine({ color }: { color: string }) {
  return (
    <span
      aria-hidden="true"
      className="mt-3 mb-1 w-0.5 flex-1 rounded-full md:mt-0 md:mb-0 md:h-0.5 md:w-auto"
      style={{ backgroundColor: color }}
    />
  );
}

export function ProjectArchitectureSection({ slug, blocks }: ProjectArchitectureSectionProps) {
  if (blocks.length === 0) return null;
  const trackColor = projectTints[slug].from;

  return (
    <DetailSection
      id="architecture"
      title="구조와 흐름"
      description="데이터를 어디에 두고, 요청을 어떤 순서로 처리하는지 정리했습니다."
      tone="linen"
    >
      <div className="space-y-16">
        {blocks.map((block) => (
          <div key={block.title}>
            <h3 className="text-[20px] leading-[1.35] font-bold tracking-[-0.02em] text-balance text-[#1F2024] sm:text-[21px]">
              {block.title}
            </h3>
            {block.summary && (
              <p className="mt-2 max-w-[40rem] text-[15.5px] leading-[1.65] text-pretty text-[#45423E]">{block.summary}</p>
            )}
            {block.kind === "table" ? <LightTable block={block} /> : <StepTrack block={block} trackColor={trackColor} />}
            {block.note && (
              <p className="mt-4 max-w-[40rem] text-[13.5px] leading-[1.6] text-pretty text-[#6B6762] tabular-nums">
                {joinMiddleDots(block.note)}
              </p>
            )}
          </div>
        ))}
      </div>
    </DetailSection>
  );
}
