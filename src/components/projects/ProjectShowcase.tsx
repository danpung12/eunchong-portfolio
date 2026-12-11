import type { Project } from "@/data/types";
import { ProjectCardBody } from "./ProjectCardBody";
import { ProjectVisual } from "./ProjectVisual";

// 카드 공통 틀: 흰 바탕·따뜻한 테두리. 호버 시 테두리와 그림자만 바뀌고, 키보드 포커스는 카드 전체에 윤곽선을 그린다
const cardFrame =
  "group relative overflow-hidden rounded-[24px] border border-[#E4DCD1] bg-white transition-[border-color,box-shadow] duration-300 hover:border-[#D3C7B8] hover:shadow-[0_24px_50px_-28px_rgba(59,43,38,0.35)] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-[#2458D3]";

// 배열 첫 프로젝트는 대표 가로 카드, 나머지는 2열 카드로 보여 준다(데이터 배열 순서 = 홈 노출 순서)
export function ProjectShowcase({ projects }: { projects: Project[] }) {
  const [featured, ...rest] = projects;
  if (!featured) return null;

  return (
    <div className="mt-10 space-y-6">
      <article
        id={`project-${featured.slug}`}
        className={`${cardFrame} flex flex-col lg:grid lg:grid-cols-[1.2fr_1fr]`}
      >
        <ProjectVisual
          project={featured}
          sizes="(min-width: 1080px) 500px, (min-width: 1024px) 46vw, 88vw"
          className="aspect-[16/10] lg:aspect-auto lg:min-h-[400px]"
          floatingOnDesktop
        />
        <div className="flex flex-col p-6 sm:p-8 lg:p-9">
          <ProjectCardBody project={featured} size="featured" />
        </div>
      </article>

      {rest.length > 0 && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {rest.map((project) => (
            <article key={project.slug} id={`project-${project.slug}`} className={`${cardFrame} flex flex-col`}>
              <ProjectVisual
                project={project}
                sizes="(min-width: 1080px) 440px, (min-width: 768px) 42vw, 88vw"
                className="aspect-[16/10] shrink-0"
              />
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <ProjectCardBody project={project} size="grid" />
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
