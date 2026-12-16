import type { ProjectCase } from "@/data/types";
import { DetailSection } from "./DetailSection";
import { CaseFieldIcon, ExternalArrowIcon } from "./DetailIcons";
import { joinMiddleDots } from "./detailText";

interface NarrativeField {
  kind: "problem" | "cause" | "action" | "result";
  label: string;
  value: string;
}

// 원인·조치·결과 열 수. 데이터에 있는 항목 수만큼만 나눈다
const narrativeColumns = ["", "md:grid-cols-2", "md:grid-cols-3", "md:grid-cols-2 xl:grid-cols-4"];

// 칸 이름 옆 아이콘 원의 색. 문제(빨강)·원인(회색)·조치(주황)·결과(파랑)가 서로 다르게 보이도록 나눈다
const fieldIconTone: Record<NarrativeField["kind"], string> = {
  problem: "bg-[#FBE5E3] text-[#B93A2C]",
  cause: "bg-[#F1EBE3] text-[#5A5753]",
  action: "bg-[#FBE9D7] text-[#B85C12]",
  result: "bg-[#E6EDFB] text-[#2458D3]",
};

// 사례마다 붙는 앵커. 왼쪽 목차가 이 주소로 이동한다
const caseAnchor = (index: number) => `case-${index + 1}`;

function CaseArticle({ item, index }: { item: ProjectCase; index: number }) {
  const headingId = `case-${index + 1}-title`;
  const fields: NarrativeField[] = [
    ...(item.problem ? [{ kind: "problem" as const, label: "문제", value: item.problem }] : []),
    ...(item.cause ? [{ kind: "cause" as const, label: "원인", value: item.cause }] : []),
    ...(item.action ? [{ kind: "action" as const, label: "조치", value: item.action }] : []),
    ...(item.result ? [{ kind: "result" as const, label: item.resultLabel ?? "결과", value: item.result }] : []),
  ];
  const metrics = item.metrics ?? [];
  const steps = item.steps ?? [];

  return (
    // 사례 사이는 진한 먹색 선으로 끊고, 사례 안의 원인·조치 칸은 연한 선으로 나눈다
    <article id={caseAnchor(index)} aria-labelledby={headingId} className="scroll-mt-24 border-t-2 border-[#1F2024] pt-5 sm:pt-6">
      <p className="text-[14px] font-semibold text-[#6B6762] tabular-nums">사례 {index + 1}</p>
      <h3
        id={headingId}
        className="mt-1.5 max-w-[36rem] text-[24px] leading-[1.3] font-bold tracking-[-0.025em] text-balance text-[#1F2024] sm:text-[28px]"
      >
        {item.title}
      </h3>

      {/* 문제 → 원인 → 조치 → 결과를 나란히 둔다. 칸 사이는 선 대신 칸 이름 옆 아이콘으로 구분한다 */}
      {fields.length > 0 && (
        <dl className={`mt-7 grid grid-cols-1 gap-x-8 gap-y-6 ${narrativeColumns[fields.length - 1]}`}>
          {fields.map((field) => {
            const isResult = field.kind === "result";
            return (
              <div key={field.label}>
                <dt className="flex items-center gap-2 text-[14.5px] font-semibold text-[#1F2024]">
                  <span
                    className={`inline-flex size-7 shrink-0 items-center justify-center rounded-full ${
                      fieldIconTone[field.kind]
                    }`}
                  >
                    <CaseFieldIcon kind={field.kind} />
                  </span>
                  {field.label}
                </dt>
                <dd
                  className={`mt-2.5 max-w-[40rem] text-[15.5px] leading-[1.7] text-pretty tabular-nums ${
                    isResult ? "font-semibold text-[#1F2024]" : "text-[#45423E]"
                  }`}
                >
                  {joinMiddleDots(field.value)}
                </dd>
              </div>
            );
          })}
        </dl>
      )}

      {/* 비교 지표: 바뀐 값을 크게(사례 제목보다는 작게), 이전 값과 측정 범위를 바로 아래 작게 */}
      {metrics.length > 0 && (
        <div className="mt-10">
          <dl className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
            {metrics.map((metric) => (
              <div key={metric.label}>
                <dt className="text-[14px] font-semibold text-[#5A5753]">{metric.label}</dt>
                <dd className="mt-2 text-[30px] leading-[1.15] font-extrabold tracking-[-0.03em] text-[#1F2024] tabular-nums sm:text-[34px]">
                  <span className="sr-only">변경 후 </span>
                  {metric.after}
                </dd>
                <dd className="mt-2 text-[14.5px] text-[#6B6762] tabular-nums">변경 전 {metric.before}</dd>
                {metric.note && (
                  <dd className="mt-1 text-[13.5px] leading-[1.55] text-pretty text-[#6B6762]">{metric.note}</dd>
                )}
              </div>
            ))}
          </dl>
          {item.scopeNote && (
            <p className="mt-5 text-[13.5px] leading-[1.6] text-pretty text-[#6B6762] tabular-nums">
              측정 범위: {item.scopeNote}
            </p>
          )}
        </div>
      )}

      {metrics.length === 0 && item.scopeNote && (
        <p className="mt-5 text-[13.5px] leading-[1.6] text-pretty text-[#6B6762] tabular-nums">
          측정 범위: {item.scopeNote}
        </p>
      )}

      {/* 처리 단계: 순서가 있으므로 번호를 붙인 목록. 단계 이름과 설명을 한 줄에 맞춘다 */}
      {steps.length > 0 && (
        <ol className="mt-9">
          {steps.map((step, stepIndex) => (
            <li
              key={step.title}
              className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-3 gap-y-1 py-3 first:pt-0 sm:grid-cols-[1.75rem_10rem_minmax(0,1fr)] sm:gap-x-4"
            >
              <span className="text-[15px] leading-[1.65] font-bold text-[#1F2024] tabular-nums">{stepIndex + 1}</span>
              <p className="text-[15.5px] leading-[1.65] font-semibold text-pretty text-[#1F2024]">{joinMiddleDots(step.title)}</p>
              {step.body && (
                <p className="col-start-2 text-[15px] leading-[1.65] text-pretty text-[#5A5753] tabular-nums sm:col-start-3">
                  {joinMiddleDots(step.body)}
                </p>
              )}
            </li>
          ))}
        </ol>
      )}

      {item.evidenceLinks.length > 0 && (
        <p className="mt-8 flex flex-wrap items-baseline gap-x-5 gap-y-2 text-[14.5px]">
          <span className="text-[13.5px] font-medium text-[#6B6762]">근거</span>
          {item.evidenceLinks.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#1F2024] underline decoration-[#CFC4B5] underline-offset-[5px] transition-colors hover:text-[#2458D3] hover:decoration-[#2458D3]"
            >
              {link.label}
              <span className="sr-only"> (새 탭)</span>
              <ExternalArrowIcon className="h-3.5 w-3.5 opacity-70" />
            </a>
          ))}
        </p>
      )}
    </article>
  );
}

export function ProjectCasesSection({ cases }: { cases: ProjectCase[] }) {
  if (cases.length === 0) return null;

  return (
    <DetailSection
      id="cases"
      title="문제 해결과 구현"
      description="부딪힌 문제와 직접 구현한 부분을 근거 링크와 함께 정리했습니다."
      aside={
        // 사례가 몇 개이고 각각 무엇인지 먼저 보여 주는 목차
        <nav aria-label="사례 목록">
          <ol className="border-t border-[#DDD3C6]">
            {cases.map((item, index) => (
              <li key={item.title} className="border-b border-[#DDD3C6]">
                <a
                  href={`#${caseAnchor(index)}`}
                  className="grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-2 py-2.5 text-[14px] leading-[1.5] font-medium text-pretty text-[#45423E] transition-colors hover:text-[#1F2024]"
                >
                  <span className="font-semibold text-[#9A8F80] tabular-nums">{index + 1}</span>
                  <span>{item.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      }
    >
      <div className="space-y-16 sm:space-y-20">
        {cases.map((item, index) => (
          <CaseArticle key={item.title} item={item} index={index} />
        ))}
      </div>
    </DetailSection>
  );
}
