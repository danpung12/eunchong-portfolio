import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, getProjectSlugs } from "@/lib/projects";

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

// 공통 기반 단계의 임시 상세 화면. 디자인 시안 브랜치에서 실제 화면으로 교체한다
export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  // 데이터에 없는 주소는 not-found 화면으로 넘긴다
  if (!project) notFound();

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-24">
      <h1 className="text-2xl font-bold">{project.title}</h1>
      <p className="mt-2">{project.oneLiner}</p>
    </main>
  );
}
