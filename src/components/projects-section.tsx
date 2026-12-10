import Image from "next/image";
import Link from "next/link";
import { profile } from "@/data/profile";
import type { Evidence, Project, ProjectSlug } from "@/data/types";
import { ExternalIcon } from "./icons";
import { SectionHeading } from "./section-heading";

// 프로젝트마다 캡처 밑에 까는 파스텔 받침색(DESIGN-v2.md 3절). 각 앱의 대표색에 맞췄다
const MAT_COLOR: Record<ProjectSlug, string> = {
  pickon: "#E8ECFF",
  withart: "#FFF1C9",
  leesns: "#DFF2E9",
};

// 근거 문장: 형광펜 구절 하나 + 바로 아래 측정 범위. 수치와 범위를 떼어 놓지 않는다
function EvidenceLine({ evidence }: { evidence: Evidence }) {
  return (
    <div>
      <p className="text-[clamp(1.25rem,1.1rem+0.55vw,1.625rem)] leading-[1.5] font-semibold tracking-[-0.02em]">
        {evidence.lead}
        <strong className="marker">{evidence.highlight}</strong>
        {evidence.tail}
      </p>
      <p className="mt-2 text-[14.5px] leading-[1.6] text-graphite">{evidence.caveat}</p>
    </div>
  );
}

// 프로젝트 한 개를 "캡처 받침 + 글" 한 행으로 보여 준다. flip이면 넓은 화면에서 좌우를 바꿔 지그재그로 놓는다
function ProjectRow({ project, flip, eager }: { project: Project; flip: boolean; eager: boolean }) {
  const titleId = `${project.slug}-title`;
  const notes = project.links.filter((link) => link.note);
  return (
    <article
      id={project.slug}
      aria-labelledby={titleId}
      className={`grid items-center gap-8 lg:gap-16 ${
        flip ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)]" : "lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]"
      }`}
    >
      <div
        className={`rounded-[28px] p-4 sm:p-8 lg:p-9 ${flip ? "lg:order-2" : ""}`}
        style={{ backgroundColor: MAT_COLOR[project.slug] }}
      >
        {project.cover ? (
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            width={project.cover.width}
            height={project.cover.height}
            sizes="(min-width: 1024px) 560px, calc(100vw - 4.5rem)"
            loading={eager ? "eager" : "lazy"}
            className="h-auto w-full rounded-[14px] border border-ink/10"
          />
        ) : (
          // 캡처가 없으면 받침 위에 프로젝트 이름만 크게 둔다
          <div className="grid aspect-[16/10] place-items-center text-[40px] font-extrabold tracking-[-0.03em]">
            {project.title}
          </div>
        )}
      </div>

      <div className="min-w-0">
        <h3
          id={titleId}
          className="text-[clamp(1.75rem,1.45rem+1.1vw,2.25rem)] leading-[1.2] font-extrabold tracking-[-0.025em]"
        >
          {project.title}
        </h3>
        <p className="mt-2.5 text-[17px] leading-[1.6]">{project.oneLiner}</p>
        <p className="mt-1.5 flex flex-wrap gap-x-4 text-[15px] text-graphite tabular-nums">
          {project.category ? <span>{project.category}</span> : null}
          <span>{project.period}</span>
        </p>

        <div className="mt-7">
          <EvidenceLine evidence={project.cardEvidence} />
        </div>

        <dl className="mt-7 grid grid-cols-[5rem_minmax(0,1fr)] gap-x-3 gap-y-2.5 text-[15.5px] leading-[1.6]">
          <dt className="font-bold">직접 담당</dt>
          <dd className="text-graphite">{project.directScope}</dd>
          <dt className="font-bold">기술</dt>
          <dd className="text-graphite">{project.stack.join(", ")}</dd>
          <dt className="font-bold">링크</dt>
          <dd>
            {/* 링크가 많아 줄이 바뀌어도 값 칸 안에서만 접히도록 표의 한 행으로 둔다 */}
            <ul className="flex flex-wrap gap-x-4 gap-y-1">
              {project.links.map((link) => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-link inline-flex items-center gap-1"
                  >
                    {link.label}
                    <ExternalIcon />
                    <span className="sr-only"> (새 창)</span>
                  </a>
                </li>
              ))}
            </ul>
            {notes.map((link) => (
              <p key={link.url} className="mt-1.5 text-[14px] leading-[1.6] text-graphite">
                {link.label}: {link.note}
              </p>
            ))}
          </dd>
        </dl>

        <Link href={`/projects/${project.slug}`} className="btn btn-line btn-sm mt-8">
          자세히 보기
          <span className="sr-only">: {project.title}</span>
        </Link>
      </div>
    </article>
  );
}

// 프로젝트 구역: 데이터 순서대로 세 행을 지그재그로 놓고, 끝에 AI 활용 범위를 적는다
export function ProjectsSection({ projects }: { projects: Project[] }) {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="page-wrap pt-6 pb-24 sm:pb-32">
      <SectionHeading
        id="projects-heading"
        title="프로젝트."
        description="직접 만들고 배포한 서비스 세 개입니다. 수치에는 측정한 범위를 바로 아래에 함께 적었습니다."
      />
      <div className="mt-14 flex flex-col gap-20 sm:mt-16 lg:gap-28">
        {projects.map((project, index) => (
          <ProjectRow key={project.slug} project={project} flip={index % 2 === 1} eager={index === 0} />
        ))}
      </div>
      <p className="mt-20 border-t border-rule pt-6 text-[15px] leading-[1.7] text-graphite sm:mt-24">
        <span className="mr-2 font-bold text-ink">AI 활용 범위</span>
        {profile.aiUsage}
      </p>
    </section>
  );
}
