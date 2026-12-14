import type { NextConfig } from "next";

// 정적 포트폴리오라 cacheComponents를 쓰지 않는다.
// 켜 두면 없는 상세 주소도 스트리밍이 먼저 시작돼 404 대신 200으로 응답한다.
const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/portfolio.pdf",
        headers: [{ key: "Content-Disposition", value: 'inline; filename="portfolio.pdf"' }],
      },
    ];
  },
  // 화면 캡처는 글자가 많아 기본 품질(75)에서 뭉개진다. 캡처 이미지에만 90을 쓴다.
  images: {
    qualities: [75, 90],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
