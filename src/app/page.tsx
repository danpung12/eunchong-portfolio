import Image from "next/image";
import { profile } from "@/data/profile";
import type { Project } from "@/data/types";
import { getProjects } from "@/lib/projects";
import styles from "./page.module.css";

const paths = {
  terminal: "m5 6 5 5-5 5m8 1h6",
  down: "M12 4v15m-6-6 6 6 6-6",
  external: "M6 18 18 6M7 6h11v11",
  mail: "M3 5h18v14H3z M3 6l9 7 9-7",
  school: "m2 9 10-5 10 5-10 5z M6 11v5q6 6 12 0v-5",
  certificate: "M4 3h15v11H4z M7 7h8 M7 10h4 M13 15l-1 6 4-2 3 2-1-6",
  patent: "M5 2h10l4 4v16H5z M14 2v5h5 M8 11h7 M8 15h7",
};

function Icon({ name }: { name: keyof typeof paths }) {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>;
}

function ProjectEntry({ project }: { project: Project }) {
  const { cover, cardEvidence, links } = project;
  const service = links.find((link) => link.type === "service");
  const source = links.find((link) => link.type === "github");
  const mobile = project.screens.find((screen) => screen.viewport === "mobile");
  const integration = project.statusNotes?.find((note) => note.label === "기존 웹·앱 연동");
  return (
    <article id={project.slug} className={styles.project}>
      <div className={styles.preview} data-project={project.slug}>
        {cover && (
          <div className={styles.browserFrame}>
            <div className={styles.browserBar} aria-hidden="true"><i /><i /><i /></div>
            <Image src={cover.src} alt={cover.alt} width={cover.width} height={cover.height}
              sizes="(max-width: 760px) 85vw, 320px" />
          </div>
        )}
        {mobile && (
          <div className={styles.phoneFrame}>
            <Image src={mobile.src} alt={mobile.alt} width={mobile.width} height={mobile.height}
              sizes="(max-width: 760px) 20vw, 85px" />
          </div>
        )}
        {service && <a className={styles.previewLink} href={service.url} aria-label={`${project.title} 서비스 열기`} />}
      </div>
      <p className={styles.period}>{project.period}</p>
      <h3>{project.title}</h3>
      <p className={styles.description}>{project.oneLiner}</p>
      <div className={styles.evidence}>
        <p>{cardEvidence.lead}<strong>{cardEvidence.highlight}</strong>{cardEvidence.tail}</p>
        <p>{cardEvidence.caveat}</p>
        {integration && <p>{integration.label} · {integration.value}</p>}
      </div>
      <div className={styles.projectLinks}>
        {[service, source].map((link) => link && (
          <a key={link.url} href={link.url} aria-label={`${project.title} ${link.label}`}>
            {link.label}<Icon name="external" />
          </a>
        ))}
      </div>
    </article>
  );
}

export default function Home() {
  const projects = getProjects();
  const email = `mailto:${profile.email}`;
  return (
    <div className={styles.home} id="top">
      <a href="#main" className={styles.skip}>본문 바로가기</a>
      <header className={styles.header}>
        <div className={styles.bar}>
          <a href="#top" className={styles.brand}><span><Icon name="terminal" /></span>{profile.name}<small>포트폴리오</small></a>
          <nav aria-label="주요 메뉴">
            <a href="#projects">프로젝트</a><a href="#background">이력</a>
            <a href="#contact" className={styles.contactNav}>연락<Icon name="mail" /></a>
          </nav>
        </div>
      </header>
      <main id="main">
        <section className={styles.hero} aria-labelledby="intro-title">
          <div className={styles.heroPrint} aria-hidden="true">
            <Image src="/art/workstation.webp" alt="" width={880} height={880} sizes="(max-width: 760px) 260px, 350px" preload />
          </div>
          <div className={styles.intro}>
            <p className={styles.byline}><b>{profile.name}</b><span>{profile.role}</span></p>
            <h1 id="intro-title">{profile.headline.map((line) => <span key={line}>{line}</span>)}</h1>
            <p className={styles.introText}>PickOn의 실시간 투표와 WithArt의 예약·결제 백엔드를 NestJS로 개발했습니다.</p>
            <div className={styles.actions}>
              <a className={styles.primary} href="#projects">프로젝트 보기<Icon name="down" /></a>
              {profile.links.map((link) => <a key={link.url} href={link.url}>{link.label}<Icon name="external" /></a>)}
            </div>
          </div>
        </section>
        <section id="projects" className={styles.projectsBlock} aria-labelledby="project-title">
          <div className={styles.inner}>
            <h2 id="project-title">대표 프로젝트</h2>
            <div className={styles.projects}>{projects.map((project) => <ProjectEntry key={project.slug} project={project} />)}</div>
          </div>
        </section>
        <section id="background" className={styles.background} aria-labelledby="background-title">
          <h2 id="background-title">학력·자격·특허</h2>
          <dl className={styles.records}>
            <div>
              <dt><Icon name="school" />학력</dt>
              {profile.education.map((entry) => <dd key={entry.school}><strong>{entry.school}</strong><span>{entry.major}</span><small>{entry.period}</small></dd>)}
            </div>
            <div>
              <dt><Icon name="certificate" />자격</dt>
              {profile.certifications.map((entry) => <dd key={entry.name}><strong>{entry.name}</strong><small>{entry.acquiredAt} 취득</small></dd>)}
            </div>
            <div>
              <dt><Icon name="patent" />특허</dt>
              {profile.patents.map((entry) => <dd key={entry.number}><strong>{entry.title}</strong><small>{entry.status} · {entry.number}</small>
                {entry.project && <a href={`#${entry.project}`}>{projects.find((project) => project.slug === entry.project)?.title}</a>}
              </dd>)}
            </div>
          </dl>
        </section>
      </main>
      <footer id="contact" className={styles.footer}>
        <div className={styles.footerInner}>
          <div><h2>연락</h2><a className={styles.email} href={email}>{profile.email}<Icon name="external" /></a></div>
          <a href="#top" className={styles.toTop}>맨 위로<Icon name="down" /></a>
        </div>
      </footer>
    </div>
  );
}
