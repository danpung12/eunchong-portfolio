import Link from "next/link";
import { ResumeDownloadLink } from "@/components/ResumeDownloadLink";
import type { Project, SiteProfile } from "@/data/types";
import { DetailProjectIcon } from "./DetailProjectIcon";
import { ArrowLeftIcon, ArrowRightIcon, ExternalArrowIcon } from "./DetailIcons";

interface ProjectBottomNavProps {
  previousProject: Project;
  nextProject: Project;
  profile: SiteProfile;
}

function NeighborLink({ project, direction }: { project: Project; direction: "previous" | "next" }) {
  const isNext = direction === "next";

  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group flex flex-col py-7 sm:py-2 ${isNext ? "sm:items-end sm:pl-10 sm:text-right" : "sm:pr-10"}`}
    >
      <span className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[#6B6762]">
        {!isNext && (
          <ArrowLeftIcon className="h-3.5 w-3.5 motion-safe:transition-transform motion-safe:group-hover:-translate-x-0.5" />
        )}
        {isNext ? "다음 프로젝트" : "이전 프로젝트"}
        {isNext && (
          <ArrowRightIcon className="h-3.5 w-3.5 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
        )}
      </span>
      <span className="mt-3 inline-flex items-center gap-2.5 text-[24px] leading-[1.2] font-bold tracking-[-0.025em] text-[#1F2024] underline-offset-[6px] group-hover:underline sm:text-[26px]">
        <DetailProjectIcon slug={project.slug} size="inline" />
        {project.title}
      </span>
      <span className="mt-2 text-[15px] leading-[1.55] text-pretty text-[#5A5753]">{project.oneLiner}</span>
    </Link>
  );
}

export function ProjectBottomNav({ previousProject, nextProject, profile }: ProjectBottomNavProps) {
  return (
    <>
      <nav aria-labelledby="neighbor-heading" className="bg-[#F4EFE8] py-14 break-keep sm:py-16">
        <div className="mx-auto w-full max-w-[1080px] px-5 sm:px-6">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h2 id="neighbor-heading" className="text-[18px] font-bold tracking-[-0.015em] text-[#1F2024]">
              다른 프로젝트
            </h2>
            <Link
              href="/#projects"
              className="text-[14px] font-semibold text-[#2458D3] underline-offset-4 hover:underline"
            >
              대표 프로젝트 목록
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 divide-y divide-[#DDD3C6] border-t border-[#1F2024] sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:pt-8">
            <NeighborLink project={previousProject} direction="previous" />
            <NeighborLink project={nextProject} direction="next" />
          </div>
        </div>
      </nav>

      {/* 홈과 같은 먹색 연락 마감 띠 */}
      <footer className="bg-[#1F2024] break-keep text-[#F7F4EF]">
        <div className="mx-auto w-full max-w-[1080px] px-5 py-14 text-center sm:px-6 sm:py-16">
          <h2 className="text-[26px] font-bold tracking-[-0.025em] text-[#FCFAF7] sm:text-[30px]">연락</h2>
          <p className="mx-auto mt-3 max-w-[46ch] text-[15px] leading-[1.65] text-pretty text-[#C8C3BC]">
            프로젝트나 채용에 관해 궁금한 점이 있다면 이메일로 편하게 연락해 주세요.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center justify-center rounded-[10px] bg-[#FCFAF7] px-5 py-2.5 text-[14px] font-semibold text-[#1F2024] transition-colors hover:bg-[#EFEAE2]"
            >
              {profile.email}
            </a>
            {profile.resumePdf && <ResumeDownloadLink href={profile.resumePdf} variant="dark" />}
            {profile.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-[10px] border border-[#3A3C44] px-4 py-2.5 text-[14px] font-semibold text-[#F7F4EF] transition-colors hover:border-[#5C606D] hover:bg-[#2A2C32]"
              >
                {link.type === "blog" ? "개발Blog" : link.label}
                <span className="sr-only"> (새 탭)</span>
                <ExternalArrowIcon className="h-3.5 w-3.5 opacity-80" />
              </a>
            ))}
          </div>

          <div className="mt-10 border-t border-[#2E3037] pt-6 text-[13px] text-[#8E8A84]">
            © {profile.name} · {profile.role}
          </div>
        </div>
      </footer>
    </>
  );
}
