import type { ReactNode } from "react";
import { profile } from "@/data/profile";
import { getProject } from "@/lib/projects";
import { DoodleBulb, DoodleCap, DoodleCertificate } from "./icons";
import { SectionHeading } from "./section-heading";

// 그룹 하나: 손그림 아이콘 + 굵은 소제목 + 내용 (도희식 학력·자격 표기)
function Group({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div>
      <div className="flex items-center gap-3">
        {icon}
        <h3 className="text-[20px] leading-[1.4] font-bold tracking-[-0.015em]">{title}</h3>
      </div>
      <div className="mt-4 text-[17px] leading-[1.7]">{children}</div>
    </div>
  );
}

// 학력·자격·특허 구역. 학교는 이름을 소제목으로, 자격은 "이름 (취득 연월)" 목록으로, 특허는 명칭과 출원번호로 보여 준다
export function Credentials() {
  return (
    <section id="credentials" aria-labelledby="credentials-heading" className="bg-band">
      <div className="page-wrap py-20 sm:py-28">
        <SectionHeading id="credentials-heading" title="학력 및 자격." />
        <div className="mt-12 grid gap-x-12 gap-y-11 md:grid-cols-2 md:gap-y-14 lg:grid-cols-[1fr_0.9fr_1.5fr]">
          {profile.education.map((item) => (
            <Group key={item.school} icon={<DoodleCap />} title={item.school}>
              <p className="text-graphite tabular-nums">{item.period}</p>
              <p className="text-graphite">{item.major}</p>
            </Group>
          ))}

          <Group icon={<DoodleCertificate />} title="자격">
            <ul className="list-disc space-y-1 pl-5 marker:text-graphite">
              {profile.certifications.map((cert) => (
                <li key={cert.name}>
                  {cert.name} <span className="text-graphite tabular-nums">({cert.acquiredAt})</span>
                </li>
              ))}
            </ul>
          </Group>

          <Group icon={<DoodleBulb />} title="특허">
            <ul className="list-disc space-y-4 pl-5 marker:text-graphite">
              {profile.patents.map((patent) => {
                const related = patent.project ? getProject(patent.project) : undefined;
                return (
                  <li key={patent.number}>
                    <p>{patent.title}</p>
                    <p className="mt-1 text-graphite tabular-nums">
                      {patent.status} {patent.number}
                    </p>
                    {related ? (
                      <p className="mt-1 text-graphite">
                        관련 프로젝트{" "}
                        <a href={`#${related.slug}`} className="text-link">
                          {related.title}
                        </a>
                      </p>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </Group>
        </div>
      </div>
    </section>
  );
}
