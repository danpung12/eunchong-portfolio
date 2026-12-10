import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArchitectureBlock } from "@/components/architecture-block";
import { CaseBlock } from "@/components/case-block";
import { FeatureList } from "@/components/feature-list";
import { ProjectHero } from "@/components/project-hero";
import { ProjectPager } from "@/components/project-pager";
import { ScreenFigure } from "@/components/screen-figure";
import { Section } from "@/components/section";
import { StatusNotes } from "@/components/status-notes";
import { VerificationList } from "@/components/verification-list";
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

// 프로젝트 상세: 상단 색 띠 → (구현·연동 현황) → 시연 화면 → 구조 → 문제 해결 → 검증과 출처 → 하단 이동
export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  // 데이터에 없는 주소는 not-found 화면으로 넘긴다
  if (!project) notFound();

  const nextProject = getNextProject(project.slug);

  return (
    <>
      <ProjectHero project={project} />

      {/* 출시 이력(대표 결과)과 따로 보여 줘야 하는 구현·연동 현황은 상단 바로 아래에 둔다 */}
      {project.statusNotes && project.statusNotes.length > 0 && (
        <Section id="status" title="구현·연동 현황">
          <StatusNotes notes={project.statusNotes} />
        </Section>
      )}

      {project.screens.length > 0 && (
        <Section id="screens" title="시연 화면" divider={Boolean(project.statusNotes?.length)}>
          <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:gap-6 lg:gap-10">
            {project.screens.map((screen) => (
              <ScreenFigure key={screen.src} screen={screen} slug={project.slug} />
            ))}
          </div>
          {project.features.length > 0 && (
            <div className="mt-12 lg:mt-14">
              <h3 className="text-block">핵심 기능</h3>
              <div className="mt-4">
                <FeatureList features={project.features} />
              </div>
            </div>
          )}
        </Section>
      )}

      {project.architecture.length > 0 && (
        <Section id="architecture" title="구조" divider>
          <div className="max-w-article space-y-12 lg:space-y-14">
            {project.architecture.map((block) => (
              <ArchitectureBlock key={block.title} block={block} />
            ))}
          </div>
        </Section>
      )}

      {project.cases.length > 0 && (
        <Section id="cases" title="문제 해결" divider>
          <div className="max-w-article space-y-6 lg:space-y-8">
            {project.cases.map((item) => (
              <CaseBlock key={item.title} item={item} />
            ))}
          </div>
        </Section>
      )}

      <Section id="verification" title="검증과 출처" divider>
        <VerificationList project={project} />
      </Section>

      <ProjectPager next={nextProject} />
    </>
  );
}
