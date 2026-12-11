import type { SiteProfile } from "./types";

// 홈 히어로·소개·기술·연락 구역에 쓰는 프로필
export const profile: SiteProfile = {
  name: "이은총",
  role: "백엔드 중심 풀스택 개발자",
  roleDetail: "Next.js · NestJS",
  // h1·리드는 은총님 확정 문구(2026-12-11): 기획~출시 전 과정 경험과 프론트 포함 풀스택을 앞세운다
  headline: ["기획부터 개발·배포·출시까지,", "화면과 서버를 함께 만듭니다."],
  lead: [
    "Next.js 프론트엔드부터 NestJS 실시간·예약·결제 백엔드까지 풀스택으로 구현합니다.",
    "프로젝트 3개의 기획·개발·배포 전 과정을 수행해 웹과 Google Play에 출시했고, 성능 개선은 측정 범위와 함께 기록합니다.",
  ],
  leadIsDraft: false,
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
    // 상태 관리 도구는 프론트엔드 묶음에 합쳐 풀스택의 프론트 쪽을 한눈에 보이게 한다(PickOn README 기술 표 기준)
    { group: "프론트엔드", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "TanStack Query", "Zustand", "Recharts"] },
    { group: "백엔드", items: ["NestJS", "Prisma", "NestJS Schedule", "Toss Payments"] },
    { group: "데이터", items: ["PostgreSQL", "Redis", "Cloudflare R2"] },
    {
      group: "인증",
      items: ["Passport (Local · Kakao · Google · JWT)", "Kakao OAuth 2.0", "Google OAuth 2.0", "HttpOnly 쿠키"],
    },
    { group: "실시간·관측", items: ["Socket.IO", "OpenTelemetry", "Grafana Cloud (Tempo)", "Pino"] },
    { group: "배포", items: ["Vercel", "Oracle Cloud", "Render", "Google Play"] },
  ],
  email: "aass687521@gmail.com",
  links: [
    { type: "github", label: "GitHub", url: "https://github.com/danpung12" },
    { type: "blog", label: "Tistory", url: "https://eunchong-ing.tistory.com/" },
  ],
  // 사이트에 걸 PDF 파일은 은총님 확인 전이라 비워 둔다
  resumePdf: undefined,
};
