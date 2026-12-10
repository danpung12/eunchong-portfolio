import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/types";
import { Evidence } from "./Evidence";
import { PROJECT_TINT_BG } from "./tint";

interface ProjectCardProps {
  project: Project;
  preloadImage?: boolean;
}

/**
 * 홈 대표 프로젝트 카드.
 * - 모바일 DOM 순서: 분류·기간 → 제목 → 한 줄 설명 → 직접 담당 → 대표 근거 → 캡처 → 자세히 보기
 * - 데스크톱(lg 이상): 왼쪽 40% 색 면·캡처, 오른쪽 60% 글·근거·스택 칩·자세히 보기(셋 다 같은 방향)
 * - 카드 전체 클릭은 제목 링크의 ::after 오버레이 하나로 처리해 링크 중첩을 막는다.
 */
export function ProjectCard({ project, preloadImage = false }: ProjectCardProps) {
  const tintBg = PROJECT_TINT_BG[project.slug];
  const metaLabel = [project.category, project.period].filter(Boolean).join(" · ");

  return (
    <article className="group relative overflow-hidden rounded-card border border-line bg-surface transition-colors duration-150 hover:border-line-strong focus-within:border-accent">
      {/* 모바일 상단 6px 프로젝트 색 띠 */}
      <div aria-hidden="true" className={`h-1.5 w-full lg:hidden ${tintBg}`} />

      <div className="p-5 lg:grid lg:grid-cols-[minmax(0,40fr)_minmax(0,60fr)] lg:grid-rows-[1fr_auto] lg:gap-x-8 lg:gap-y-5 lg:p-8">
        {/* 텍스트·직접 담당·대표 근거 (모바일 먼저, 데스크톱 오른쪽) */}
        <div className="space-y-4 lg:col-start-2 lg:row-start-1">
          <div className="space-y-1.5">
            <p className="text-[0.875rem] leading-[1.4] font-semibold text-muted tabular-nums">
              {metaLabel}
            </p>

            <h3 className="text-[1.5rem] leading-[1.3] font-bold tracking-[-0.02em] text-text lg:text-[1.75rem]">
              <Link
                href={`/projects/${project.slug}`}
                className="inline-block text-text after:absolute after:inset-0 after:content-[''] focus-visible:rounded-xs"
              >
                {project.title}
                <span className="sr-only"> 프로젝트 자세히 보기</span>
              </Link>
            </h3>

            <p className="max-w-[40rem] text-[1rem] leading-[1.65] tracking-[-0.005em] text-muted lg:text-[1.0625rem]">
              {project.oneLiner}
            </p>
          </div>

          <dl className="flex flex-col gap-0.5 text-[0.9375rem] sm:flex-row sm:items-baseline sm:gap-3">
            <dt className="shrink-0 text-[0.875rem] font-semibold text-muted">직접 담당</dt>
            <dd className="leading-[1.55] text-text">{project.directScope}</dd>
          </dl>

          <div className="border-t border-line pt-4">
            <Evidence evidence={project.cardEvidence} size="card" />
          </div>

          {/* 스택 칩은 데스크톱 카드에서만 노출하고 모바일에서는 상세에 맡긴다 */}
          <ul
            aria-label="주요 기술"
            className="hidden flex-wrap gap-2 pt-1 lg:flex"
          >
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-line-strong bg-bg px-3 py-1 text-[0.8125rem] leading-[1.3] font-medium text-muted"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        {/* 프로젝트 색 면 + 캡처 (모바일은 글 아래, 데스크톱은 왼쪽 40%) */}
        <div
          className={`mt-5 flex items-center justify-center rounded-panel p-4 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:p-5 ${tintBg}`}
        >
          {project.cover ? (
            <div className="capture-shadow relative aspect-[16/10] w-full overflow-hidden rounded-[8px] border border-text/10 bg-surface">
              <Image
                src={project.cover.src}
                alt={project.cover.alt}
                width={project.cover.width}
                height={project.cover.height}
                sizes="(max-width: 1023px) calc(100vw - 72px), 420px"
                preload={preloadImage}
                loading={preloadImage ? undefined : "eager"}
                className="h-full w-full object-cover object-top"
              />
            </div>
          ) : (
            <div className="flex aspect-[16/10] w-full items-center justify-center rounded-[8px]">
              <span className="text-[1.25rem] font-bold tracking-[-0.02em] text-text">
                {project.title}
              </span>
            </div>
          )}
        </div>

        {/* 자세히 보기 시각 큐 (실제 링크는 제목의 ::after 오버레이) */}
        <div
          aria-hidden="true"
          className="mt-3 flex min-h-[44px] items-center lg:col-start-2 lg:row-start-2 lg:mt-0"
        >
          <span className="inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-accent transition-colors duration-150 group-hover:text-accent-strong group-hover:underline group-hover:underline-offset-4">
            <span>자세히 보기</span>
            <span className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-focus-within:translate-x-0.5">
              →
            </span>
          </span>
        </div>
      </div>
    </article>
  );
}
