import Link from "next/link";
import type { ExternalLink, Project } from "@/data/types";
import { DetailProjectIcon } from "./DetailProjectIcon";
import { ArrowLeftIcon, ExternalArrowIcon } from "./DetailIcons";
import { joinMiddleDots } from "./detailText";

export interface JumpItem {
  href: string;
  label: string;
}

interface ProjectHeroProps {
  project: Project;
  /** 이 페이지에 실제로 있는 본문 구역만 넘긴다 */
  jumpItems: JumpItem[];
}

// 첫 링크가 서비스·앱이면 먹색 주 버튼, 나머지는 테두리만 있는 보조 버튼으로 나눈다
function isPrimaryLink(link: ExternalLink, index: number): boolean {
  return index === 0 && (link.type === "service" || link.type === "app");
}

// 상단: 목록 복귀와 구역 바로가기 → [아이콘·이름 → 무엇인지(큰 제목) → 어떻게 쓰는지(작은 설명) → 링크] | [핵심 성과·명세 목록]
// 처음 들어왔을 때 어떤 프로젝트인지가 먼저 보이도록 성과는 명세 한 줄로만 두고, 자세한 내용은 아래 사례로 보낸다
export function ProjectHero({ project, jumpItems }: ProjectHeroProps) {
  const { lead, highlight, tail, caveat } = project.cardEvidence;
  const hasCases = project.cases.length > 0;
  const keyPointText = (
    <>
      {joinMiddleDots(lead)}
      <strong className="mark-highlight font-bold">{joinMiddleDots(highlight)}</strong>
      {joinMiddleDots(tail ?? "")}
    </>
  );
  const linkNotes = project.links.filter((link): link is ExternalLink & { note: string } => Boolean(link.note));

  const specRows = [
    { label: "기간", value: project.period },
    ...(project.category ? [{ label: "구분", value: project.category }] : []),
    { label: "역할", value: project.directScope },
  ];

  return (
    <section aria-labelledby="project-title" className="pt-7 pb-12 sm:pt-9 sm:pb-16">
      <div className="mx-auto w-full max-w-[1080px] px-5 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <Link
            href="/#projects"
            className="-ml-1 inline-flex items-center gap-1 rounded-md px-1 py-1 text-[14px] font-semibold text-[#5A5753] transition-colors hover:text-[#1F2024]"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            대표 프로젝트 목록
          </Link>

          {jumpItems.length > 0 && (
            <nav aria-label="이 페이지의 구역">
              <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[14px] font-medium text-[#5A5753]">
                {jumpItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="rounded-sm underline-offset-[5px] transition-colors hover:text-[#1F2024] hover:underline"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-14 gap-y-10 sm:mt-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {/* 이름은 작게, 무엇을 하는 서비스인지는 크게. 둘 다 h1에 넣어 화면 낭독기에도 이름과 설명이 함께 읽힌다 */}
            <h1 id="project-title" className="text-[#1F2024]">
              <span className="flex items-center gap-2.5 text-[20px] leading-[1.2] font-bold tracking-[-0.02em] sm:gap-3 sm:text-[22px]">
                <DetailProjectIcon slug={project.slug} size="hero" />
                {project.title}
              </span>
              <span className="mt-5 block max-w-[17em] text-[clamp(1.875rem,1.3rem+2vw,2.75rem)] leading-[1.25] font-extrabold tracking-[-0.035em] text-balance sm:mt-6">
                {project.oneLiner}
              </span>
            </h1>
            <p className="mt-5 max-w-[34rem] text-[17px] leading-[1.7] font-medium text-pretty text-[#5A5753] sm:text-[18px]">
              {joinMiddleDots(project.intro)}
            </p>

            {project.links.length > 0 && (
              <ul className="mt-8 flex flex-wrap items-center gap-2.5">
                {project.links.map((link, index) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        isPrimaryLink(link, index)
                          ? "inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-[#1F2024] px-4.5 text-[15px] font-semibold text-[#FCFAF7] transition-colors hover:bg-[#3A3B41]"
                          : "inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-[#D9D0C3] px-4 text-[15px] font-semibold text-[#1F2024] transition-colors hover:border-[#BDB1A1] hover:bg-[#F4EFE8]"
                      }
                    >
                      {link.label}
                      <span className="sr-only"> (새 탭)</span>
                      <ExternalArrowIcon className="h-3.5 w-3.5 opacity-75" />
                    </a>
                  </li>
                ))}
              </ul>
            )}

            {linkNotes.map((link) => (
              <p key={link.url} className="mt-3 text-[13.5px] leading-[1.55] text-[#6B6762]">
                {link.label}: {link.note}
              </p>
            ))}
          </div>

          {/* 명세: 먹색 윗선에서 시작하는 정의 목록. 상자로 감싸지 않는다 */}
          <dl className="border-t border-[#1F2024] lg:col-span-5 lg:mt-1">
            {/* 대표 성과는 한 줄만. 누르면 아래 '문제 해결과 구현'으로 내려간다. 측정 조건(caveat)을 바로 아래 붙인다 */}
            <div className="grid grid-cols-[72px_1fr] gap-4 border-b border-[#E4DCD1] py-3.5">
              <dt className="text-[14px] leading-[1.6] font-medium text-[#6B6762]">{project.keyPointLabel}</dt>
              <dd className="tabular-nums">
                {hasCases ? (
                  <a
                    href="#cases"
                    className="rounded-sm text-[15px] leading-[1.6] font-medium text-pretty text-[#1F2024] underline decoration-[#BDB1A1] underline-offset-[5px] transition-colors hover:decoration-[#1F2024]"
                  >
                    {keyPointText}
                  </a>
                ) : (
                  <p className="text-[15px] leading-[1.6] font-medium text-pretty text-[#1F2024]">{keyPointText}</p>
                )}
                <p className="mt-1 text-[13px] leading-[1.55] text-pretty text-[#6B6762]">{joinMiddleDots(caveat)}</p>
              </dd>
            </div>
            {specRows.map((row) => (
              <div key={row.label} className="grid grid-cols-[72px_1fr] gap-4 border-b border-[#E4DCD1] py-3.5">
                <dt className="text-[14px] leading-[1.6] font-medium text-[#6B6762]">{row.label}</dt>
                <dd className="text-[15px] leading-[1.6] font-medium text-pretty text-[#1F2024] tabular-nums">
                  {joinMiddleDots(row.value)}
                </dd>
              </div>
            ))}
            {project.stack.length > 0 && (
              <div className="grid grid-cols-[72px_1fr] gap-4 border-b border-[#E4DCD1] py-3.5">
                <dt className="text-[14px] leading-[1.6] font-medium text-[#6B6762]">기술</dt>
                <dd>
                  <ul className="flex flex-wrap gap-x-3.5 gap-y-0.5 text-[15px] leading-[1.6] font-medium text-[#1F2024]">
                    {project.stack.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            )}
          </dl>
        </div>

        {/* 출시 이력과 따로 보여 줄 구현·연동 현황(데이터에 있을 때만) */}
        {project.statusNotes && project.statusNotes.length > 0 && (
          <section aria-labelledby="status-heading" className="mt-14">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h2 id="status-heading" className="text-[17px] font-bold tracking-[-0.015em] text-[#1F2024]">
                구현 및 연동 현황
              </h2>
              <p className="text-[14px] text-[#6B6762]">출시 이력과 따로 정리한 현재 상태입니다.</p>
            </div>
            <dl className="mt-4 grid grid-cols-1 border-t border-[#1F2024] sm:grid-cols-2 lg:grid-cols-4">
              {project.statusNotes.map((note) => (
                <div
                  key={note.label}
                  className="border-b border-[#E4DCD1] py-3.5 sm:pr-6 lg:border-b-0 lg:border-l lg:px-5 lg:py-4 lg:first:border-l-0 lg:first:pl-0"
                >
                  <dt className="text-[13.5px] text-[#6B6762]">{joinMiddleDots(note.label)}</dt>
                  <dd className="mt-1 text-[15.5px] leading-[1.5] font-semibold text-pretty text-[#1F2024]">
                    {joinMiddleDots(note.value)}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}
      </div>
    </section>
  );
}
