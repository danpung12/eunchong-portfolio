import Link from "next/link";
import { profile } from "@/data/profile";
import { CopyEmail } from "./copy-email";
import { OutLink } from "./portfolio-ui";

export function SiteHeader() {
  const github = profile.links.find((link) => link.type === "github");
  return (
    <header className="site-header">
      <div className="wrap masthead">
        <Link className="wordmark" href="/">
          <svg width="26" height="26" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
            <g transform="translate(16 17)">
              <path d="M0 0C5.2-4.9 4.2-10.5 0-14C-4.2-10.5-5.2-4.9 0 0Z" />
              {[62, -62].map((angle) => <path key={angle} transform={`rotate(${angle})`} d="M0 0C4.6-4 3.7-8.6 0-11.5C-3.7-8.6-4.6-4 0 0Z" />)}
              {[118, -118].map((angle) => <path key={angle} transform={`rotate(${angle})`} d="M0 0C3.6-2.8 2.9-6 0-8C-2.9-6-3.6-2.8 0 0Z" />)}
              <circle r="2.8" /><path d="M0 1.5C.4 5 1 8.5 1.8 11.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </g>
          </svg>
          {profile.name}
        </Link>
        <nav aria-label="주 메뉴">
          <Link href="/#projects">프로젝트</Link><Link href="/#about">소개</Link><a href="#contact">연락</a>
          {github && <OutLink link={github} className="nav-github" />}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer id="contact" className="site-footer">
      <div className="wrap">
        <h2>연락</h2>
        <div className="contact-line">
          <div>
            <a className="email" href={`mailto:${profile.email}`}>{profile.email}</a>
            <CopyEmail email={profile.email} />
          </div>
          <div className="footer-links">
            {profile.links.map((link) => <OutLink key={link.url} link={link} />)}
            {profile.resumePdf && <OutLink link={profile.resumePdf} />}
          </div>
        </div>
        <div className="signature">© {profile.name}</div>
      </div>
    </footer>
  );
}
