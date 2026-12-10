import Link from "next/link";
import type { ExternalLink, Project } from "@/data/types";
import { ArrowLeftIcon, ExternalArrowIcon } from "./DetailIcons";

interface ProjectHeroDossierProps {
  project: Project;
}

// 외부 링크 중 첫 번째 서비스/웹 링크는 주 버튼, 나머지는 단정한 보조 버튼으로 계층을 나눈다
function isPrimaryLink(link: ExternalLink, index: number): boolean {
  return index === 0 && (link.type === "service" || link.type === "app");
}

export function ProjectHeroDossier({ project }: ProjectHeroDossierProps) {
  const linkNotes = project.links.filter((link): link is ExternalLink & { note: string } => Boolean(link.note));
  const hasStatusNotes = Boolean(project.statusNotes && project.statusNotes.length > 0);
  const hasScreens = project.screens.length > 0;
  const hasArchitecture = project.architecture.length > 0;
  const hasCases = project.cases.length > 0;

  // 이 페이지에 실제로 존재하는 구역만 빠른 이동 목차에 노출한다
  const jumpItems = [
    ...(hasScreens ? [{ href: "#screens", label: "서비스 화면" }] : []),
    ...(hasArchitecture ? [{ href: "#architecture", label: "구조와 흐름" }] : []),
    ...(hasCases ? [{ href: "#cases", label: "문제 해결 사례" }] : []),
    { href: "#verification", label: "검증 범위와 출처" },
  ];

  return (
    <section aria-labelledby="project-title" className="bg-[#FCFAF7] pt-8 pb-10 sm:pt-11 sm:pb-12">
      <div className="mx-auto w-full max-w-[1080px] px-5 sm:px-6">
        {/* 상단 경로 안내: 홈의 프로젝트 목록으로 바로 돌아갈 수 있다 */}
        <nav aria-label="현재 위치" className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 rounded-lg py-1 text-[14px] font-semibold text-[#5A5753] transition-colors hover:text-[#1F2024]"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            <span>대표 프로젝트 목록</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#5A5753]">
            {project.category && (
              <span className="rounded-md bg-[#F4EFE8] px-2.5 py-0.5 text-[#3D3A37] ring-1 ring-[#E5DDD2]">
                {project.category}
              </span>
            )}
            <span className="tabular-nums">{project.period}</span>
          </div>
        </nav>

        {/* 메인 헤더 + 우측 요약 명세 2열 구성 */}
        <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-11">
          {/* 좌측: 프로젝트명, 한 줄 소개, 대표 근거(형광펜+caveat), 외부 링크 */}
          <div className="lg:col-span-7">
            <h1
              id="project-title"
              className="break-keep text-[34px] leading-[1.16] font-extrabold tracking-[-0.03em] text-[#1F2024] sm:text-[44px]"
            >
              {project.title}
            </h1>

            <p className="mt-3 max-w-[54ch] break-keep text-[17px] leading-[1.6] font-medium text-[#3D3A37] sm:text-[18px]">
              {project.oneLiner}
            </p>

            {/* 대표 결과 + 측정 범위(caveat): 홈과 동일한 좌측 코발트 스파인 + 42% 살구 형광펜 */}
            <div className="mt-6 rounded-[14px] border border-[#E6DFD5] border-l-[3.5px] border-l-[#2458D3] bg-white px-5 py-4 shadow-[0_2px_12px_rgba(31,32,36,0.03)]">
              <p className="break-keep text-[16px] leading-[1.65] text-[#1F2024] tabular-nums sm:text-[16.5px]">
                {project.heroEvidence.lead}
                <mark className="mark-highlight">{project.heroEvidence.highlight}</mark>
                {project.heroEvidence.tail ?? ""}
              </p>
              <p className="mt-2 break-keep text-[13.5px] leading-[1.55] text-[#5A5753] tabular-nums">
                {project.heroEvidence.caveat}
              </p>
            </div>

            {/* 외부 링크 버튼 그룹 */}
            {project.links.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                {project.links.map((link, index) => {
                  const primary = isPrimaryLink(link, index);
                  return (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        primary
                          ? "inline-flex items-center gap-1.5 rounded-[10px] bg-[#1F2024] px-4 py-2.5 text-[14px] font-semibold text-[#FCFAF7] transition-colors hover:bg-[#33353C]"
                          : "inline-flex items-center gap-1.5 rounded-[10px] border border-[#DED6CA] bg-white px-4 py-2.5 text-[14px] font-semibold text-[#1F2024] transition-colors hover:border-[#C5B9A8] hover:bg-[#F7F3EC]"
                      }
                    >
                      <span>{link.label}</span>
                      <ExternalArrowIcon className="h-3.5 w-3.5 opacity-80" />
                    </a>
                  );
                })}
              </div>
            )}

            {/* 링크별 안내 문구 (예: LeeSNS Render 콜드 스타트 안내) */}
            {linkNotes.length > 0 && (
              <div className="mt-3 space-y-1">
                {linkNotes.map((link) => (
                  <p key={link.url} className="break-keep text-[13px] leading-[1.55] text-[#5A5753]">
                    {link.label} 안내: {link.note}
                  </p>
                ))}
              </div>
            )}
          </div>

          {/* 우측: 직접 담당·기술 스택·핵심 기능 명세 */}
          <aside
            aria-label="프로젝트 요약 정보"
            className="rounded-[18px] border border-[#E6DFD5] bg-[#F4EFE8]/75 p-4 sm:p-6 lg:col-span-5"
          >
            <dl className="space-y-4">
              <div>
                <dt className="text-[13px] font-bold text-[#2458D3]">직접 담당</dt>
                <dd className="mt-1 break-keep text-[14.5px] leading-[1.6] font-medium text-[#1F2024]">
                  {project.directScope}
                </dd>
              </div>

              {project.features.length > 0 && (
                <div className="border-t border-[#E4DCD1] pt-4">
                  <dt className="text-[13px] font-bold text-[#2458D3]">핵심 기능</dt>
                  <dd className="mt-2">
                    <ul className="space-y-2 text-[14px] leading-[1.55] text-[#45423E]">
                      {project.features.map((feature) => (
                        <li key={feature.title} className="flex items-start gap-2">
                          <span
                            className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#2458D3]/75"
                            aria-hidden="true"
                          />
                          <span className="break-keep">
                            <strong className="font-semibold text-[#1F2024]">{feature.title}</strong>
                            {feature.body && (
                              <span className="mt-0.5 block text-[13.5px] leading-[1.55] text-[#5A5753]">
                                {feature.body}
                              </span>
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              )}

              {project.stack.length > 0 && (
                <div className="border-t border-[#E4DCD1] pt-4">
                  <dt className="text-[13px] font-bold text-[#2458D3]">사용 기술</dt>
                  <dd className="mt-2">
                    <ul className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-[#E2DAD0] bg-white px-2.5 py-0.5 text-[12.5px] font-medium text-[#3D3A37]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              )}
            </dl>
          </aside>
        </div>

        {/* 출시 이력과 구분해 보여 주는 구현·연동 현황 (WithArt처럼 statusNotes가 있을 때만 렌더링) */}
        {hasStatusNotes && project.statusNotes && (
          <div className="mt-8 rounded-[16px] border border-[#E6DFD5] bg-white px-5 py-4 sm:px-6 sm:py-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-[15px] font-bold text-[#1F2024]">구현 및 연동 현황</h2>
              <p className="break-keep text-[13px] text-[#5A5753]">
                기존 출시 서비스 이력과 새 예약·결제 백엔드의 현재 상태를 구분해 정리했습니다.
              </p>
            </div>
            <dl className="mt-4 grid grid-cols-1 gap-3 border-t border-[#EFE9E0] pt-4 sm:grid-cols-2 lg:grid-cols-4">
              {project.statusNotes.map((note) => (
                <div key={note.label} className="rounded-[10px] bg-[#FCFAF7] px-3.5 py-2.5 ring-1 ring-[#EAE3D8]">
                  <dt className="text-[12.5px] font-medium text-[#5A5753]">{note.label}</dt>
                  <dd className="mt-1 break-keep text-[14px] font-semibold text-[#1F2024]">{note.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {/* 본문 내 섹션 바로가기 바 */}
        <nav
          aria-label="상세 페이지 목차"
          className="mt-8 flex flex-wrap items-center gap-2 border-t border-[#E6DFD5] pt-5"
        >
          <span className="mr-1 text-[13px] font-semibold text-[#5A5753]">이 페이지 구성</span>
          {jumpItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full border border-[#E4DCD1] bg-white px-3.5 py-1.5 text-[13px] font-medium text-[#353330] transition-colors hover:border-[#2458D3] hover:text-[#2458D3]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
