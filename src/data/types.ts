// 포트폴리오 콘텐츠 타입. 두 디자인 시안이 같은 데이터를 쓰도록 공통 기반에서만 수정한다.
// 문구와 수치의 기준은 `이은총_풀스택_포트폴리오_가독성개선본`(2026-12-10)과 PROGRESS.md 4절이다.

/** 상세 주소(`/projects/[slug]`)와 프로젝트 색 면을 함께 정하는 식별자 */
export type ProjectSlug = "pickon" | "withart" | "leesns";

/**
 * 외부 링크
 *
 * - type: 버튼 아이콘·순서를 정할 때 쓰는 링크 종류
 * - label: 화면에 보이는 링크 이름
 * - url: 이동할 주소
 * - note: 링크 옆에 붙일 보조 설명(예: 첫 응답 지연 안내)
 */
export interface ExternalLink {
  type: "service" | "app" | "github" | "pr" | "code" | "blog" | "api-docs" | "email" | "pdf";
  label: string;
  url: string;
  note?: string;
}

/**
 * 형광펜을 쓰는 대표 근거 문장
 *
 * - lead: 형광펜 앞 문장
 * - highlight: 형광펜(`<strong>`)으로 감쌀 수치·결과 문구. 화면마다 한 곳만 쓴다
 * - tail: 형광펜 뒤 문장
 * - caveat: 측정 범위나 근거 캡션. 형광펜 옆에 반드시 함께 보여 준다
 */
export interface Evidence {
  lead: string;
  highlight: string;
  tail?: string;
  caveat: string;
}

/**
 * 서비스 캡처 이미지
 *
 * - src: `public` 기준 경로
 * - alt: 화면이 무엇을 보여 주는지 설명하는 대체 텍스트
 * - width, height: 원본 픽셀 크기(레이아웃 밀림 방지용)
 * - viewport: 캡처한 화면 폭 기준
 * - caption: 이미지 아래 캡션
 * - isDemoData: 시연용 예시 데이터가 들어간 화면이면 true
 */
export interface ScreenImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  viewport: "desktop" | "mobile";
  caption?: string;
  isDemoData?: boolean;
}

/** 라벨과 값 한 쌍(기간·직접 담당·스택 등) */
export interface LabeledValue {
  label: string;
  value: string;
}

/** 처리 단계나 기능 한 개. 원본에 설명이 없으면 body를 비워 둔다 */
export interface Step {
  title: string;
  body?: string;
}

/**
 * 상세 페이지의 구조 블록. 표 또는 단순한 흐름 하나로 표현한다
 *
 * - kind: "table"이면 columns·rows, "flow"면 steps를 쓴다
 * - title: 블록 제목
 * - summary: 블록 위에 붙는 한 줄 설명
 * - note: 블록 아래 보조 설명(보관 기준, 예시 조건 등)
 */
export type ArchitectureBlock =
  | {
      kind: "table";
      title: string;
      summary?: string;
      columns: string[];
      rows: string[][];
      note?: string;
    }
  | {
      kind: "flow";
      title: string;
      summary?: string;
      steps: Step[];
      /** 마지막 단계 다음에 둘 중 하나만 일어나는 갈림길(예: 운영자 수락 또는 거절) */
      branches?: { label: string; options: Step[] };
      note?: string;
    };

/**
 * 비교 지표(변경 전·후)
 *
 * - label: 지표 이름
 * - before, after: 화면에 그대로 쓸 값(단위 포함)
 * - note: 지표의 측정 범위·계산 방식
 */
export interface Metric {
  label: string;
  before: string;
  after: string;
  note?: string;
}

/**
 * 문제 해결·구현 사례
 *
 * - title: 사례 제목
 * - problem, cause, action, result: 문제 → 원인 → 조치 → 확인 결과. 원본에 없는 항목은 비워 둔다
 * - steps: 조치를 실제 순서대로 나눌 수 있을 때의 단계
 * - metrics: 확인 결과를 수치로 비교할 때의 지표
 * - scopeNote: 측정 범위나 한계
 * - evidenceLinks: 코드·PR·Tistory 등 근거 링크
 */
export interface ProjectCase {
  title: string;
  problem?: string;
  cause?: string;
  action?: string;
  result?: string;
  resultLabel?: "검증" | "결과";
  steps?: Step[];
  metrics?: Metric[];
  scopeNote?: string;
  evidenceLinks: ExternalLink[];
}

/**
 * 프로젝트 한 개의 전체 콘텐츠(홈 카드와 상세 페이지 공용)
 *
 * - slug: 상세 주소와 색 면 식별자
 * - title: 프로젝트 이름
 * - oneLiner: 무엇을 하는 서비스인지 한 줄로. 상세 상단의 큰 제목이자 홈 카드·다음 프로젝트 안내의 설명
 * - intro: 상세 상단 큰 제목 아래 작은 설명. 어떻게 쓰는지와 주요 기능을 1~2문장으로
 * - category: 분류 라벨(예: "개인 프로젝트"). 확정되지 않았으면 비워 둔다
 * - period: 기간 라벨
 * - directScope: 직접 담당한 범위
 * - stack: 대표 기술(카드·상세 메타 정보)
 * - cardEvidence: 홈 카드의 대표 근거
 * - keyPointLabel: 상세 상단 명세에서 cardEvidence를 보여 줄 줄의 이름(예: "핵심 성과")
 * - features: 핵심 기능
 * - links: 상단 링크 버튼(없는 링크는 넣지 않는다)
 * - cover: 홈 카드 캡처. 없으면 색 면 위에 프로젝트 이름만 보여 준다
 * - screens: 상세 시연 화면 캡처
 * - architecture: 구조 블록
 * - cases: 문제 해결·구현 사례
 * - statusNotes: 출시 이력과 따로 보여 줄 구현·연동 현황
 * - aiUsage: 이 프로젝트에서 AI를 활용한 범위
 * - verification: 측정 범위·남은 과제·출처
 */
export interface Project {
  slug: ProjectSlug;
  title: string;
  oneLiner: string;
  intro: string;
  category?: string;
  period: string;
  directScope: string;
  stack: string[];
  cardEvidence: Evidence & { label: string; cardLead?: string };
  secondaryCardEvidence?: Evidence & { label: string };
  keyPointLabel: string;
  features: Step[];
  links: ExternalLink[];
  cover?: ScreenImage;
  screens: ScreenImage[];
  architecture: ArchitectureBlock[];
  cases: ProjectCase[];
  statusNotes?: LabeledValue[];
  aiUsage: string;
  verification: {
    scope: string[];
    remaining: string[];
    sources: ExternalLink[];
  };
}

/** 기술 묶음 한 개(숙련도 수치 없이 이름만 나열한다) */
export interface SkillGroup {
  group: string;
  items: string[];
}

/**
 * 학력
 *
 * - school: 학교 이름
 * - major: 전공
 * - period: 재학 기간 라벨(예: "2019.03 ~ 2026.02")
 * - status: 학적 상태(예: "졸업"). 있으면 기간 끝 날짜 옆에 붙인다
 */
export interface Education {
  school: string;
  major: string;
  period: string;
  status?: string;
}

/**
 * 자격증
 *
 * - name: 자격증 이름
 * - acquiredAt: 취득 연월 라벨(예: "2025.12")
 */
export interface Certification {
  name: string;
  acquiredAt: string;
}

/**
 * 특허
 *
 * - title: 발명의 명칭
 * - number: 출원번호
 * - status: 진행 상태(예: "출원")
 * - project: 관련 프로젝트
 */
export interface Patent {
  title: string;
  number: string;
  status: string;
  project?: ProjectSlug;
}

/**
 * 사이트 전체에 쓰는 프로필
 *
 * - name, role, roleDetail: 이름과 직무 라벨
 * - headline: 홈 h1. 배열 한 칸이 데스크톱 기준 한 줄이다
 * - lead: 홈 리드 문장. 문장 안의 줄바꿈 문자(\n)에서 줄을 바꾼다
 * - leadIsDraft: 리드 문장이 아직 확정되지 않았으면 true
 * - education, certifications: 학력과 자격증
 * - patents: 특허(학력·자격 구역에 함께 보여 준다)
 * - aiUsage: 사이트 전체에서 같은 문구로 쓰는 AI 활용 범위
 * - skills: 분야별 기술 묶음
 * - email: 공개 이메일
 * - links: GitHub·블로그 등 공통 링크
 * - portfolioPdf: 사이트에 걸 포트폴리오 PDF 경로(`public` 기준)
 */
export interface SiteProfile {
  name: string;
  role: string;
  roleDetail: string;
  headline: string[];
  lead: string[];
  leadIsDraft: boolean;
  education: Education[];
  certifications: Certification[];
  patents: Patent[];
  aiUsage: string;
  skills: SkillGroup[];
  email: string;
  links: ExternalLink[];
  portfolioPdf?: string;
}
