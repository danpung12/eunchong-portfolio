import Link from "next/link";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import type { Project, SiteProfile } from "@/data/types";
import { ArrowLeftIcon, ArrowRightIcon, ExternalArrowIcon } from "./DetailIcons";

interface ProjectBottomNavProps {
  previousProject: Project;
  nextProject: Project;
  profile: SiteProfile;
}

export function ProjectBottomNav({ previousProject, nextProject, profile }: ProjectBottomNavProps) {
  return (
    <>
      {/* 이전 / 다음 프로젝트 순환 이동 */}
      <nav
        aria-label="다른 프로젝트 보기"
        className="border-t border-[#EAE3D8] bg-[#FCFAF7] py-12 sm:py-14"
      >
        <div className="mx-auto w-full max-w-[1080px] px-5 sm:px-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-[18px] font-bold tracking-[-0.02em] text-[#1F2024]">다른 프로젝트 이어 보기</h2>
            <Link
              href="/#projects"
              className="text-[14px] font-semibold text-[#2458D3] underline-offset-4 hover:underline"
            >
              홈 프로젝트 목록 보기
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Link
              href={`/projects/${previousProject.slug}`}
              className="group flex flex-col justify-between rounded-[16px] border border-[#E6DFD5] bg-white p-5 transition-colors hover:border-[#2458D3]"
            >
              <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#5A5753] transition-colors group-hover:text-[#2458D3]">
                <ArrowLeftIcon className="h-3.5 w-3.5" />
                <span>이전 프로젝트</span>
              </span>
              <div className="mt-2.5">
                <p className="text-[19px] font-bold tracking-[-0.02em] text-[#1F2024] transition-colors group-hover:text-[#2458D3]">
                  {previousProject.title}
                </p>
                <p className="mt-1 break-keep text-[14px] leading-[1.55] text-[#5A5753]">
                  {previousProject.oneLiner}
                </p>
              </div>
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex flex-col justify-between rounded-[16px] border border-[#E6DFD5] bg-white p-5 transition-colors hover:border-[#2458D3] sm:text-right"
            >
              <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#5A5753] transition-colors group-hover:text-[#2458D3] sm:justify-end">
                <span>다음 프로젝트</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </span>
              <div className="mt-2.5">
                <p className="text-[19px] font-bold tracking-[-0.02em] text-[#1F2024] transition-colors group-hover:text-[#2458D3]">
                  {nextProject.title}
                </p>
                <p className="mt-1 break-keep text-[14px] leading-[1.55] text-[#5A5753]">
                  {nextProject.oneLiner}
                </p>
              </div>
            </Link>
          </div>
        </div>
      </nav>

      {/* 홈과 동일한 먹색 연락 마감 밴드 */}
      <footer className="bg-[#1F2024] text-[#F7F4EF]">
        <div className="mx-auto w-full max-w-[1080px] px-5 py-14 text-center sm:px-6 sm:py-16">
          <h2 className="text-[26px] font-bold tracking-[-0.025em] text-[#FCFAF7] sm:text-[30px]">연락</h2>
          <p className="mx-auto mt-3 max-w-[46ch] break-keep text-[15px] leading-[1.65] text-[#C8C3BC]">
            프로젝트나 채용에 관해 궁금한 점이 있다면 이메일로 편하게 연락해 주세요.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center justify-center rounded-[10px] bg-[#FCFAF7] px-5 py-2.5 text-[14px] font-semibold text-[#1F2024] transition-colors hover:bg-[#EFEAE2]"
            >
              {profile.email}
            </a>
            <CopyEmailButton email={profile.email} variant="dark" />
            {profile.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-[10px] border border-[#3A3C44] bg-transparent px-4 py-2.5 text-[14px] font-semibold text-[#F7F4EF] transition-colors hover:border-[#5C606D] hover:bg-[#2A2C32]"
              >
                <span>{link.label}</span>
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
