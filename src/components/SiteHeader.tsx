import Link from "next/link";
import type { SiteProfile } from "@/data/types";
import { MapleMark } from "./MapleMark";

interface SiteHeaderProps {
  profile: SiteProfile;
}

const NAV_ITEMS = [
  { href: "/#projects", label: "프로젝트" },
  { href: "/#about", label: "소개" },
  { href: "/#contact", label: "연락" },
] as const;

export function SiteHeader({ profile }: SiteHeaderProps) {
  const githubLink = profile.links.find((link) => link.type === "github");

  return (
    <header className="border-b border-line bg-bg">
      <div className="mx-auto flex h-14 w-full max-w-[1120px] items-center justify-between gap-3 px-5 lg:h-16 lg:px-6">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 text-[1rem] font-bold tracking-[-0.02em] text-text transition-colors duration-150 hover:text-accent-strong"
        >
          <MapleMark size={22} />
          <span>{profile.name}</span>
        </Link>

        <nav aria-label="주요 메뉴" className="flex items-center gap-0.5 sm:gap-2">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg px-2 text-[0.9375rem] font-medium text-text transition-colors duration-150 hover:text-accent hover:underline hover:underline-offset-4 sm:px-3"
            >
              {item.label}
            </Link>
          ))}

          {githubLink ? (
            <>
              <span
                aria-hidden="true"
                className="mx-1 hidden h-4 w-px bg-line sm:inline-block"
              />
              <a
                href={githubLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden min-h-[44px] items-center gap-1 rounded-lg px-3 text-[0.9375rem] font-semibold text-accent transition-colors duration-150 hover:text-accent-strong hover:underline hover:underline-offset-4 sm:inline-flex"
              >
                <span>{githubLink.label}</span>
                <span aria-hidden="true">↗</span>
                <span className="sr-only"> (새 탭)</span>
              </a>
            </>
          ) : null}
        </nav>
      </div>
    </header>
  );
}
