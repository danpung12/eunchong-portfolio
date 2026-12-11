import Link from "next/link";
import { HeaderBrandMark } from "@/components/MascotIllustrations";
import { SiteHeader } from "@/components/SiteHeader";
import { profile } from "@/data/profile";

// 없는 주소 안내. 홈과 같은 종이 배경·마스코트·버튼 문법을 쓴다
export default function NotFound() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-[#FCFAF7] text-[#1F2024]">
      <SiteHeader name={profile.name} />
      <main id="main-content" className="flex flex-1 items-center px-5 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto flex w-full max-w-[560px] flex-col items-center text-center">
          <div className="relative">
            <HeaderBrandMark className="h-20 w-20 -rotate-6 sm:h-24 sm:w-24" />
            <span className="absolute -top-2 -right-9 rotate-6 rounded-lg bg-white px-2 py-0.5 text-[13px] font-bold text-[#2458D3] shadow-[0_0_0_1px_#E4DCD1]">
              404
            </span>
          </div>
          <h1 className="mt-8 text-[28px] leading-[1.3] font-bold tracking-[-0.025em] sm:text-[34px]">
            찾으시는 페이지가 없습니다
          </h1>
          <p className="mt-3 break-keep text-[16px] leading-[1.7] text-[#5A5753]">
            주소가 바뀌었거나 아직 없는 페이지입니다.
            <br className="hidden sm:block" /> 홈이나 대표 프로젝트에서 다시 찾아 주세요.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            <Link
              href="/"
              className="rounded-xl bg-[#1F2024] px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#33353B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2458D3]"
            >
              홈으로
            </Link>
            <Link
              href="/#projects"
              className="rounded-xl border border-[#E4DCD1] bg-white px-5 py-3 text-[15px] font-semibold text-[#1F2024] transition-colors hover:bg-[#F4EFE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2458D3]"
            >
              대표 프로젝트 보기
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
