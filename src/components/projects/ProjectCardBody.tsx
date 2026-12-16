import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/types";
import { projectIcons } from "./projectIcons";

interface ProjectCardBodyProps {
  project: Project;
  /** featured: 대표 가로 카드(큰 제목, 기술 전체), grid: 2열 카드(기술은 앞의 몇 개 + 나머지 개수) */
  size: "featured" | "grid";
}

// 2열 카드에서 칩으로 보여 줄 기술 수. 나머지는 "+N"으로 줄인다
const GRID_STACK_LIMIT = 5;

function ArrowRightIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="h-3.5 w-3.5 motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover:translate-x-0.5"
    >
      <path
        d="M3 8h9.5M8.5 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// 배지 → 제목 → 한 줄 소개 → 역할 → 프로젝트별 성과와 구현 → 기간 → 기술 칩 → 자세히 보기
export function ProjectCardBody({ project, size }: ProjectCardBodyProps) {
  const isFeatured = size === "featured";
  const visibleStack = isFeatured ? project.stack : project.stack.slice(0, GRID_STACK_LIMIT);
  const hiddenStack = project.stack.slice(visibleStack.length);
  const evidence = [{ ...project.cardEvidence, lead: project.cardEvidence.cardLead ?? project.cardEvidence.lead }];
  if (project.secondaryCardEvidence) evidence.push(project.secondaryCardEvidence);
  const icon = projectIcons[project.slug];

  return (
    <>
      {project.category && (
        <p>
          <span className="inline-flex rounded-md bg-[#EBF2FF] px-2 py-0.5 text-[12px] font-semibold text-[#2458D3]">
            {project.category}
          </span>
        </p>
      )}

      <h3
        className={
          isFeatured
            ? "mt-3 flex items-center gap-3 text-[28px] leading-[1.2] font-bold tracking-[-0.025em] text-[#1F2024] sm:text-[32px]"
            : "mt-3 flex items-center gap-2.5 text-[22px] leading-[1.25] font-bold tracking-[-0.025em] text-[#1F2024] sm:text-[24px]"
        }
      >
        {icon.bare ? (
          // 배경이 투명한 가로형 마크는 타일 없이 제목 높이에 맞춰 그대로 둔다
          <Image
            src={icon.src}
            alt=""
            width={icon.width}
            height={icon.height}
            className={`w-auto shrink-0 ${isFeatured ? "h-8" : "h-7"}`}
          />
        ) : (
          <Image
            src={icon.src}
            alt=""
            width={icon.width}
            height={icon.height}
            className={`shrink-0 bg-white object-contain ring-1 ring-black/5 ${
              isFeatured ? "h-10 w-10 rounded-xl" : "h-8 w-8 rounded-[10px]"
            }`}
          />
        )}
        {project.title}
      </h3>

      <p className="mt-2 break-keep text-pretty text-[15px] leading-[1.6] font-medium text-[#5A5753]">{project.oneLiner}</p>

      <dl className="mt-4 space-y-3 text-[14px] leading-[1.65]">
        <div>
          <dt className="mr-2 inline font-semibold text-[#1F2024]">역할</dt>
          <dd className="inline break-keep text-[#3D3A37]">{project.directScope}</dd>
        </div>
        {evidence.map(({ label, lead, highlight, tail, caveat }) => (
          <div key={label}>
            <dt className="mr-2 inline font-semibold text-[#1F2024]">{label}</dt>
            <dd className="inline break-keep text-[#45423E] tabular-nums">
              {lead}
              <strong className={isFeatured ? "mark-highlight whitespace-nowrap" : "mark-highlight"}>{highlight}</strong>
              {tail ?? ""}
            </dd>
            <dd className="mt-1 break-keep text-[12.5px] leading-[1.5] text-[#6B6762] tabular-nums">{caveat}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-4 text-[14px] font-semibold text-[#1F2024] tabular-nums">{project.period}</p>

      <div className={isFeatured ? "mt-5" : "mt-auto pt-5"}>
        <ul className="flex flex-wrap gap-1.5" aria-label={`${project.title} 사용 기술`}>
          {visibleStack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-[#E4DCD1] bg-[#FCFAF7] px-2.5 py-0.5 text-[12.5px] font-medium text-[#4D4A46]"
            >
              {tech}
            </li>
          ))}
          {hiddenStack.length > 0 && (
            <li className="rounded-full border border-[#E4DCD1] bg-[#FCFAF7] px-2.5 py-0.5 text-[12.5px] font-medium text-[#4D4A46] tabular-nums">
              <span aria-hidden="true">+{hiddenStack.length}</span>
              <span className="sr-only">
                외 {hiddenStack.length}개: {hiddenStack.join(", ")}
              </span>
            </li>
          )}
        </ul>

        {/* 카드 전체를 누를 수 있게 이 링크 하나에 ::after 오버레이를 깐다. 카드 안 링크는 이것 하나다 */}
        <Link
          href={`/projects/${project.slug}`}
          className="mt-5 inline-flex items-center gap-1 text-[14px] font-semibold text-[#2458D3] underline-offset-4 group-hover:underline after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
        >
          <span className="sr-only">{project.title} </span>
          자세히 보기
          <ArrowRightIcon />
        </Link>
      </div>
    </>
  );
}
