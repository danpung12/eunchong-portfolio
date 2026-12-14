import { Fragment } from "react";
import { CredentialsGrid } from "@/components/credentials/CredentialsGrid";
import { EducationMascotIcon, ProfileMascotIllustration } from "@/components/MascotIllustrations";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";
import { PortfolioPdfLink } from "@/components/PortfolioPdfLink";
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

// 어절이 중간에서 끊기지 않도록 지정한 구절을 한 덩어리로 묶는다
function KeepTogether({ text, phrase }: { text: string; phrase: string }) {
  const index = text.indexOf(phrase);
  if (index === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, index)}
      <span className="whitespace-nowrap">{phrase}</span>
      {text.slice(index + phrase.length)}
    </>
  );
}

// 리드 문장 중 핵심 구절에만 하단 42% 형광펜 강조를 적용한다(한 줄에 처음 찾은 구절 하나)
function LeadLineWithHighlight({ line, phrases, keepPhrase }: { line: string; phrases: string[]; keepPhrase?: string }) {
  const phrase = phrases.find((candidate) => line.includes(candidate)) ?? "";
  const index = phrase ? line.indexOf(phrase) : -1;
  if (index === -1) return keepPhrase ? <KeepTogether text={line} phrase={keepPhrase} /> : <>{line}</>;
  const before = line.slice(0, index);
  const after = line.slice(index + phrase.length);
  return (
    <>
      {keepPhrase ? <KeepTogether text={before} phrase={keepPhrase} /> : before}
      <mark className="mark-highlight whitespace-nowrap">{phrase}</mark>
      {keepPhrase ? <KeepTogether text={after} phrase={keepPhrase} /> : after}
    </>
  );
}

// 요약 타일 근거 문구에서 출원번호·퍼센트 변화 구절을 한 덩어리로 묶고 가운뎃점이 줄 첫머리로 가지 않게 붙인다
function formatTileNoteLine(line: string) {
  return line.split(/(\S*\d-\d\S*|약 \d+% 감소)/).map((part, index) =>
    index % 2 === 1 ? (
      <span key={part} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part.replaceAll(" · ", "\u00A0· ")
    ),
  );
}

export default function Home() {
  const projects = getProjects();
  const primaryEducation = profile.education[0];
  const primaryPatent = profile.patents[0];
  const pickon = projects.find((project) => project.slug === "pickon");

  const pickonCaveatParts = pickon?.cardEvidence.caveat.split(" · ") ?? [];
  const [pickonObservation, pickonDisclaimer] = (pickonCaveatParts[1] ?? "").split(", ");

  // 프로필 아래 요약 타일. 큰 글자는 역량, 제목·근거는 src/data의 사실만 쓴다(은총님 확정안 2026-12-11)
  const summaryTiles: {
    value: string;
    label: string;
    noteLines: { text: string; tailOnWide?: string }[];
  }[] = [
    {
      value: "기획부터 출시까지",
      label: "기획·개발·배포 전 과정 수행",
      noteLines: [{ text: projects.map((project) => project.title).join(" · ") }],
    },
    {
      value: "웹 · 앱 출시",
      label: "WithArt 출시 · 특허 출원",
      noteLines: [{ text: `Google Play 심사 출시 · 통신판매업 신고 · 출원 ${primaryPatent.number}` }],
    },
    {
      value: "프론트·백엔드 풀스택",
      label: "Next.js · NestJS 구현",
      noteLines: [{ text: "LeeSNS ID 단위 캐시·Zustand 상태 분리 · 실시간/결제 API" }],
    },
    ...(pickon
      ? [
          {
            // 측정 조건이 "부하 테스트 아님"이므로 "테스트"가 아니라 측정·개선으로 쓴다
            value: "성능 측정·개선",
            // 제목은 무엇을 고쳤는지, 수치는 회색 근거 줄 첫머리에 둔다
            label: "새로고침 시 방 복구 지연 개선",
            // 좁은 4열(lg 이상)에서도 어절이 어색하게 끊기지 않도록 의미 단위로 줄을 나눈다
            noteLines: [
              { text: `PickOn 방 복구 ${pickon.cardEvidence.highlight}` },
              {
                text: pickonObservation ?? "",
                tailOnWide: pickonDisclaimer,
              },
            ].filter((line) => Boolean(line.text)),
          },
        ]
      : []),
  ];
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
                      {line.split("\n").map((part, index) => (
                        <Fragment key={part}>
                          {index > 0 && <br />}
                          <LeadLineWithHighlight
                            line={part}
                            phrases={["풀스택으로 구현", "기획·개발·배포 전 과정"]}
                            keepPhrase="Google Play에 출시하였고,"
                          />
                        </Fragment>
                      ))}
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
                  {profile.portfolioPdf && <PortfolioPdfLink href={profile.portfolioPdf} variant="light" />}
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
                            {primaryEducation.status && (
                              <span className="whitespace-nowrap font-normal text-[#78746E]">
                                {" "}
                                · {primaryEducation.period.split("~").pop()?.trim()} {primaryEducation.status}
                              </span>
                            )}
                          </dd>
                        </div>
                      )}
                    </dl>
                  </div>

                  <div>
                    <p className="text-[13px] font-bold text-[#2458D3]">Channel.</p>
                    <dl className="mt-2.5 space-y-1.5 text-[14px]">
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
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            {/* 히어로 하단 요약 타일 4칸: 전 과정 수행, 출시·특허, 풀스택, 성능 측정·개선(수치는 회색 근거 줄에 측정 범위와 함께) */}
            <ul className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {summaryTiles.map((tile) => (
                <li
                  key={tile.label}
                  className="flex flex-col justify-between rounded-[14px] border border-[#EAE3D8] bg-white px-4 py-4 shadow-[0_1px_6px_rgba(31,32,36,0.03)] sm:px-5 lg:px-4 xl:px-5"
                >
                  <div>
                    <p className="text-[21px] font-extrabold tracking-[-0.02em] text-[#2458D3] tabular-nums">
                      {tile.value}
                    </p>
                    <p className="mt-1 text-[13.5px] font-semibold text-[#1F2024]">{tile.label}</p>
                  </div>
                  <p className="mt-1.5 break-keep text-[12px] leading-[1.45] text-[#6B6762] tabular-nums lg:tracking-[-0.025em] xl:tracking-normal">
                    {tile.noteLines.map((noteLine) => (
                      <span key={noteLine.text} className="block">
                        {formatTileNoteLine(noteLine.text)}
                        {noteLine.tailOnWide && (
                          <>
                            <span className="lg:hidden">{"\u00A0"}· </span>
                            <span className="whitespace-nowrap lg:block">{noteLine.tailOnWide}</span>
                          </>
                        )}
                      </span>
                    ))}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 2. 학력 · 자격 · 특허: 넓은 특허 카드 + 학력·자격 카드, AI 활용은 아래 메모 */}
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

            <CredentialsGrid
              education={profile.education}
              certifications={profile.certifications}
              patents={profile.patents}
              aiUsage={profile.aiUsage}
            />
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
            채용이나 프로젝트 협업에 관한 문의는 이메일로 편하게 연락해 주세요.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center justify-center rounded-[10px] bg-[#FCFAF7] px-5 py-2.5 text-[14px] font-semibold text-[#1F2024] transition-colors hover:bg-[#EFEAE2]"
            >
              {profile.email}
            </a>
            {profile.portfolioPdf && <PortfolioPdfLink href={profile.portfolioPdf} variant="dark" />}
            {profile.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-[10px] border border-[#3A3C44] bg-transparent px-4 py-2.5 text-[14px] font-semibold text-[#F7F4EF] transition-colors hover:border-[#5C606D] hover:bg-[#2A2C32]"
              >
                <span>{link.type === "blog" ? "개발Blog" : link.label}</span>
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
