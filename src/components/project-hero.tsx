import Link from "next/link";
import type { Project } from "@/data/types";
import { Evidence } from "./evidence";
import { LinkButtons } from "./link-buttons";
import { MetaGrid } from "./meta-grid";
import { tintBg } from "./styles";
import { keepTogether } from "./keep-together";

// 상세 상단 색 띠: 목록 복귀, 라벨, h1, 리드, 대표 결과(형광펜 1곳+측정 범위), 메타 정보, 외부 링크 버튼
export function ProjectHero({ project }: { project: Project }) {
  const label = [project.category, project.period].filter(Boolean).join(" · ");

  return (
    <section aria-labelledby="project-title" className={tintBg[project.slug]}>
      <div className="site-container pt-3 pb-12 lg:pt-5 lg:pb-16">
        <Link
          href="/#projects"
          className="-ml-2 inline-flex min-h-11 items-center gap-1.5 rounded-button px-2 text-[0.9375rem] font-medium text-muted underline-offset-4 hover:text-text hover:underline"
        >
          <span aria-hidden="true">←</span>
          프로젝트 목록
        </Link>

        <p className="mt-8 text-label text-muted lg:mt-10">{label}</p>
        <h1 id="project-title" className="mt-3 text-title">
          {project.title}
        </h1>
        <p className="mt-4 max-w-lead text-lead">{keepTogether(project.oneLiner)}</p>

        {/* 형광펜 살구색이 PickOn 색 면과 비슷해 대표 결과는 밝은 정보 상자 위에 올린다 */}
        <div className="mt-8 rounded-card border border-line bg-surface p-5 sm:p-7 lg:mt-10 lg:p-8">
          <p className="text-label text-muted">대표 결과</p>
          <Evidence evidence={project.heroEvidence} variant="hero" className="mt-2 max-w-text" />
          <div className="mt-6 border-t border-line pt-6">
            <MetaGrid
              items={[
                { label: "기간", value: project.period },
                { label: "직접 담당", value: project.directScope },
                { label: "스택", value: project.stack.join(" · ") },
              ]}
            />
          </div>
        </div>

        <LinkButtons links={project.links} className="mt-6" />
      </div>
    </section>
  );
}
