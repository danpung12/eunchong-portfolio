import type { SiteProfile } from "./types";

// 홈 히어로·소개·기술·연락 구역에 쓰는 프로필
export const profile: SiteProfile = {
  name: "이은총",
  role: "백엔드 중심 풀스택 개발자",
  roleDetail: "Next.js · NestJS",
  // h1은 은총님 확정 문구(2026-12-11)
  headline: ["실시간 투표부터 예약·결제까지,", "서비스를 만들고 출시했습니다."],
  // 리드 문장은 DESIGN.md 5.2절 초안. 은총님 확인 전이다
  lead: [
    "NestJS로 실시간 처리와 예약·결제 백엔드를 만들고 배포했습니다.",
    "문제는 측정해서 원인을 좁히고, 결과는 측정 범위와 함께 남깁니다.",
  ],
  leadIsDraft: true,
  education: [{ school: "상명대학교", major: "컴퓨터과학과", period: "2019.03 ~ 2026.02" }],
  certifications: [{ name: "정보처리기사", acquiredAt: "2025.12" }],
  patents: [
    {
      title: "유휴 벽면 공간 전시 매칭 및 임대 중개 시스템 및 그 방법",
      number: "제10-2025-0146968호",
      status: "출원",
      project: "withart",
    },
  ],
  aiUsage: "PickOn과 기존 WithArt 화면 제작, LeeSNS의 후속 화면 개선에 AI를 활용했습니다.",
  skills: [
    { group: "프론트엔드", items: ["Next.js", "Recharts"] },
    { group: "상태 관리", items: ["TanStack Query", "Zustand"] },
    { group: "백엔드", items: ["NestJS", "Prisma", "NestJS Schedule", "Toss Payments"] },
    { group: "데이터", items: ["PostgreSQL", "Redis", "Cloudflare R2"] },
    {
      group: "인증",
      items: ["Passport (Local · Kakao · Google · JWT)", "Kakao OAuth 2.0", "Google OAuth 2.0", "HttpOnly 쿠키"],
    },
    { group: "실시간·관측", items: ["Socket.IO", "OpenTelemetry", "Grafana Cloud (Tempo)", "Pino"] },
    { group: "배포", items: ["Vercel", "Render", "Google Play"] },
  ],
  email: "aass687521@gmail.com",
  links: [
    { type: "github", label: "GitHub", url: "https://github.com/danpung12" },
    { type: "blog", label: "Tistory", url: "https://eunchong-ing.tistory.com/" },
  ],
  // 사이트에 걸 PDF 파일은 은총님 확인 전이라 비워 둔다
  resumePdf: undefined,
};
