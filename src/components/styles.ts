import type { ProjectSlug } from "@/data/types";

// 프로젝트별 파스텔 색 면. Tailwind가 클래스를 찾을 수 있도록 전체 이름을 그대로 적는다
export const tintBg: Record<ProjectSlug, string> = {
  pickon: "bg-tint-pickon",
  withart: "bg-tint-withart",
  leesns: "bg-tint-leesns",
};

const buttonBase =
  "inline-flex items-center justify-center gap-1 rounded-button px-5 text-center font-semibold transition-colors duration-150";

// 주요 행동 버튼(웜 차콜 바탕). 딥 틸은 링크 글자와 포커스에만 쓰므로 버튼 바탕에 쓰지 않는다
export const buttonPrimary = `${buttonBase} min-h-12 bg-text text-bg hover:bg-text/85`;

// 보조 버튼(테두리만)
export const buttonSecondary = `${buttonBase} min-h-12 border border-line-strong bg-surface text-text hover:border-muted`;

// 상세 상단 링크 버튼은 44px 높이로 조금 작게 쓴다
export const buttonPrimarySmall = `${buttonBase} min-h-11 bg-text text-bg hover:bg-text/85`;
export const buttonSecondarySmall = `${buttonBase} min-h-11 border border-line-strong bg-surface text-text hover:border-muted`;

// 글자 링크(딥 틸, hover 밑줄). 누르는 영역 44px을 확보한다
export const textLink =
  "inline-flex min-h-11 items-center gap-1 font-semibold text-accent underline-offset-4 hover:text-accent-strong hover:underline";

// 근거·출처 목록의 링크. 본문 글자와 색 대비만으로 구분되지 않도록 밑줄을 항상 둔다
export const sourceLink =
  "inline-flex min-h-11 items-center gap-1 font-medium text-accent underline decoration-1 underline-offset-4 hover:text-accent-strong hover:decoration-2";
