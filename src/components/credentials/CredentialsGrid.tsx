import Image from "next/image";
import Link from "next/link";
import { projectIcons } from "@/components/projects/projectIcons";
import { getProject } from "@/lib/projects";
import type { Certification, Education, Patent } from "@/data/types";

interface CredentialsGridProps {
  education: Education[];
  certifications: Certification[];
  patents: Patent[];
  aiUsage: string;
}

// 카드 머리의 선화 아이콘. 마스코트와 같은 굵기의 둥근 선으로 그린다
function IconTile({ tone, children }: { tone: "cobalt" | "clay" | "honey"; children: React.ReactNode }) {
  const toneClass = {
    cobalt: "bg-[#EBF2FF] text-[#2458D3]",
    clay: "bg-[#FBECE0] text-[#9A4F28]",
    honey: "bg-[#FCF1D8] text-[#8A6420]",
  }[tone];
  return (
    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${toneClass}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-[22px] w-[22px]">
        {children}
      </svg>
    </span>
  );
}

const PatentIcon = () => (
  <>
    <path d="M7 3h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
    <path d="M14 3v4h4" />
    <path d="M9 11h6M9 14.5h4" />
    <circle cx="15.5" cy="18" r="1.4" />
  </>
);

const GraduationIcon = () => (
  <>
    <path d="m2.5 9 9.5-4.5L21.5 9 12 13.5 2.5 9Z" />
    <path d="M6.5 11v4.5c0 1.4 2.5 3 5.5 3s5.5-1.6 5.5-3V11" />
    <path d="M21.5 9v5" />
  </>
);

const CertificateIcon = () => (
  <>
    <rect x="3" y="4" width="18" height="12" rx="1.5" />
    <path d="M7 8.5h7M7 11.5h4" />
    <circle cx="16.5" cy="15.5" r="2.5" />
    <path d="m15.2 17.6-.7 3.4 2-1 2 1-.7-3.4" />
  </>
);

const cardClass = "rounded-2xl border border-[#E8E0D5] bg-[#FFFDFA] p-6 shadow-[0_1px_0_rgba(31,32,36,0.03)] sm:p-7";

// "2019.03 ~ 2026.02"처럼 적힌 기간을 시작·끝으로 나눈다
function splitPeriod(period: string) {
  const [start, end] = period.split("~").map((part) => part.trim());
  return { start, end };
}

/**
 * 학력·자격·특허 카드 묶음
 *
 * 신입에게 가장 강한 근거인 특허를 왼쪽 넓은 카드로 두고, 학력과 자격을 오른쪽에 작은 카드로 쌓는다.
 * AI 활용 범위는 성격이 달라 맨 아래 메모로 뺀다.
 */
export function CredentialsGrid({ education, certifications, patents, aiUsage }: CredentialsGridProps) {
  return (
    <>
      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-5">
        {/* 특허: 넓은 강조 카드 */}
        <article className={`${cardClass} relative flex flex-col overflow-hidden md:col-span-3 md:p-8`}>
          {/* 종이 질감처럼 옅은 점 무늬를 오른쪽 위에만 깐다 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 -right-6 h-44 w-44 rounded-full opacity-70 [background-image:radial-gradient(#EADFCF_1.2px,transparent_1.2px)] [background-size:12px_12px]"
          />
          <div className="relative flex items-center gap-3">
            <IconTile tone="clay">
              <PatentIcon />
            </IconTile>
            <h3 className="text-[15px] font-bold text-[#1F2024]">특허</h3>
          </div>

          <ul className="relative mt-6 flex flex-1 flex-col gap-8">
            {patents.map((patent) => {
              const project = patent.project ? getProject(patent.project) : undefined;
              const icon = patent.project ? projectIcons[patent.project] : undefined;
              return (
                <li key={patent.number} className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <p className="max-w-[30ch] break-keep text-balance text-[21px] leading-[1.45] font-bold tracking-[-0.02em] text-[#1F2024] sm:text-[23px]">
                      {patent.title}
                    </p>
                    {/* 도장처럼 기울인 상태 표시 */}
                    <span className="mt-1 flex h-14 w-14 shrink-0 -rotate-12 items-center justify-center rounded-full border-2 border-[#C0623A] text-[15px] font-extrabold tracking-[0.08em] text-[#C0623A] sm:h-16 sm:w-16 sm:text-[16px]">
                      {patent.status}
                    </span>
                  </div>
                  <p className="mt-3 mb-6 text-[14px] text-[#5A5753] tabular-nums">
                    출원번호 <span className="mark-highlight">{patent.number}</span>
                  </p>

                  {project && (
                    <Link
                      href={`/projects/${project.slug}`}
                      className="group mt-auto flex items-center gap-3 rounded-xl border border-[#EAE3D8] bg-[#F9F5EF] px-4 py-3 transition-colors hover:border-[#D9CFC2] hover:bg-[#F4EFE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2458D3]"
                    >
                      {icon && (
                        <Image src={icon.src} alt="" width={icon.width} height={icon.height} className="h-6 w-auto shrink-0" />
                      )}
                      <span className="min-w-0 flex-1">
                        <span className="block text-[12.5px] text-[#6B6762]">이 특허가 나온 프로젝트</span>
                        <span className="block break-keep text-[14.5px] leading-[1.5] font-semibold text-[#1F2024]">
                          {project.title} · {project.oneLiner}
                        </span>
                      </span>
                      <span className="shrink-0 text-[14px] font-semibold text-[#2458D3]" aria-hidden="true">
                        <span className="inline-block motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5">→</span>
                      </span>
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </article>

        <div className="grid grid-cols-1 gap-5 md:col-span-2">
          {/* 학력: 재학 기간을 막대로 */}
          <article className={cardClass}>
            <div className="flex items-center gap-3">
              <IconTile tone="cobalt">
                <GraduationIcon />
              </IconTile>
              <h3 className="text-[15px] font-bold text-[#1F2024]">학력</h3>
            </div>
            <ul className="mt-5 space-y-6">
              {education.map((edu) => {
                const { start, end } = splitPeriod(edu.period);
                return (
                  <li key={`${edu.school}-${edu.period}`}>
                    <p className="text-[19px] font-bold tracking-[-0.02em] text-[#1F2024]">{edu.school}</p>
                    <p className="mt-0.5 text-[15px] font-medium text-[#3D3A37]">{edu.major}</p>
                    <div className="mt-4" aria-label={`재학 기간 ${edu.period}${edu.status ? `, ${edu.status}` : ""}`} role="img">
                      <div className="relative h-1.5 rounded-full bg-[#E9E1D6]">
                        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#9DB6EE] to-[#2458D3]" />
                        <span className="absolute top-1/2 left-0 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-[#9DB6EE] bg-white" />
                        <span className="absolute top-1/2 right-0 h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-[#2458D3] bg-white" />
                      </div>
                      <div className="mt-2 flex justify-between text-[13px] text-[#6B6762] tabular-nums" aria-hidden="true">
                        <span>{start}</span>
                        <span className="font-semibold text-[#1F2024]">{edu.status ? `${end} ${edu.status}` : end}</span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </article>

          {/* 자격 */}
          <article className={cardClass}>
            <div className="flex items-center gap-3">
              <IconTile tone="honey">
                <CertificateIcon />
              </IconTile>
              <h3 className="text-[15px] font-bold text-[#1F2024]">자격</h3>
            </div>
            <ul className="mt-5 space-y-3">
              {certifications.map((cert) => (
                <li key={`${cert.name}-${cert.acquiredAt}`} className="flex items-baseline justify-between gap-3">
                  <span className="text-[17px] font-bold tracking-[-0.015em] text-[#1F2024]">{cert.name}</span>
                  <span className="shrink-0 rounded-md bg-[#F4EFE8] px-2 py-0.5 text-[13px] font-medium text-[#5A5753] tabular-nums">
                    {cert.acquiredAt} 취득
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>

      {/* AI 활용 범위: 성격이 다른 정보라 아래 메모로 */}
      <p className="mt-6 flex items-start gap-2 break-keep text-[13.5px] leading-[1.6] text-[#6B6762]">
        <span className="mt-[1px] shrink-0 rounded bg-[#EAE3D8] px-1.5 py-px text-[11.5px] font-semibold text-[#5A5753]">AI 활용</span>
        <span>{aiUsage}</span>
      </p>
    </>
  );
}
