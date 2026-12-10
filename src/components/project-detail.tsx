import Link from "next/link";
import type { ArchitectureBlock, Project, ProjectCase, Step } from "@/data/types";
import { getNextProject } from "@/lib/projects";
import { Arrow, Capture, EvidenceNote, LinkList } from "./portfolio-ui";

const sections = [
  { id: "screens", title: "시연 화면" },
  { id: "architecture", title: "구조와 구현" },
  { id: "cases", title: "문제 해결" },
  { id: "verification", title: "검증과 출처" },
];

function ProjectHero({ project }: { project: Project }) {
  return (
    <header className="project-hero">
      <div className="wrap">
        <Link href="/#projects" className="back-link"><Arrow direction="left" /> 프로젝트 목록</Link>
        <div className="detail-intro">
          <div>
            <p className="project-meta">{project.category}</p>
            <h1>{project.title}</h1>
            <p className="detail-lead">{project.oneLiner}</p>
          </div>
          <div className="result-sheet">
            <p className="sheet-label">대표 결과</p>
            <EvidenceNote evidence={project.heroEvidence} />
          </div>
        </div>
        <dl className="meta-grid">
          <div><dt>기간</dt><dd>{project.period}</dd></div>
          <div><dt>직접 담당</dt><dd>{project.directScope}</dd></div>
          <div><dt>기술 스택</dt><dd>{project.stack.join(" · ")}</dd></div>
        </dl>
        <LinkList links={project.links} />
      </div>
    </header>
  );
}

function StepList({ steps }: { steps: Step[] }) {
  return (
    <ul className="step-list">
      {steps.map((step) => <li key={step.title}><b>{step.title}</b>{step.body && <p>{step.body}</p>}</li>)}
    </ul>
  );
}

function Architecture({ block }: { block: ArchitectureBlock }) {
  return (
    <article className="reading-block">
      <h3>{block.title}</h3>
      {block.summary && <p>{block.summary}</p>}
      {block.kind === "table" ? (
        <table className="data-table">
          <caption className="sr-only">{block.title}</caption>
          <thead><tr>{block.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
          <tbody>{block.rows.map(([label, ...cells]) => (
            <tr key={label}><th scope="row">{label}</th>{cells.map((cell, i) => <td key={i}>{cell}</td>)}</tr>
          ))}</tbody>
        </table>
      ) : <StepList steps={block.steps} />}
      {block.note && <p className="caption">{block.note}</p>}
    </article>
  );
}

function CaseStudy({ item }: { item: ProjectCase }) {
  const fields = [["문제", item.problem], ["원인", item.cause], ["조치", item.action], ["확인 결과", item.result]];
  return (
    <article className="case-sheet">
      <h3>{item.title}</h3>
      <dl className="definition-rows">
        {fields.map(([label, value]) => value && <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
      {item.steps && <StepList steps={item.steps} />}
      {item.metrics && (
        <table className="data-table">
          <caption className="sr-only">{item.title} 변경 전후 비교</caption>
          <thead><tr><th scope="col">지표</th><th scope="col">변경 전</th><th scope="col">변경 후</th></tr></thead>
          <tbody>{item.metrics.map((metric) => (
            <tr key={metric.label}><th scope="row">{metric.label}{metric.note && <small>{metric.note}</small>}</th><td>{metric.before}</td><td>{metric.after}</td></tr>
          ))}</tbody>
        </table>
      )}
      {item.scopeNote && <p className="caption">{item.scopeNote}</p>}
      <LinkList links={item.evidenceLinks} />
    </article>
  );
}

export function ProjectDetail({ project }: { project: Project }) {
  const next = getNextProject(project.slug);
  return (
    <main id="main-content" data-project={project.slug}>
      <ProjectHero project={project} />
      <div className="wrap reading-layout">
        <nav className="detail-toc" aria-label="상세 페이지 목차">
          <p>이 페이지에서</p>
          {sections.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
        </nav>
        <div className="reading-column">
          <section id="screens">
            <h2 className="ruled-heading">시연 화면</h2>
            <div className="screen-gallery">
              {project.screens.map((screen) => (
                <figure key={screen.src} className={`screen-${screen.viewport}`}>
                  <Capture screen={screen} sizes={screen.viewport === "mobile" ? "220px" : "(min-width: 1024px) 640px, 90vw"} />
                  <figcaption>{screen.isDemoData && "시연 화면 · 예시 수치 · "}{screen.caption}</figcaption>
                </figure>
              ))}
            </div>
            <h3>핵심 기능</h3>
            <StepList steps={project.features} />
            <p className="caption">{project.aiUsage}</p>
          </section>
          <section id="architecture">
            <h2 className="ruled-heading">구조와 구현</h2>
            {project.architecture.map((block) => <Architecture key={block.title} block={block} />)}
            {project.statusNotes && <article className="reading-block">
              <h3>예약·결제 백엔드 구현 현황</h3>
              <dl className="definition-rows">{project.statusNotes.map(({ label, value }) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}</dl>
            </article>}
          </section>
          <section id="cases">
            <h2 className="ruled-heading">문제 해결</h2>
            {project.cases.map((item) => <CaseStudy key={item.title} item={item} />)}
          </section>
          <section id="verification">
            <h2 className="ruled-heading">검증과 출처</h2>
            <h3>확인 범위</h3>
            <ul className="notes">{project.verification.scope.map((note) => <li key={note}>{note}</li>)}</ul>
            {!!project.verification.remaining.length && <>
              <h3>남은 과제</h3>
              <ul className="notes">{project.verification.remaining.map((note) => <li key={note}>{note}</li>)}</ul>
            </>}
            <h3>출처</h3>
            <LinkList links={project.verification.sources} />
          </section>
        </div>
      </div>
      <nav className="wrap project-turn" aria-label="프로젝트 이동">
        <Link href="/#projects"><Arrow direction="left" /> 프로젝트 목록</Link>
        <Link href={`/projects/${next.slug}`}><span><small>다음 프로젝트</small>{next.title}</span><Arrow /></Link>
      </nav>
    </main>
  );
}
