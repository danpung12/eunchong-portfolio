import Link from "next/link";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { EducationMascotIcon, ProfileMascotIllustration } from "@/components/MascotIllustrations";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";
import { SiteHeader } from "@/components/SiteHeader";
import { profile } from "@/data/profile";
import { getProjects } from "@/lib/projects";

// 외부 링크용 미니 아이콘
function ExternalArrowIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path
        d="M5 11L11 5M11 5H6.2M11 5V9.8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// URL에서 표시용 호스트·경로만 간결하게 뽑는다
function formatDisplayUrl(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

// 리드 문장 중 핵심 구절에만 하단 42% 형광펜 강조를 적용한다
function LeadLineWithHighlight({ line, phrase }: { line: string; phrase: string }) {
  const index = line.indexOf(phrase);
  if (index === -1) return <>{line}</>;
  const before = line.slice(0, index);
  const after = line.slice(index + phrase.length);
  return (
    <>
      {before}
      <mark className="mark-highlight">{phrase}</mark>
      {after}
    </>
  );
}

export default function Home() {
  const projects = getProjects();
  const primaryEducation = profile.education[0];
  const primaryCert = profile.certifications[0];
  const primaryPatent = profile.patents[0];
  const pickon = projects.find((project) => project.slug === "pickon");
  const githubLink = profile.links.find((link) => link.type === "github");
  const blogLink = profile.links.find((link) => link.type === "blog");

  return (
    <div className="flex min-h-full flex-col bg-[#FCFAF7] text-[#1F2024]">
      <SiteHeader name={profile.name} />

      <main id="main-content" className="flex-1">
        {/* 1. 상단 프로필: 김태성 사이트의 좌우 프로필·Contact/Channel·요약 타일 구조 + 도희의 따뜻한 일러스트 한 스푼 */}
        <section aria-label="프로필 소개" className="bg-[#FCFAF7] pt-10 pb-14 sm:pt-14 sm:pb-16">
          <div className="mx-auto w-full max-w-[1080px] px-5 sm:px-6">
            <div className="grid grid-cols-1 items-center gap-9 md:grid-cols-[220px_1fr] lg:grid-cols-[288px_1fr] lg:gap-14">
              {/* 좌측 프로필 일러스트 카드 (기울어진 코발트 틴트 프레임 + 따뜻한 살구 일러스트 + 하단 직무 디테일 배지) */}
              <div className="relative mx-auto w-[228px] sm:w-[252px] md:mx-0 md:w-full">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -rotate-[2.5deg] rounded-[26px] bg-[#D4E3FF]"
                />
                <div className="relative overflow-hidden rounded-[24px] border border-[#E7D8CB] bg-[#FBECE1] shadow-[0_8px_28px_rgba(59,43,38,0.08)]">
                  <ProfileMascotIllustration className="block aspect-[7/8] w-full" />
                </div>
                <span className="absolute -right-2 -bottom-3 rounded-[14px] bg-[#1F2024] px-3.5 py-1.5 text-[13px] font-semibold tracking-[-0.01em] text-[#FCFAF7] shadow-md">
                  {profile.roleDetail}
                </span>
              </div>

              {/* 우측 프로필 본문 */}
              <div>
                <div className="inline-flex items-center rounded-md bg-[#EBF2FF] px-2.5 py-1 text-[13px] font-semibold text-[#2458D3]">
                  {profile.role}
                </div>

                <p className="mt-3 text-[15px] font-semibold text-[#5A5753]">{profile.name}</p>

                <h1 className="mt-2 break-keep text-[25px] leading-[1.24] font-extrabold tracking-[-0.03em] text-[#1F2024] sm:text-[34px] md:text-[30px] lg:text-[44px]">
                  {profile.headline.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h1>

                <div className="mt-5 max-w-[60ch] space-y-1 break-keep text-[16px] leading-[1.68] text-[#45423E]">
                  {profile.lead.map((line) => (
                    <p key={line}>
                      <LeadLineWithHighlight line={line} phrase="측정 범위와 함께" />
                    </p>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="inline-flex items-center justify-center rounded-[10px] bg-[#1F2024] px-5 py-2.5 text-[14px] font-semibold text-[#FCFAF7] transition-colors hover:bg-[#33353C]"
                  >
                    대표 프로젝트 보기
                  </a>
                  <CopyEmailButton email={profile.email} variant="light" />
                </div>

                {/* 김태성 프로필 하단의 Contact. / Channel. 2열 요약 */}
                <div className="mt-8 grid grid-cols-1 gap-5 border-t border-[#EAE3D8] pt-6 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 lg:gap-6">
                  <div>
                    <p className="text-[13px] font-bold text-[#2458D3]">Contact.</p>
                    <dl className="mt-2.5 space-y-1.5 text-[14px]">
                      <div className="grid grid-cols-[68px_1fr] items-baseline gap-2">
                        <dt className="text-[#78746E]">Email</dt>
                        <dd className="min-w-0">
                          <a
                            href={`mailto:${profile.email}`}
                            className="break-all font-medium text-[#1F2024] underline decoration-[#D4CBBF] underline-offset-4 transition-colors hover:text-[#2458D3] hover:decoration-[#2458D3]"
                          >
                            {profile.email}
                          </a>
                        </dd>
                      </div>
                      {primaryEducation && (
                        <div className="grid grid-cols-[68px_1fr] items-baseline gap-2">
                          <dt className="text-[#78746E]">학력</dt>
                          <dd className="break-keep font-medium text-[#1F2024]">
                            {primaryEducation.school} {primaryEducation.major}
                          </dd>
                        </div>
                      )}
                    </dl>
                  </div>

                  <div>
                    <p className="text-[13px] font-bold text-[#2458D3]">Channel.</p>
                    <dl className="mt-2.5 space-y-1.5 text-[14px]">
                      {githubLink && (
                        <div className="grid grid-cols-[68px_1fr] items-baseline gap-2">
                          <dt className="text-[#78746E]">{githubLink.label}</dt>
                          <dd className="min-w-0">
                            <a
                              href={githubLink.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="break-all font-medium text-[#1F2024] underline decoration-[#D4CBBF] underline-offset-4 transition-colors hover:text-[#2458D3] hover:decoration-[#2458D3]"
                            >
                              {formatDisplayUrl(githubLink.url)}
                            </a>
                          </dd>
                        </div>
                      )}
                      {blogLink && (
                        <div className="grid grid-cols-[68px_1fr] items-baseline gap-2">
                          <dt className="text-[#78746E]">{blogLink.label}</dt>
                          <dd className="min-w-0">
                            <a
                              href={blogLink.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="break-all font-medium text-[#1F2024] underline decoration-[#D4CBBF] underline-offset-4 transition-colors hover:text-[#2458D3] hover:decoration-[#2458D3]"
                            >
                              {formatDisplayUrl(blogLink.url)}
                            </a>
                          </dd>
                        </div>
                      )}
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            {/* 히어로 하단 사실 기반 요약 타일 4칸 (모든 수치는 측정 범위와 함께 표시) */}
            <div className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col justify-between rounded-[14px] border border-[#EAE3D8] bg-white px-5 py-4 shadow-[0_1px_6px_rgba(31,32,36,0.03)]">
                <div>
                  <p className="text-[21px] font-extrabold tracking-[-0.02em] text-[#2458D3] tabular-nums">
                    {projects.length}개
                  </p>
                  <p className="mt-1 text-[13.5px] font-semibold text-[#1F2024]">직접 배포한 프로젝트</p>
                </div>
                <p className="mt-1.5 text-[12.5px] text-[#6B6762]">
                  {projects.map((p) => p.title).join(" · ")}
                </p>
              </div>

              {pickon && (
                <div className="flex flex-col justify-between rounded-[14px] border border-[#EAE3D8] bg-white px-5 py-4 shadow-[0_1px_6px_rgba(31,32,36,0.03)]">
                  <div>
                    <p className="text-[21px] font-extrabold tracking-[-0.02em] text-[#2458D3] tabular-nums">
                      {pickon.cardEvidence.highlight}
                    </p>
                    <p className="mt-1 text-[13.5px] font-semibold text-[#1F2024]">PickOn 최대 관측 방 복구</p>
                  </div>
                  <p className="mt-1.5 break-keep text-[12px] leading-[1.45] text-[#6B6762]">
                    {pickon.cardEvidence.caveat}
                  </p>
                </div>
              )}

              {primaryPatent && (
                <div className="flex flex-col justify-between rounded-[14px] border border-[#EAE3D8] bg-white px-5 py-4 shadow-[0_1px_6px_rgba(31,32,36,0.03)]">
                  <div>
                    <p className="text-[21px] font-extrabold tracking-[-0.02em] text-[#2458D3] tabular-nums">
                      {primaryPatent.status} {profile.patents.length}건
                    </p>
                    <p className="mt-1 text-[13.5px] font-semibold text-[#1F2024]">WithArt 전시 매칭 특허</p>
                  </div>
                  <p className="mt-1.5 text-[12.5px] text-[#6B6762] tabular-nums">{primaryPatent.number}</p>
                </div>
              )}

              {primaryCert && (
                <div className="flex flex-col justify-between rounded-[14px] border border-[#EAE3D8] bg-white px-5 py-4 shadow-[0_1px_6px_rgba(31,32,36,0.03)]">
                  <div>
                    <p className="text-[21px] font-extrabold tracking-[-0.02em] text-[#2458D3]">
                      {primaryCert.name}
                    </p>
                    <p className="mt-1 text-[13.5px] font-semibold text-[#1F2024]">자격 취득</p>
                  </div>
                  <p className="mt-1.5 text-[12.5px] text-[#6B6762] tabular-nums">{primaryCert.acquiredAt} 취득</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 2. 학력 · 자격 · 특허: 이도희 사이트의 따뜻하고 열린 2×2 타이포 그리드 */}
        <section
          id="education"
          aria-labelledby="education-heading"
          className="scroll-mt-16 border-t border-[#EAE3D8] bg-[#F4EFE8] py-14 sm:py-16"
        >
          <div className="mx-auto w-full max-w-[1080px] px-5 sm:px-6">
            <header className="flex items-center gap-3">
              <EducationMascotIcon className="h-10 w-10 shrink-0 sm:h-11 sm:w-11" />
              <div>
                <h2
                  id="education-heading"
                  className="text-[28px] leading-[1.25] font-bold tracking-[-0.025em] text-[#1F2024] sm:text-[32px]"
                >
                  학력 · 자격 · 특허
                </h2>
              </div>
            </header>

            <div className="mt-10 grid grid-cols-1 gap-x-16 gap-y-11 md:grid-cols-2">
              {/* 학력 (Education[]) */}
              <div>
                <h3 className="text-[14px] font-bold text-[#2458D3]">학력</h3>
                <ul className="mt-3.5 space-y-5">
                  {profile.education.map((edu) => (
                    <li key={`${edu.school}-${edu.period}`}>
                      <p className="text-[19px] font-bold tracking-[-0.02em] text-[#1F2024]">{edu.school}</p>
                      <p className="mt-1 text-[15px] font-medium text-[#3D3A37]">{edu.major}</p>
                      <p className="mt-0.5 text-[14px] text-[#6B6762] tabular-nums">{edu.period}</p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 특허 (Patent[]) */}
              <div>
                <h3 className="text-[14px] font-bold text-[#2458D3]">특허</h3>
                <ul className="mt-3.5 space-y-4">
                  {profile.patents.map((patent) => (
                    <li key={patent.number} className="flex items-start gap-2.5">
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B2B26]" aria-hidden="true" />
                      <div>
                        <p className="break-keep text-[16px] leading-[1.55] font-semibold text-[#1F2024]">
                          {patent.title}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-2 text-[13.5px] text-[#5A5753]">
                          <span className="tabular-nums">출원번호 {patent.number}</span>
                          <span className="rounded-md bg-[#FBECE0] px-2 py-0.5 text-[12px] font-semibold text-[#7A4424]">
                            {patent.status}
                          </span>
                          {patent.project && (
                            <Link
                              href={`/projects/${patent.project}`}
                              className="font-semibold text-[#2458D3] underline-offset-4 hover:underline"
                            >
                              관련 프로젝트 보기
                            </Link>
                          )}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 자격 (Certification[]) */}
              <div className="border-t border-[#EFE9E0] pt-8">
                <h3 className="text-[14px] font-bold text-[#2458D3]">자격</h3>
                <ul className="mt-3.5 space-y-2.5 text-[15.5px] text-[#1F2024]">
                  {profile.certifications.map((cert) => (
                    <li key={`${cert.name}-${cert.acquiredAt}`} className="flex items-baseline gap-2.5">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B2B26]" aria-hidden="true" />
                      <span className="font-medium tabular-nums">
                        {cert.name}{" "}
                        <span className="font-normal text-[#5A5753]">({cert.acquiredAt})</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* AI 활용 범위 (사실 공개 문구) */}
              <div className="border-t border-[#EFE9E0] pt-8">
                <h3 className="text-[14px] font-bold text-[#2458D3]">AI 활용 범위</h3>
                <p className="mt-3.5 max-w-[48ch] break-keep text-[15px] leading-[1.65] text-[#45423E]">
                  {profile.aiUsage}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. 대표 프로젝트: 김태성 사이트의 대표 가로 카드 + 2열 카드(색 패널 위 브라우저 틀 캡처) */}
        <section
          id="projects"
          aria-labelledby="projects-heading"
          className="scroll-mt-16 border-t border-[#EAE3D8] bg-[#FCFAF7] py-14 sm:py-16"
        >
          <div className="mx-auto w-full max-w-[1080px] px-5 sm:px-6">
            <header className="max-w-[60ch]">
              <h2
                id="projects-heading"
                className="text-[28px] leading-[1.25] font-bold tracking-[-0.025em] text-[#2458D3] sm:text-[32px]"
              >
                대표 프로젝트
              </h2>
              <p className="mt-2.5 break-keep text-[15px] leading-[1.6] text-[#5A5753]">
                직접 설계·개발하고 배포한 {projects.length}개 프로젝트의 담당 범위와 핵심 근거, 사용 기술을 정리했습니다.
              </p>
              <div className="mt-4 h-[2px] w-10 bg-[#1F2024]" aria-hidden="true" />
            </header>

            <ProjectShowcase projects={projects} />
          </div>
        </section>

        {/* 4. 기술: 한재성 사이트의 얇은 구분선 행 구조 */}
        <section
          id="skills"
          aria-labelledby="skills-heading"
          className="scroll-mt-16 border-t border-[#EAE3D8] bg-[#F4EFE8] py-14 sm:py-16"
        >
          <div className="mx-auto w-full max-w-[1080px] px-5 sm:px-6">
            <header>
              <h2
                id="skills-heading"
                className="text-[28px] leading-[1.25] font-bold tracking-[-0.025em] text-[#2458D3] sm:text-[32px]"
              >
                기술
              </h2>
              <p className="mt-2 break-keep text-[15px] text-[#5A5753]">
                프로젝트 설계, 구현, 관측과 배포 과정에서 사용한 기술 스택입니다.
              </p>
              <div className="mt-4 h-[2px] w-10 bg-[#1F2024]" aria-hidden="true" />
            </header>

            <div className="mt-8 divide-y divide-[#E4DCD1] border-t border-b border-[#E4DCD1]">
              {profile.skills.map((group) => (
                <div
                  key={group.group}
                  className="grid grid-cols-1 items-baseline gap-3 py-4 sm:grid-cols-[152px_1fr] sm:gap-6"
                >
                  <h3 className="text-[15px] font-bold text-[#1F2024]">{group.group}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-[#E2DAD0] bg-white px-3 py-1 text-[13.5px] font-medium text-[#353330]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 5. 연락 및 푸터: 한재성 사이트의 차분한 어두운 앵커 밴드 */}
      <footer id="contact" className="scroll-mt-16 bg-[#1F2024] text-[#F7F4EF]">
        <div className="mx-auto w-full max-w-[1080px] px-5 py-16 text-center sm:px-6 sm:py-20">
          <h2 className="text-[28px] font-bold tracking-[-0.025em] text-[#FCFAF7] sm:text-[32px]">연락</h2>
          <p className="mx-auto mt-3 max-w-[46ch] break-keep text-[15px] leading-[1.65] text-[#C8C3BC]">
            채용이나 프로젝트 협업에 관한 이야기는 이메일로 편하게 보내 주세요.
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

          <div className="mt-12 border-t border-[#2E3037] pt-6 text-[13px] text-[#8E8A84]">
            © {profile.name} · {profile.role}
          </div>
        </div>
      </footer>
    </div>
  );
}
