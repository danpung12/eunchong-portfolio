import type { Metadata } from "next";
// Wanted Sans 가변 글꼴의 유니코드 범위 분할본(92개). 화면에 나온 글자가 든 조각만 내려받는다
import "wanted-sans/fonts/webfonts/variable/split/WantedSansVariable.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "이은총 포트폴리오",
  description: "실시간 투표부터 예약·결제까지, 서비스를 만들고 출시한 풀스택 개발자 이은총의 포트폴리오",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
