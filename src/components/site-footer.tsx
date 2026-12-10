import { profile } from "@/data/profile";
import { CopyEmailButton } from "./copy-email-button";
import { ExternalLink } from "./external-link";
import { buttonSecondarySmall } from "./styles";

// 모든 페이지 하단의 연락 구역: 이메일(mailto·복사), GitHub, Tistory, 포트폴리오 PDF(파일이 정해졌을 때만), 저작권
export function SiteFooter() {
  const { email, links, resumePdf, name } = profile;
  const year = new Date().getFullYear();

  return (
    <footer id="contact" aria-labelledby="contact-title" className="border-t border-line">
      <div className="site-container pt-16 pb-10 lg:pt-24 lg:pb-12">
        <h2 id="contact-title" className="text-section">
          연락
        </h2>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4">
          <a
            href={`mailto:${email}`}
            className="inline-flex min-h-11 items-center self-start text-card text-accent underline-offset-[6px] hover:text-accent-strong hover:underline sm:self-auto"
          >
            {email}
          </a>
          <CopyEmailButton email={email} />
        </div>

        <ul className="mt-6 flex flex-wrap gap-3">
          {links.map((link) => (
            <li key={link.url}>
              <ExternalLink href={link.url} className={buttonSecondarySmall}>
                {link.label}
              </ExternalLink>
            </li>
          ))}
          {/* PDF 파일이 정해지기 전에는 버튼을 숨긴다. 빈 링크나 비활성 버튼을 두지 않는다 */}
          {resumePdf && (
            <li>
              <ExternalLink href={resumePdf.url} className={buttonSecondarySmall}>
                포트폴리오 PDF
              </ExternalLink>
            </li>
          )}
        </ul>

        <p className="mt-16 text-caption text-muted lg:mt-20">
          © {year} {name}
        </p>
      </div>
    </footer>
  );
}
