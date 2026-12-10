import Link from "next/link";
import type { LabeledValue, Project } from "@/data/types";
import { Evidence } from "./Evidence";
import { LinkButtons } from "./LinkButtons";
import { MetaGrid } from "./MetaGrid";
import { PROJECT_TINT_BG } from "./tint";

interface ProjectHeroProps {
  project: Project;
}

export function ProjectHero({ project }: ProjectHeroProps) {
  const tintBg = PROJECT_TINT_BG[project.slug];
  const metaLabel = [project.category, project.period].filter(Boolean).join(" · ");

  const metaItems: LabeledValue[] = [
    { label: "기간", value: project.period },
    { label: "직접 담당", value: project.directScope },
    { label: "스택", value: project.stack.join(" · ") },
  ];

  return (
    <section className={`border-b border-line py-10 lg:py-14 ${tintBg}`}>
      <div className="mx-auto w-full max-w-[1120px] space-y-6 px-5 lg:space-y-7 lg:px-6">
        <div>
          <Link
            href="/#projects"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-[0.9375rem] font-semibold text-accent transition-colors duration-150 hover:text-accent-strong hover:underline hover:underline-offset-4"
          >
            <span aria-hidden="true">←</span>
            <span>프로젝트 목록</span>
          </Link>
        </div>

        <div className="space-y-3">
          <p className="text-[0.875rem] leading-[1.4] font-semibold text-muted tabular-nums">
            {metaLabel}
          </p>

          <h1 className="text-[clamp(2rem,1.4rem+2.4vw,3rem)] leading-[1.2] font-extrabold tracking-[-0.03em] text-text">
            {project.title}
          </h1>

          <p className="max-w-[36rem] text-[1.0625rem] leading-[1.65] tracking-[-0.01em] text-text/90 md:text-[1.1875rem]">
            {project.oneLiner}
          </p>
        </div>

        {/* 살구 형광펜이 파스텔 색 면 위에서도 또렷하게 보이도록 --color-surface 카드 위에 둔다 */}
        <div className="rounded-panel border border-line bg-surface p-5 lg:p-6">
          <Evidence evidence={project.heroEvidence} size="hero" />
        </div>

        <MetaGrid items={metaItems} />

        <LinkButtons links={project.links} />
      </div>
    </section>
  );
}
