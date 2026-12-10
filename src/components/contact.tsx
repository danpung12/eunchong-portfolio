import { profile } from "@/data/profile";
import { CopyEmailButton } from "./copy-email-button";
import { SectionHeading } from "./section-heading";

// 마지막 연락 띠(재성식 먹색 띠): 이메일 주소를 크게 보여 주고 바로 보내거나 복사하게 한다
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="on-dark bg-ink text-paper">
      <div className="page-wrap py-20 sm:py-28">
        <SectionHeading
          id="contact-heading"
          title="연락."
          tone="dark"
          description="채용이나 협업 제안은 이메일로 보내 주세요. 확인하는 대로 답장드리겠습니다."
        />
        <a
          href={`mailto:${profile.email}`}
          className="mt-10 inline-block text-[clamp(1.625rem,0.9rem+3.2vw,3.5rem)] leading-[1.15] font-extrabold tracking-[-0.03em] [overflow-wrap:anywhere] decoration-marker decoration-[3px] underline-offset-[0.18em] hover:underline"
        >
          {profile.email}
        </a>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="btn btn-paper">
            이메일 보내기
          </a>
          <CopyEmailButton email={profile.email} className="btn btn-line-light" />
          {profile.links.map((link) => (
            <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="btn btn-line-light">
              {link.label}
              <span className="sr-only"> (새 창)</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
