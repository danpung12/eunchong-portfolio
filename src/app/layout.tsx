import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { profile } from "@/data/profile";
import "./globals.css";

const pretendard = localFont({
  src: "./fonts/PretendardVariable.woff2",
  weight: "45 920",
  display: "swap",
  variable: "--font-pretendard",
});

export const metadata: Metadata = {
  title: "이은총 포트폴리오",
  description:
    "실시간 투표부터 예약·결제까지, 서비스를 만들고 출시한 풀스택 개발자 이은총의 포트폴리오",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${pretendard.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-bg font-sans text-text">
        <a href="#main-content" className="skip-link">
          본문으로 건너뛰기
        </a>
        <SiteHeader profile={profile} />
        <div id="main-content" className="flex flex-1 flex-col">
          {children}
        </div>
        <SiteFooter profile={profile} />
      </body>
    </html>
  );
}
