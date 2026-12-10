import Link from "next/link";
import { profile } from "@/data/profile";
import { ExternalLink } from "./external-link";
import { MapleMark } from "./maple-mark";

// 연락 구역은 모든 페이지 하단(SiteFooter)에 있어 같은 페이지 안에서 이동한다
const navItems = [
  { href: "/#projects", label: "프로젝트" },
  { href: "/#about", label: "소개" },
  { href: "#contact", label: "연락" },
];

const navLinkClass =
  "inline-flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-button px-2 text-[0.9375rem] font-medium text-muted underline-offset-4 hover:text-text hover:underline";

// 사이트 공통 헤더: 단풍 마크 + 이름(홈 링크), 구역 링크 3개, GitHub. 모바일도 햄버거 메뉴 없이 링크를 그대로 둔다
export function SiteHeader() {
  const github = profile.links.find((link) => link.type === "github");

  return (
    <header className="border-b border-line">
      <div className="site-container flex h-14 items-center justify-between gap-3 lg:h-16">
        <Link
          href="/"
          className="-ml-1.5 inline-flex min-h-11 shrink-0 items-center gap-2 rounded-button px-1.5 text-[1.0625rem] font-bold tracking-[-0.01em]"
        >
          <MapleMark className="shrink-0 text-maple" />
          {profile.name}
        </Link>
        <nav aria-label="주요 메뉴">
          <ul className="-mr-2 flex items-center sm:gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                {item.href.startsWith("#") ? (
                  <a href={item.href} className={navLinkClass}>
                    {item.label}
                  </a>
                ) : (
                  <Link href={item.href} className={navLinkClass}>
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
            {github && (
              <li className="hidden sm:ml-2 sm:flex sm:items-center sm:border-l sm:border-line sm:pl-3">
                <ExternalLink href={github.url} className={navLinkClass}>
                  {github.label}
                </ExternalLink>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}
