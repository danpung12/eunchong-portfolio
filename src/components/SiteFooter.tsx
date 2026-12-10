import type { SiteProfile } from "@/data/types";
import { CopyEmailButton } from "./CopyEmailButton";

interface SiteFooterProps {
  profile: SiteProfile;
}

export function SiteFooter({ profile }: SiteFooterProps) {
  return (
    <footer
      id="contact"
      className="scroll-mt-6 border-t border-line bg-bg pt-16 pb-12 lg:pt-24 lg:pb-16"
    >
      <div className="mx-auto w-full max-w-[1120px] px-5 lg:px-6">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-4">
            <h2 className="text-[1.75rem] leading-[1.3] font-bold tracking-[-0.02em] text-text lg:text-[2.125rem]">
              연락
            </h2>
            <p className="max-w-[36rem] text-[1rem] leading-[1.7] text-muted md:text-[1.0625rem]">
              프로젝트나 채용 관련 이야기는 이메일로 편하게 연락해 주세요.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-[44px] items-center text-[1.0625rem] font-semibold text-accent transition-colors duration-150 hover:text-accent-strong hover:underline hover:underline-offset-4 md:text-[1.125rem]"
              >
                {profile.email}
              </a>
              <CopyEmailButton email={profile.email} />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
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

            {profile.resumePdf ? (
              <a
                href={profile.resumePdf.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-button border border-line-strong bg-surface px-4 text-[0.9375rem] font-semibold text-text transition-colors duration-150 hover:border-text hover:bg-surface-muted"
              >
                <span>포트폴리오 PDF (새 탭)</span>
                <span aria-hidden="true">↗</span>
              </a>
            ) : null}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-[0.8125rem] text-muted sm:flex-row sm:items-center sm:justify-between md:text-[0.875rem]">
          <p className="tabular-nums">© 2026 {profile.name}</p>
          <p>{profile.role} · {profile.roleDetail}</p>
        </div>
      </div>
    </footer>
  );
}
