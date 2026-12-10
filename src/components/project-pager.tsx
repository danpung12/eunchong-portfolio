import Link from "next/link";
import type { Project } from "@/data/types";

const boxClass =
  "group flex min-h-11 flex-col justify-center rounded-card border border-line bg-surface px-5 py-4 transition-colors duration-150 hover:border-line-strong sm:px-6";

// 상세 하단 이동: "← 프로젝트 목록" / "다음 프로젝트 →"(getNextProject 결과, 마지막 다음은 첫 프로젝트)
export function ProjectPager({ next }: { next: Project }) {
  return (
    <nav aria-label="프로젝트 이동" className="site-container pb-16 lg:pb-24">
      <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        <li>
          <Link href="/#projects" className={`${boxClass} h-full`}>
            <span className="font-semibold">
              <span aria-hidden="true">← </span>프로젝트 목록
            </span>
          </Link>
        </li>
        <li>
          <Link href={`/projects/${next.slug}`} className={`${boxClass} sm:items-end sm:text-right`}>
            <span className="text-label text-muted">다음 프로젝트</span>
            <span className="mt-1 font-semibold">
              {next.title}{" "}
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-150 group-hover:translate-x-0.5"
              >
                →
              </span>
            </span>
          </Link>
        </li>
      </ul>
    </nav>
  );
}
