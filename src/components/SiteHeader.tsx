import Link from "next/link";
import { HeaderBrandMark } from "./MascotIllustrations";

// 상세 페이지에서도 홈의 각 구역으로 이동할 수 있도록 경로를 포함한다
const navItems = [
  { href: "/#education", label: "학력·자격" },
  { href: "/#projects", label: "프로젝트" },
  { href: "/#skills", label: "기술" },
  { href: "/#contact", label: "연락" },
];

// 상단 고정 내비게이션: 한재성 사이트의 정돈된 단일 바와 김태성 사이트의 명료한 대비를 결합한다
export function SiteHeader({ name }: { name: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#EAE3D8] bg-[#FCFAF7]/92 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#1F2024] focus:px-3.5 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        본문 바로가기
      </a>
      <div className="mx-auto flex h-16 w-full max-w-[1080px] items-center justify-between gap-4 px-5 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-[16px] font-bold tracking-[-0.02em] text-[#1F2024]"
        >
          <HeaderBrandMark className="h-7 w-7 shrink-0" />
          <span>{name}</span>
        </Link>

        <nav aria-label="주요 섹션 이동" className="flex items-center gap-1 sm:gap-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-2.5 py-1.5 text-[14px] font-medium text-[#5A5753] transition-colors hover:bg-[#F4EFE8] hover:text-[#1F2024] sm:px-3"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
