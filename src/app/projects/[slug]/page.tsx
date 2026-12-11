import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { ProjectArchitectureSection } from "@/components/detail/ProjectArchitectureSection";
import { ProjectBottomNav } from "@/components/detail/ProjectBottomNav";
import { ProjectCasesSection } from "@/components/detail/ProjectCasesSection";
import { ProjectFeaturesSection } from "@/components/detail/ProjectFeaturesSection";
import { ProjectHero, type JumpItem } from "@/components/detail/ProjectHero";
import { ProjectScreens } from "@/components/detail/ProjectScreens";
import { ProjectVerificationSection, hasVerificationContent } from "@/components/detail/ProjectVerificationSection";
import { profile } from "@/data/profile";
import { getNextProject, getProject, getProjects, getProjectSlugs } from "@/lib/projects";

// generateStaticParams에 없는 주소는 렌더링하지 않고 404로 응답한다
export const dynamicParams = false;

// 프로젝트 상세 3개를 빌드 시점에 정적 생성한다
export function generateStaticParams() {
  return getProjectSlugs();
}

// 상세 페이지 제목과 설명을 프로젝트 데이터에서 만든다
export async function generateMetadata(
  { params }: PageProps<"/projects/[slug]">,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const title = `${project.title} | 이은총 포트폴리오`;
  // 카카오톡 등 공유 미리보기에도 프로젝트 제목이 뜨도록 openGraph를 함께 채운다.
  // openGraph를 새로 정하면 루트의 미리보기 이미지가 빠지므로 부모에서 확정된 이미지를 이어받는다
  const resolved = await parent;
  return {
    title,
    description: project.oneLiner,
    openGraph: {
      title,
      description: project.oneLiner,
      url: `/projects/${project.slug}`,
      images: resolved.openGraph?.images,
    },
    twitter: { card: "summary_large_image", title, description: project.oneLiner, images: resolved.twitter?.images },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  // 데이터에 없는 주소는 not-found 화면으로 넘긴다
  if (!project) notFound();

  const allProjects = getProjects();
  const currentIndex = allProjects.findIndex((item) => item.slug === project.slug);
  const previousProject = allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];
  const nextProject = getNextProject(project.slug);

  // 상단 바로가기는 실제로 렌더링되는 본문 구역만 가리킨다
  const jumpItems: JumpItem[] = [
    ...(project.architecture.length > 0 ? [{ href: "#architecture", label: "구조와 흐름" }] : []),
    ...(project.cases.length > 0 ? [{ href: "#cases", label: "문제 해결과 구현" }] : []),
    ...(hasVerificationContent(project) ? [{ href: "#verification", label: "검증 범위와 출처" }] : []),
  ];

  return (
    <div className="flex min-h-full flex-col bg-[#FCFAF7] text-[#1F2024]">
      <SiteHeader name={profile.name} />

      <main id="main-content" className="flex-1 break-keep wrap-break-word">
        <ProjectHero project={project} jumpItems={jumpItems} />
        <ProjectScreens slug={project.slug} projectTitle={project.title} screens={project.screens} />
        <ProjectFeaturesSection features={project.features} />
        <ProjectArchitectureSection slug={project.slug} blocks={project.architecture} />
        <ProjectCasesSection cases={project.cases} />
        <ProjectVerificationSection project={project} />
      </main>

      <ProjectBottomNav previousProject={previousProject} nextProject={nextProject} profile={profile} />
    </div>
  );
}
