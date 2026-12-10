import Link from "next/link";
import { profile } from "@/data/profile";

const NAV = [
  { href: "#projects", label: "프로젝트" },
  { href: "#credentials", label: "학력·자격" },
  { href: "#contact", label: "연락" },
];

// 홈 상단 고정 머리글: 이름과 세 구역 바로가기. 키보드 사용자를 위한 본문 바로가기를 맨 앞에 둔다
export function SiteHeader() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-lg bg-ink px-4 py-2 text-[15px] font-bold text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        본문 바로가기
      </a>
      <header className="sticky top-0 z-40 border-b border-rule bg-paper">
        <div className="page-wrap flex h-16 items-center justify-between gap-4">
          <Link href="/" className="text-[19px] font-extrabold tracking-[-0.02em]">
            {profile.name}
          </Link>
          <nav aria-label="홈 구역">
            <ul className="flex items-center gap-4 text-[15px] font-semibold text-graphite sm:gap-8">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="transition-[color] hover:text-ink">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}
