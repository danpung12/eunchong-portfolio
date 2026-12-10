import Image from "next/image";
import type { ProjectSlug, ScreenImage } from "@/data/types";
import { tintBg } from "./styles";
import { keepTogether } from "./keep-together";

// 시연 화면 캡처 한 장. 원본 크기를 넘겨 비율대로 자리를 잡고(레이아웃 밀림 방지), 로딩 중에는 프로젝트 색 면이 자리를 채운다
export function ScreenFigure({ screen, slug }: { screen: ScreenImage; slug: ProjectSlug }) {
  const isMobile = screen.viewport === "mobile";
  const hasCaption = Boolean(screen.caption) || screen.isDemoData;

  return (
    // 데스크톱 캡처(1440×900)는 남는 폭을 모두 쓰고, 세로로 긴 모바일 캡처(780×1688)는 폭을 묶어
    // sm 이상에서 두 캡처를 나란히 놓았을 때 높이가 비슷해지게 한다(sm 10rem, lg 15rem)
    <figure className={isMobile ? "w-full max-w-60 sm:w-40 sm:shrink-0 lg:w-60" : "min-w-0 sm:flex-1"}>
      <div className={`overflow-hidden rounded-panel border border-line shadow-capture ${tintBg[slug]}`}>
        <Image
          src={screen.src}
          alt={screen.alt}
          width={screen.width}
          height={screen.height}
          sizes={isMobile ? "(min-width: 1024px) 15rem, (min-width: 640px) 10rem, 15rem" : "(min-width: 1024px) 52rem, (min-width: 640px) 34rem, calc(100vw - 2.5rem)"}
          loading="eager"
          className="h-auto w-full"
        />
      </div>
      {hasCaption && (
        <figcaption className="mt-3 text-caption text-muted">
          {/* 예시 데이터가 들어간 화면은 캡션 앞에 표시를 붙인다(DESIGN.md 6.2절) */}
          {screen.isDemoData && <span className="font-semibold text-text">시연 화면 · 예시 수치</span>}
          {screen.isDemoData && screen.caption && " · "}
          {screen.caption && keepTogether(screen.caption)}
        </figcaption>
      )}
    </figure>
  );
}
