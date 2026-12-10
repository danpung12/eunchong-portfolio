import { Fragment } from "react";
import { profile } from "@/data/profile";
import { getProjects } from "@/lib/projects";
import { Arrow, OutLink } from "@/components/portfolio-ui";
import { ProjectCard } from "@/components/project-card";

export default function Home() {
  const projects = getProjects();
  return (
    <main id="main-content">
      <section className="hero wrap" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="byline"><b>{profile.name}</b><span>{profile.role}</span></p>
          <h1 id="hero-title">{profile.headline.map((line) => (
            <span key={line}>{line.split(" ").map((word) => (
              <Fragment key={word}><span className="headline-word">{word}</span>{" "}</Fragment>
            ))}</span>
          ))}</h1>
          <div className="lead">{profile.lead.map((line) => <p key={line}>{line}</p>)}</div>
          <div className="hero-actions">
            <a className="primary-link" href="#projects">대표 프로젝트 보기 <Arrow direction="down" /></a>
            {profile.resumePdf && <OutLink link={profile.resumePdf} className="outline-link" />}
            <div className="hero-social">{profile.links.map((link) => <OutLink key={link.url} link={link} />)}</div>
          </div>
        </div>
        <nav className="project-index" aria-label="프로젝트 색인">
          <p className="index-label">프로젝트 색인</p>
          {projects.map((project) => (
            <a key={project.slug} data-project={project.slug} href={`#${project.slug}`}>
              <span>{project.title}</span><Arrow direction="down" />
            </a>
          ))}
        </nav>
      </section>
      <section id="projects" className="projects-section wrap">
        <h2 className="ruled-heading">대표 프로젝트</h2>
        <div className="cards">{projects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
      </section>
      <section id="about" className="about-section">
        <div className="wrap about-grid">
          <div>
            <h2>소개</h2>
            <p className="about-name">{profile.name}</p>
            <p>{profile.role} · {profile.roleDetail}</p>
            <dl className="about-facts">
              <dt>학력</dt><dd>{profile.education}</dd>
              <dt>자격증</dt><dd>{profile.certifications.join(" · ")}</dd>
              <dt>AI 활용</dt><dd>{profile.aiUsage}</dd>
            </dl>
          </div>
          <div>
            <h2>기술</h2>
            <dl className="skill-list">{profile.skills.map(({ group, items }) => (
              <div key={group}><dt>{group}</dt><dd>{items.join(" · ")}</dd></div>
            ))}</dl>
          </div>
        </div>
      </section>
    </main>
  );
}
