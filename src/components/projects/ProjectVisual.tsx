import Image from "next/image";
import type { Project } from "@/data/types";
import { projectTints } from "./projectTints";

interface ProjectVisualProps {
  project: Project;
  /** next/image `sizes`. 카드 폭에 맞춰 넘긴다 */
  sizes: string;
  /** 패널 높이·비율을 정하는 클래스. 브라우저 틀이 absolute라 높이를 반드시 정해야 한다 */
  className?: string;
  /** 대표 가로 카드(lg 이상)에서는 틀이 패널 안에 떠 있으므로 아래 모서리도 둥글린다 */
  floatingOnDesktop?: boolean;
}

// 프로젝트 색 패널(점 무늬) 위에 브라우저 창 틀로 감싼 서비스 캡처. 틀 아래쪽은 패널 밖으로 잘린다
export function ProjectVisual({ project, sizes, className = "", floatingOnDesktop = false }: ProjectVisualProps) {
  const tint = projectTints[project.slug];

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ backgroundImage: `linear-gradient(135deg, ${tint.from} 0%, ${tint.to} 100%)` }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-50 [background-image:radial-gradient(#ffffff_1px,transparent_1px)] [background-size:18px_18px]"
      />
      <div aria-hidden="true" className="absolute -top-1/3 -right-1/4 size-[70%] rounded-full bg-white/25 blur-3xl" />

      <div
        className={`absolute inset-x-[7%] top-[11%] overflow-hidden rounded-t-[12px] bg-white ${floatingOnDesktop ? "lg:top-[12%] lg:rounded-b-[12px]" : ""} shadow-[0_30px_60px_-24px_rgba(59,43,38,0.5)] ring-1 ring-black/10 motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:-translate-y-2 motion-safe:group-has-[:focus-visible]:-translate-y-2`}
      >
        <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-black/5 bg-[#FAF8F5] px-3 py-2">
          <span className="size-2 rounded-full bg-[#FF5F57]" />
          <span className="size-2 rounded-full bg-[#FEBC2E]" />
          <span className="size-2 rounded-full bg-[#28C840]" />
        </div>
        {project.cover ? (
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            width={project.cover.width}
            height={project.cover.height}
            sizes={sizes}
            quality={90}
            className="block aspect-[16/10] h-auto w-full object-cover object-top"
          />
        ) : (
          <div className="flex aspect-[16/10] w-full items-center justify-center bg-[#F4EFE8] text-2xl font-bold text-[#1F2024]">
            {project.title}
          </div>
        )}
      </div>
    </div>
  );
}
