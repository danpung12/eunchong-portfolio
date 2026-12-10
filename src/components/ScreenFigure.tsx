import Image from "next/image";
import type { ProjectSlug, ScreenImage } from "@/data/types";
import { PROJECT_TINT_BG } from "./tint";

interface ScreenFigureProps {
  screen: ScreenImage;
  slug: ProjectSlug;
  preloadImage?: boolean;
}

/**
 * 상세 시연 화면 캡처 한 장.
 * desktop(1440×900, 16:10)과 mobile(780×1688)의 비율 차이를 유지해 잘림 없이 보여 준다.
 */
export function ScreenFigure({
  screen,
  slug,
  preloadImage = false,
}: ScreenFigureProps) {
  const tintBg = PROJECT_TINT_BG[slug];
  const isMobile = screen.viewport === "mobile";

  return (
    <figure className="space-y-3">
      <div
        className={`flex items-center justify-center rounded-panel p-4 lg:p-5 ${tintBg}`}
      >
        {isMobile ? (
          <div className="capture-shadow relative w-full max-w-[208px] overflow-hidden rounded-[16px] border border-text/10 bg-surface lg:max-w-[216px]">
            <Image
              src={screen.src}
              alt={screen.alt}
              width={screen.width}
              height={screen.height}
              sizes="216px"
              preload={preloadImage}
              loading={preloadImage ? undefined : "eager"}
              className="h-auto w-full object-contain"
            />
          </div>
        ) : (
          <div className="capture-shadow relative aspect-[16/10] w-full overflow-hidden rounded-[8px] border border-text/10 bg-surface">
            <Image
              src={screen.src}
              alt={screen.alt}
              width={screen.width}
              height={screen.height}
              sizes="(max-width: 1023px) calc(100vw - 72px), 740px"
              preload={preloadImage}
              loading={preloadImage ? undefined : "eager"}
              className="h-full w-full object-cover object-top"
            />
          </div>
        )}
      </div>

      {screen.caption || screen.isDemoData ? (
        <figcaption className="flex flex-wrap items-center gap-2 text-[0.8125rem] leading-[1.6] text-muted md:text-[0.875rem]">
          {screen.isDemoData ? (
            <span className="inline-flex items-center rounded-full border border-line-strong bg-surface-muted px-2.5 py-0.5 text-[0.75rem] font-semibold text-text">
              시연 화면 · 예시 수치
            </span>
          ) : null}
          {screen.caption ? <span>{screen.caption}</span> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
