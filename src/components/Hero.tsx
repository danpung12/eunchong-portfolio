import type { SiteProfile } from "@/data/types";

interface HeroProps {
  profile: SiteProfile;
}

export function Hero({ profile }: HeroProps) {
  return (
    <section className="bg-bg pt-12 pb-16 lg:pt-24 lg:pb-20">
      <div className="mx-auto w-full max-w-[1120px] px-5 lg:px-6">
        <p className="text-[0.875rem] leading-[1.4] font-semibold text-muted">
          {profile.name} · {profile.role} ({profile.roleDetail})
        </p>

        <h1 className="mt-5 text-[clamp(2.125rem,1.2rem+3.6vw,3.5rem)] leading-[1.2] font-extrabold tracking-[-0.03em] text-text">
          {profile.headline.map((line, index) => (
            <span key={line} className="sm:block">
              {index > 0 ? " " : null}
              {line.replace(/(\S)·(\S)/g, "$1\u2060·\u2060$2")}
            </span>
          ))}
        </h1>

        <div className="mt-6 max-w-[36rem] space-y-1 text-[1.0625rem] leading-[1.65] tracking-[-0.01em] text-muted md:text-[1.1875rem]">
          {profile.lead.map((sentence) => (
            <p key={sentence}>{sentence}</p>
          ))}
        </div>

        <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-3 lg:mt-10">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-[48px] items-center justify-center rounded-button bg-text px-5 text-[0.9375rem] font-semibold text-bg transition-opacity duration-150 hover:opacity-90"
            >
              대표 프로젝트 보기
            </a>

            {profile.resumePdf ? (
              <a
                href={profile.resumePdf.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-button border border-line-strong bg-surface px-5 text-[0.9375rem] font-semibold text-text transition-colors duration-150 hover:border-text hover:bg-surface-muted"
              >
                <span>{profile.resumePdf.label}</span>
                <span aria-hidden="true">↗</span>
                <span className="sr-only"> (새 탭)</span>
              </a>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            {profile.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 text-[0.9375rem] font-semibold text-accent transition-colors duration-150 hover:text-accent-strong hover:underline hover:underline-offset-4"
              >
                <span>{link.label}</span>
                <span aria-hidden="true">↗</span>
                <span className="sr-only"> (새 탭)</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
