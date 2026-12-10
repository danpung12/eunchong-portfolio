import type { Metadata } from "next";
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
