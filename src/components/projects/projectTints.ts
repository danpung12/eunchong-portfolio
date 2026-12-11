import type { ProjectSlug } from "@/data/types";

/**
 * 프로젝트 캡처 패널 색(135도 그라데이션 시작·끝)
 *
 * 종이(#FCFAF7)·리넨(#F4EFE8) 바탕 위에서 서로 구분되는 따뜻한 톤 세 가지.
 * 형광펜(#FCE2AE)은 글 쪽에만 쓰므로 패널 색과 겹쳐 보이지 않는다.
 */
export const projectTints: Record<ProjectSlug, { from: string; to: string }> = {
  pickon: { from: "#E6957A", to: "#F4C8B1" }, // 살구
  withart: { from: "#DCA955", to: "#F3D89C" }, // 꿀
  leesns: { from: "#94A57E", to: "#CBD5B6" }, // 세이지
};
