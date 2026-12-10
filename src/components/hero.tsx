import { Fragment } from "react";
import type { SiteProfile } from "@/data/types";
import { ExternalLink } from "./external-link";
import { buttonPrimary, buttonSecondary, textLink } from "./styles";
import { keepTogether } from "./keep-together";

// 홈 첫 화면: 직무 라벨, h1 두 줄, 리드, 대표 프로젝트 CTA와 공통 링크. 사진·성과 카드 줄은 넣지 않는다(DESIGN.md 5.1절)
export function Hero({ profile }: { profile: SiteProfile }) {
  return (
    <section aria-labelledby="hero-title" className="site-container pt-14 pb-4 sm:pt-20 lg:pt-32 lg:pb-8">
      <p className="text-label text-muted">
        {profile.name} · {profile.role} ({profile.roleDetail})
      </p>

      {/* headline 배열 한 칸이 데스크톱 한 줄이다. 좁은 화면에서는 이어 붙여 자연스럽게 줄바꿈한다 */}
      <h1 id="hero-title" className="mt-5 text-display">
        {profile.headline.map((line, index) => (
          <Fragment key={line}>
            {index > 0 && " "}
            <span className="sm:block">
              <KeepWords text={line} />
            </span>
          </Fragment>
        ))}
      </h1>

      {/* leadIsDraft여도 리드 문장은 그대로 보여 준다. 문장 하나가 sm 이상에서 한 줄을 차지한다 */}
      <p className="mt-6 max-w-lead text-lead text-muted">
        {profile.lead.map((sentence, index) => (
          <Fragment key={sentence}>
            {index > 0 && " "}
            <span className="sm:block">{keepTogether(sentence)}</span>
          </Fragment>
        ))}
      </p>

      <div className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-3">
        <a href="#projects" className={buttonPrimary}>
          대표 프로젝트 보기
        </a>
        {profile.resumePdf && (
          <ExternalLink href={profile.resumePdf.url} className={buttonSecondary}>
            포트폴리오 PDF
          </ExternalLink>
        )}
        <ul className="flex basis-full items-center gap-5 sm:basis-auto sm:pl-3">
          {profile.links.map((link) => (
            <li key={link.url}>
              <ExternalLink href={link.url} className={textLink}>
                {link.label}
              </ExternalLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// 어절(띄어쓰기 단위)을 줄바꿈 없이 묶는다. Chrome은 keep-all이어도 가운뎃점(·) 앞에서 줄을 바꿔
// 큰 제목이 "예약 / ·결제까지"처럼 끊기므로, h1에서는 띄어쓰기에서만 줄이 바뀌게 한다
function KeepWords({ text }: { text: string }) {
  return text.split(" ").map((word, index) => (
    <Fragment key={`${word}-${index}`}>
      {index > 0 && " "}
      <span className="whitespace-nowrap">{word}</span>
    </Fragment>
  ));
}
