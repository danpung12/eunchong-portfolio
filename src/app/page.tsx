import { Hero } from "@/components/Hero";
import { ProjectCard } from "@/components/ProjectCard";
import { Section } from "@/components/Section";
import { profile } from "@/data/profile";
import { getProjects } from "@/lib/projects";

export default function Home() {
  const projects = getProjects();

  return (
    <main className="flex flex-1 flex-col">
      <Hero profile={profile} />

      <Section id="projects" title="대표 프로젝트" topBorder>
        <div className="space-y-6 lg:space-y-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              preloadImage={index === 0}
            />
          ))}
        </div>
      </Section>

      <Section id="about" title="소개와 기술" muted>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-[1.125rem] leading-[1.4] font-bold tracking-[-0.01em] text-text">
                기본 정보
              </h3>
              <dl className="divide-y divide-line border-y border-line">
                <div className="grid grid-cols-[88px_minmax(0,1fr)] gap-4 py-3.5 text-[0.9375rem] md:text-[1rem]">
                  <dt className="font-semibold text-muted">학력</dt>
                  <dd className="text-text">{profile.education}</dd>
                </div>
                <div className="grid grid-cols-[88px_minmax(0,1fr)] gap-4 py-3.5 text-[0.9375rem] md:text-[1rem]">
                  <dt className="font-semibold text-muted">자격증</dt>
                  <dd className="text-text">{profile.certifications.join(", ")}</dd>
                </div>
              </dl>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-[1.125rem] leading-[1.4] font-bold tracking-[-0.01em] text-text">
                AI 활용 범위
              </h3>
              <p className="max-w-[40rem] text-[1rem] leading-[1.7] tracking-[-0.005em] text-muted md:text-[1.0625rem]">
                {profile.aiUsage}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-[1.125rem] leading-[1.4] font-bold tracking-[-0.01em] text-text">
              기술
            </h3>
            <dl className="divide-y divide-line border-y border-line">
              {profile.skills.map((skillGroup) => (
                <div
                  key={skillGroup.group}
                  className="grid gap-1.5 py-3.5 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-5"
                >
                  <dt className="text-[0.875rem] leading-[1.6] font-semibold text-muted">
                    {skillGroup.group}
                  </dt>
                  <dd className="text-[0.9375rem] leading-[1.65] text-text md:text-[1rem]">
                    {skillGroup.items.join(" · ")}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>
    </main>
  );
}
