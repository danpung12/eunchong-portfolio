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

const siteTitle = "이은총 | 백엔드 중심 풀스택 개발자 포트폴리오";
const siteDescription = "기획부터 개발·배포·출시까지, 화면과 서버를 함께 만드는 풀스택 개발자 이은총의 포트폴리오";

// 공유 미리보기 이미지는 같은 폴더의 opengraph-image.png·twitter-image.png 파일 규칙으로 붙는다
export const metadata: Metadata = {
  metadataBase: new URL("https://eunchong-portfolio.vercel.app"),
  title: siteTitle,
  description: siteDescription,
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "이은총 포트폴리오",
    url: "/",
    title: siteTitle,
    description: siteDescription,
  },
  twitter: { card: "summary_large_image", title: siteTitle, description: siteDescription },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" data-scroll-behavior="smooth" className={`${pretendard.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-[#FCFAF7] text-[#1F2024] font-sans">{children}</body>
    </html>
  );
}
