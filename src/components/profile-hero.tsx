import { profile } from "@/data/profile";

// 리드 문장에서 형광펜을 그을 구절. 은총님이 내세운 태도("측정 범위와 함께")라 첫 화면의 강조로 쓴다
const LEAD_MARK = "측정 범위와 함께";

// "예약·결제"처럼 가운뎃점으로 묶인 말이 좁은 화면에서 "예약·" / "결제"로 갈라지지 않게
// 가운뎃점 앞뒤에 줄바꿈 방지 문자(U+2060)를 넣는다. 화면 표시만 바꾸고 데이터는 그대로 둔다
function keepMiddleDot(text: string) {
  return text.replace(/·/g, "⁠·⁠");
}

// 표시용 주소: 프로토콜과 끝 슬래시를 떼어 짧게 보여 준다
function displayUrl(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

// 리드 한 문장을 그리되, 강조 구절이 들어 있으면 그 부분만 형광펜으로 감싼다.
// 리드는 아직 확정 전(leadIsDraft)이라 문구가 바뀌어 구절이 사라져도 문장은 그대로 보이게 한다
function LeadSentence({ text }: { text: string }) {
  const at = text.indexOf(LEAD_MARK);
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <strong className="marker marker-draw">{LEAD_MARK}</strong>
      {text.slice(at + LEAD_MARK.length)}
    </>
  );
}

// 상단 프로필: 역할 → 이름 → 두 줄 h1 → 리드 → 버튼 두 개 → 연락처·채널 (태성의 순서, 사진 없이)
export function ProfileHero() {
  return (
    <section aria-labelledby="hero-title" className="page-wrap pt-16 pb-20 sm:pt-24 sm:pb-28">
      <p className="inline-flex rounded-full bg-pen-tint px-3.5 py-1 text-[14px] leading-6 font-bold text-pen">
        {profile.role}
      </p>
      <p className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 leading-[1.4]">
        <span className="text-[20px] font-bold">{profile.name}</span>
        <span className="text-[16px] font-medium text-graphite">{profile.roleDetail}</span>
      </p>

      <h1
        id="hero-title"
        className="mt-4 text-[clamp(2.125rem,1.05rem+4.5vw,4.5rem)] leading-[1.18] font-extrabold tracking-[-0.035em]"
      >
        {profile.headline.map((line) => (
          <span key={line} className="block">
            {keepMiddleDot(line)}
          </span>
        ))}
      </h1>

      <p className="mt-7 max-w-[42em] text-[clamp(1.0625rem,1rem+0.3vw,1.25rem)] leading-[1.75] text-graphite sm:mt-9">
        {profile.lead.map((sentence) => (
          <span key={sentence} className="sm:block">
            <LeadSentence text={sentence} />{" "}
          </span>
        ))}
      </p>

      <div className="mt-9 flex flex-wrap gap-3">
        <a href="#projects" className="btn btn-ink">
          프로젝트 보기
        </a>
        <a href={`mailto:${profile.email}`} className="btn btn-line">
          이메일 보내기
        </a>
      </div>

      <div className="mt-14 grid max-w-[46rem] gap-x-14 gap-y-8 sm:grid-cols-2">
        <div>
          <p className="text-[15px] font-bold text-pen">연락처.</p>
          <dl className="mt-3 grid grid-cols-[4.5rem_minmax(0,1fr)] gap-y-2.5 text-[16px] leading-[1.5]">
            <dt className="text-graphite">이메일</dt>
            <dd>
              <a href={`mailto:${profile.email}`} className="font-medium [overflow-wrap:anywhere] hover:underline">
                {profile.email}
              </a>
            </dd>
          </dl>
        </div>
        <div>
          <p className="text-[15px] font-bold text-pen">채널.</p>
          <dl className="mt-3 grid grid-cols-[4.5rem_minmax(0,1fr)] gap-y-2.5 text-[16px] leading-[1.5]">
            {profile.links.map((link) => (
              <div key={link.url} className="contents">
                <dt className="text-graphite">{link.label}</dt>
                <dd>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium [overflow-wrap:anywhere] hover:underline"
                  >
                    {displayUrl(link.url)}
                    <span className="sr-only"> (새 창)</span>
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
