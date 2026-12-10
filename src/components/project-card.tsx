import Link from "next/link";
import type { Project } from "@/data/types";
import { Arrow, Capture, EvidenceNote } from "./portfolio-ui";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article id={project.slug} data-project={project.slug} className="project-card">
      <div className="card-copy">
        <p className="project-meta">{[project.category, project.period].filter(Boolean).join(" · ")}</p>
        <h3>{project.title}</h3>
        <p className="one-liner">{project.oneLiner}</p>
        <dl className="scope"><dt>직접 담당</dt><dd>{project.directScope}</dd></dl>
        <EvidenceNote evidence={project.cardEvidence} />
        <ul className="stack">{project.stack.map((tech) => <li key={tech}>{tech}</li>)}</ul>
      </div>
      <div className="cover-mat">
        {project.cover ? (
          <div className="browser-sheet">
            <div className="browser-bar" aria-hidden="true"><i /><i /><i /></div>
            <Capture screen={project.cover} sizes="(min-width: 1024px) 440px, (min-width: 640px) 80vw, 90vw" />
          </div>
        ) : <span>{project.title}</span>}
      </div>
      <Link className="card-link" href={`/projects/${project.slug}`} aria-label={`${project.title} 자세히 보기`}>
        자세히 보기 <Arrow />
      </Link>
    </article>
  );
}
