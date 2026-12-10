import type { NextConfig } from "next";

// 정적 포트폴리오라 cacheComponents를 쓰지 않는다.
// 켜 두면 없는 상세 주소도 스트리밍이 먼저 시작돼 404 대신 200으로 응답한다.
const nextConfig: NextConfig = {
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
