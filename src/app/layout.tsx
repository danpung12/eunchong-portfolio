import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// 태성·도희 레퍼런스가 공통으로 쓰는 Pretendard Variable을 로컬 자체 번들링한다
const pretendard = localFont({
  src: "../../node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2",
  weight: "45 920",
  display: "swap",
  variable: "--font-pretendard",
});

export const metadata: Metadata = {
  title: "이은총 | 백엔드 중심 풀스택 개발자 포트폴리오",
  description: "실시간 투표부터 예약·결제까지, 서비스를 만들고 출시한 풀스택 개발자 이은총의 포트폴리오",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${pretendard.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-[#FCFAF7] text-[#1F2024] font-sans">{children}</body>
    </html>
  );
}
