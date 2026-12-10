import Link from "next/link";
import type { Project } from "@/data/types";
import { Evidence } from "./evidence";
import { ProjectCover } from "./project-cover";
import { tintBg } from "./styles";
import { keepTogether } from "./keep-together";

// 홈 대표 프로젝트 카드. 모바일은 글 → 캡처 순서의 한 열, lg 이상은 왼쪽 색 면+캡처, 오른쪽 글의 가로 카드
export function ProjectCard({ project }: { project: Project }) {
  const label = [project.category, project.period].filter(Boolean).join(" · ");

  return (
    // DOM은 모바일 순서(글 → 캡처 → 하단)로 두고, lg 이상에서만 grid로 캡처를 왼쪽 열에 옮긴다.
    // 캡처는 포커스를 받지 않아 키보드 순서가 어긋나지 않는다
    <article className="project-card group relative overflow-hidden rounded-card border border-line bg-surface transition-colors duration-150 hover:border-line-strong has-[.project-card-link:focus-visible]:border-line-strong lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[1fr_auto] lg:gap-x-10 lg:p-8">
      {/* 모바일 카드 위쪽 6px 색 띠. lg 이상에서는 왼쪽 색 면이 같은 역할을 한다 */}
      <div aria-hidden="true" className={`h-1.5 lg:hidden ${tintBg[project.slug]}`} />

      <div className="px-5 pt-5 sm:px-8 sm:pt-7 lg:col-start-2 lg:row-start-1 lg:p-0">
        <p className="text-label text-muted">{label}</p>
        <h3 className="mt-2 text-card">
          {/* 카드 안의 링크는 이것 하나다. ::after가 카드 전체를 덮어 어디를 눌러도 상세로 간다 */}
          <Link href={`/projects/${project.slug}`} className="project-card-link">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2">{keepTogether(project.oneLiner)}</p>

        <dl className="mt-5 flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3">
          <dt className="shrink-0 text-label leading-[1.7] text-muted">직접 담당</dt>
          <dd>{keepTogether(project.directScope)}</dd>
        </dl>

        <Evidence evidence={project.cardEvidence} className="mt-5 border-t border-line pt-5" />
      </div>

      <ProjectCover
        slug={project.slug}
        title={project.title}
        cover={project.cover}
        sizes="(min-width: 1024px) 26rem, (min-width: 640px) 32rem, calc(100vw - 7rem)"
        className="mx-5 mt-6 sm:mx-8 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:m-0 lg:flex lg:items-center"
      />

      <div className="px-5 pt-3 pb-4 sm:px-8 sm:pb-5 lg:col-start-2 lg:row-start-2 lg:p-0 lg:pt-6">
        {/* 스택 칩은 모바일 카드에서 빼고 상세에서 보여 준다(DESIGN.md 5.3절) */}
        <ul aria-label="사용 기술" className="hidden flex-wrap gap-2 lg:flex">
          {project.stack.map((item) => (
            <li
              key={item}
              className="rounded-full border border-line-strong px-3 py-1 text-caption leading-[1.4] text-muted"
            >
              {item}
            </li>
          ))}
        </ul>
        {/* 제목 링크가 카드 전체를 덮으므로 이 문구는 눈으로 보는 안내만 맡는다.
            hover 때 화살표 이동이 링크 덮개 위로 올라와 클릭을 가로채지 않게 pointer-events를 끈다 */}
        <p
          aria-hidden="true"
          className="pointer-events-none inline-flex min-h-11 items-center gap-1.5 font-semibold text-accent lg:mt-4"
        >
          자세히 보기
          <span className="transition-transform duration-150 group-hover:translate-x-0.5 group-has-[.project-card-link:focus-visible]:translate-x-0.5">
            →
          </span>
        </p>
      </div>
    </article>
  );
}
