import type { Metadata } from "next";
// Pretendard Variable 자체 호스팅. 유니코드 범위별로 나뉜 가변 서브셋이라 화면에 쓰인 글자 묶음만 내려받는다
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "이은총 포트폴리오",
  description: "실시간 투표부터 예약·결제까지, 서비스를 만들고 출시한 풀스택 개발자 이은총의 포트폴리오",
};

// 모든 페이지 공통 틀: 본문 건너뛰기 링크 → header → main → footer(연락)
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-button focus:bg-text focus:px-4 focus:font-semibold focus:text-bg"
        >
          본문으로 건너뛰기
        </a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
