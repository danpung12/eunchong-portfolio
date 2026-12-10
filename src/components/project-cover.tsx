import Image from "next/image";
import type { ProjectSlug, ScreenImage } from "@/data/types";
import { tintBg } from "./styles";

type ProjectCoverProps = {
  slug: ProjectSlug;
  title: string;
  cover?: ScreenImage;
  sizes: string;
  className?: string;
};

// 홈 카드의 캡처 영역: 프로젝트 색 면 위에 16:10 캡처. 캡처가 없으면 색 면 위에 프로젝트 이름만 보여 준다(DESIGN.md 8절)
export function ProjectCover({ slug, title, cover, sizes, className = "" }: ProjectCoverProps) {
  return (
    <div className={`rounded-panel p-4 sm:p-6 ${tintBg[slug]} ${className}`}>
      {cover ? (
        // 카드는 3장뿐이라 바로 불러온다. 지연 로딩이면 빠르게 스크롤할 때 빈 색 면이 보인다.
        // sm~lg 사이(한 열 카드)는 캡처가 화면을 다 차지하지 않도록 32rem까지만 키운다
        <Image
          src={cover.src}
          alt={cover.alt}
          width={cover.width}
          height={cover.height}
          sizes={sizes}
          loading="eager"
          className="mx-auto h-auto w-full rounded-panel shadow-capture sm:max-w-lg lg:max-w-none"
        />
      ) : (
        // 제목(h3)이 이미 이름을 읽어 주므로 대체 이름은 장식으로 숨긴다
        <div aria-hidden="true" className="mx-auto flex aspect-[16/10] w-full items-center justify-center text-card text-muted sm:max-w-lg lg:max-w-none">
          {title}
        </div>
      )}
    </div>
  );
}
