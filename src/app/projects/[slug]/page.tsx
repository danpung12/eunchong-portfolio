import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchitectureTable } from "@/components/ArchitectureTable";
import { CaseBlock } from "@/components/CaseBlock";
import { ProjectHero } from "@/components/ProjectHero";
import { ScreenFigure } from "@/components/ScreenFigure";
import { Section } from "@/components/Section";
import { getNextProject, getProject, getProjectSlugs } from "@/lib/projects";

// generateStaticParams에 없는 주소는 렌더링하지 않고 404로 응답한다
export const dynamicParams = false;

// 프로젝트 상세 3개를 빌드 시점에 정적 생성한다
export function generateStaticParams() {
  return getProjectSlugs();
}

// 상세 페이지 제목과 설명을 프로젝트 데이터에서 만든다
export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: `${project.title} | 이은총 포트폴리오`, description: project.oneLiner };
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  // 데이터에 없는 주소는 not-found 화면으로 넘긴다
  if (!project) notFound();

  const nextProject = getNextProject(project.slug);
  const hasDesktopAndMobilePair =
    project.screens.length === 2 &&
    project.screens[0]?.viewport === "desktop" &&
    project.screens[1]?.viewport === "mobile";

  // 상단 링크에 붙은 note(예: API 문서 첫 응답 지연 안내)를 출처 목록에서도 일관되게 안내한다
  const linkNoteByUrl = new Map(
    project.links
      .filter((link) => Boolean(link.note))
      .map((link) => [link.url, link.note as string]),
  );

  return (
    <main className="flex flex-1 flex-col">
      <ProjectHero project={project} />

      {/* 시연 화면 + 핵심 기능 */}
      {project.screens.length > 0 || project.features.length > 0 ? (
        <Section id="screens" title="시연 화면">
          <div className="space-y-10">
            {project.screens.length > 0 ? (
              <div
                className={
                  hasDesktopAndMobilePair
                    ? "grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start lg:gap-8"
                    : "grid gap-6 md:grid-cols-2 lg:gap-8"
                }
              >
                {project.screens.map((screen, index) => (
                  <ScreenFigure
                    key={screen.src}
                    screen={screen}
                    slug={project.slug}
                    preloadImage={index === 0}
                  />
                ))}
              </div>
            ) : null}

            {project.features.length > 0 ? (
              <div className="space-y-4 border-t border-line pt-8">
                <h3 className="text-[1.125rem] leading-[1.4] font-bold tracking-[-0.01em] text-text">
                  핵심 기능
                </h3>
                <ul className="grid gap-4 md:grid-cols-3">
                  {project.features.map((feature) => (
                    <li
                      key={feature.title}
                      className="rounded-panel border border-line bg-surface p-5"
                    >
                      <p className="text-[1rem] leading-[1.45] font-bold text-text">
                        {feature.title}
                      </p>
                      {feature.body ? (
                        <p className="mt-1.5 text-[0.9375rem] leading-[1.65] text-muted">
                          {feature.body}
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {project.statusNotes && project.statusNotes.length > 0 ? (
              <div className="space-y-4 rounded-panel border border-line bg-surface-muted p-5 lg:p-6">
                <h3 className="text-[1.125rem] leading-[1.4] font-bold tracking-[-0.01em] text-text">
                  구현·연동 현황
                </h3>
                <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {project.statusNotes.map((note) => (
                    <div
                      key={note.label}
                      className="space-y-1 rounded-[10px] border border-line bg-surface p-4"
                    >
                      <dt className="text-[0.8125rem] font-semibold text-muted">
                        {note.label}
                      </dt>
                      <dd className="text-[0.9375rem] leading-[1.5] font-semibold text-text">
                        {note.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}
          </div>
        </Section>
      ) : null}

      {/* 구조 */}
      {project.architecture.length > 0 ? (
        <Section id="architecture" title="구조" topBorder>
          <div className="space-y-10 lg:space-y-12">
            {project.architecture.map((block) => (
              <ArchitectureTable key={block.title} block={block} />
            ))}
          </div>
        </Section>
      ) : null}

      {/* 핵심 문제와 조치 */}
      {project.cases.length > 0 ? (
        <Section id="cases" title="핵심 문제와 조치" topBorder>
          <div className="space-y-6 lg:space-y-8">
            {project.cases.map((projectCase) => (
              <CaseBlock key={projectCase.title} projectCase={projectCase} />
            ))}
          </div>
        </Section>
      ) : null}

      {/* 검증과 출처 */}
      <Section id="verification" title="검증과 출처" muted>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
          <div className="space-y-8">
            {project.verification.scope.length > 0 ? (
              <div className="space-y-3">
                <h3 className="text-[1.125rem] leading-[1.4] font-bold tracking-[-0.01em] text-text">
                  측정 범위와 기준
                </h3>
                <ul className="space-y-2.5 text-[1rem] leading-[1.7] text-text/90 md:text-[1.0625rem]">
                  {project.verification.scope.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-muted"
                      />
                      <span className="max-w-[40rem] tabular-nums">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {project.verification.remaining.length > 0 ? (
              <div className="space-y-3">
                <h3 className="text-[1.125rem] leading-[1.4] font-bold tracking-[-0.01em] text-text">
                  남은 과제
                </h3>
                <ul className="space-y-2 text-[1rem] leading-[1.7] text-text/90 md:text-[1.0625rem]">
                  {project.verification.remaining.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-muted"
                      />
                      <span className="max-w-[40rem] tabular-nums">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="space-y-2">
              <h3 className="text-[1.125rem] leading-[1.4] font-bold tracking-[-0.01em] text-text">
                AI 활용 범위
              </h3>
              <p className="max-w-[40rem] text-[1rem] leading-[1.7] text-muted md:text-[1.0625rem]">
                {project.aiUsage}
              </p>
            </div>
          </div>

          {project.verification.sources.length > 0 ? (
            <div className="space-y-4">
              <h3 className="text-[1.125rem] leading-[1.4] font-bold tracking-[-0.01em] text-text">
                원문·코드 출처
              </h3>
              <ul className="divide-y divide-line rounded-panel border border-line bg-surface">
                {project.verification.sources.map((source) => {
                  const note = source.note ?? linkNoteByUrl.get(source.url);
                  return (
                    <li key={`${source.type}-${source.url}`} className="px-4 py-2">
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] w-full items-center justify-between gap-2 text-[0.9375rem] font-semibold text-accent transition-colors duration-150 hover:text-accent-strong hover:underline hover:underline-offset-4"
                      >
                        <span>{source.label}</span>
                        <span aria-hidden="true">↗</span>
                        <span className="sr-only"> (새 탭)</span>
                      </a>
                      {note ? (
                        <p className="pb-2 text-[0.8125rem] leading-[1.5] text-muted">
                          {note}
                        </p>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : null}
        </div>
      </Section>

      {/* 하단 프로젝트 이동 */}
      <nav
        aria-label="프로젝트 이동"
        className="bg-bg py-8 lg:py-10"
      >
        <div className="mx-auto flex w-full max-w-[1120px] flex-wrap items-center justify-between gap-4 px-5 lg:px-6">
          <Link
            href="/#projects"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-[0.9375rem] font-semibold text-accent transition-colors duration-150 hover:text-accent-strong hover:underline hover:underline-offset-4"
          >
            <span aria-hidden="true">←</span>
            <span>프로젝트 목록</span>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group inline-flex min-h-[44px] items-center gap-1.5 text-[0.9375rem] font-semibold text-accent transition-colors duration-150 hover:text-accent-strong hover:underline hover:underline-offset-4"
          >
            <span>다음 프로젝트: {nextProject.title}</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-150 group-hover:translate-x-0.5"
            >
              →
            </span>
          </Link>
        </div>
      </nav>
    </main>
  );
}
