import Image from "next/image";
import { projectIcons } from "@/components/projects/projectIcons";
import type { ProjectSlug } from "@/data/types";

interface DetailProjectIconProps {
  slug: ProjectSlug;
  /** hero: 상세 상단 프로젝트 이름 옆, inline: 다른 프로젝트 링크의 제목 옆 */
  size: "hero" | "inline";
}

// 홈 카드 제목 옆과 같은 프로젝트 아이콘. 제목 글자와 나란히 쓰는 장식이라 alt를 비운다
export function DetailProjectIcon({ slug, size }: DetailProjectIconProps) {
  const icon = projectIcons[slug];
  const isHero = size === "hero";

  if (icon.bare) {
    // 배경이 투명한 가로형 마크는 흰 타일 없이 제목 높이에 맞춘다
    return (
      <Image
        src={icon.src}
        alt=""
        width={icon.width}
        height={icon.height}
        loading={isHero ? "eager" : "lazy"}
        className={`w-auto shrink-0 ${isHero ? "h-7 sm:h-8" : "h-6"}`}
      />
    );
  }

  return (
    <Image
      src={icon.src}
      alt=""
      width={icon.width}
      height={icon.height}
      loading={isHero ? "eager" : "lazy"}
      className={`shrink-0 bg-white object-contain ring-1 ring-black/5 ${
        isHero ? "size-9 rounded-[11px] sm:size-10 sm:rounded-xl" : "size-7 rounded-lg"
      }`}
    />
  );
}
