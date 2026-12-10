import { projects } from "@/data/projects";
import type { Project, ProjectSlug } from "@/data/types";

// 홈 노출 순서대로 전체 프로젝트 조회
export function getProjects(): Project[] {
  return projects;
}

// 상세 주소의 slug로 프로젝트 조회. 없는 주소면 undefined를 돌려 not-found로 넘긴다
export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

// 정적 생성할 상세 주소 목록(generateStaticParams용)
export function getProjectSlugs(): { slug: ProjectSlug }[] {
  return projects.map((project) => ({ slug: project.slug }));
}

// 상세 하단 "다음 프로젝트 →" 링크 대상. 마지막 프로젝트 다음은 첫 프로젝트로 돌아간다
export function getNextProject(slug: ProjectSlug): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
