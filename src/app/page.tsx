import { AboutSection } from "@/components/about-section";
import { Hero } from "@/components/hero";
import { ProjectCard } from "@/components/project-card";
import { Section } from "@/components/section";
import { profile } from "@/data/profile";
import { getProjects } from "@/lib/projects";

// 홈: 히어로 → 대표 프로젝트(PickOn → WithArt → LeeSNS) → 소개·기술. 연락은 공통 하단(SiteFooter)이 맡는다
export default function Home() {
  const projects = getProjects();

  return (
    <>
      <Hero profile={profile} />
      <Section id="projects" title="대표 프로젝트">
        {/* 세 카드 모두 같은 방향(색 면 왼쪽)이다. 좌우를 번갈아 바꾸지 않는다 */}
        <ul role="list" className="grid gap-6 lg:gap-8">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </Section>
      <AboutSection profile={profile} />
    </>
  );
}
