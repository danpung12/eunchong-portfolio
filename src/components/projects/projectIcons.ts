import type { ProjectSlug } from "@/data/types";

/**
 * 카드 제목 옆에 붙이는 프로젝트 아이콘
 *
 * PickOn은 서비스 헤더의 로고, WithArt는 배경이 투명한 로고 마크, LeeSNS는 저장소의 로고 이미지다.
 * bare가 true면 흰 타일 없이 마크만 둔다(배경이 투명한 가로형 마크용).
 * 제목 바로 옆에서 장식으로만 쓰므로 alt는 비운다.
 */
export const projectIcons: Record<ProjectSlug, { src: string; width: number; height: number; bare: boolean }> = {
  pickon: { src: "/images/projects/pickon/icon.svg", width: 40, height: 40, bare: false },
  withart: { src: "/images/projects/withart/logo-mark.png", width: 656, height: 379, bare: true },
  leesns: { src: "/images/projects/leesns/icon.png", width: 500, height: 500, bare: false },
};
