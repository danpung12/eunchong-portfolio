import type { SiteProfile } from "@/data/types";
import { Section } from "./section";
import { keepTogether } from "./keep-together";

const rowClass = "grid gap-1 py-4 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:items-baseline sm:gap-6";
const termClass = "text-label leading-[1.7] text-muted";

// 홈 소개·기술 구역: 학력·자격증·AI 활용 범위와 분야별 기술 묶음. 숙련도 막대·퍼센트 없이 이름만 나열한다
export function AboutSection({ profile }: { profile: SiteProfile }) {
  return (
    <Section id="about" title="소개와 기술" muted>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <h3 className="text-block">소개</h3>
          <dl className="mt-3 divide-y divide-line-strong/60">
            <div className={rowClass}>
              <dt className={termClass}>학력</dt>
              <dd>{profile.education}</dd>
            </div>
            <div className={rowClass}>
              <dt className={termClass}>자격증</dt>
              <dd>{profile.certifications.join(", ")}</dd>
            </div>
            <div className={rowClass}>
              <dt className={termClass}>AI 활용</dt>
              <dd className="max-w-text">{keepTogether(profile.aiUsage)}</dd>
            </div>
          </dl>
        </div>

        <div>
          <h3 className="text-block">기술</h3>
          <dl className="mt-3 divide-y divide-line-strong/60">
            {profile.skills.map((skill) => (
              <div key={skill.group} className={rowClass}>
                <dt className={termClass}>{keepTogether(skill.group)}</dt>
                <dd>{skill.items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
