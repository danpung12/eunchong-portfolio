// 상세 페이지 전용 경량 아이콘. 모두 장식이므로 aria-hidden으로 두고 의미는 옆 글자가 맡는다

/** 새 탭으로 여는 외부 링크 표시(대각선 화살표) */
export function ExternalArrowIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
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

/** 목록으로 돌아가기·이전 항목용 왼쪽 꺾쇠 */
export function ArrowLeftIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path
        d="M10.5 3.5L6 8L10.5 12.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** 다음 항목용 오른쪽 꺾쇠 */
export function ArrowRightIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path
        d="M5.5 3.5L10 8L5.5 12.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** 캡처 확대 보기 표시 */
export function ExpandIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path
        d="M9.5 2.5H13.5V6.5M6.5 13.5H2.5V9.5M13.5 2.5L9 7M2.5 13.5L7 9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** 확대 보기 닫기 */
export function CloseIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/** 사례의 문제·원인·조치·결과 칸 이름 옆 아이콘 */
export function CaseFieldIcon({ kind, className = "h-4 w-4" }: { kind: "problem" | "cause" | "action" | "result"; className?: string }) {
  const stroke = { stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      {kind === "problem" && (
        <>
          <path d="M8 2.5L14 13H2L8 2.5Z" {...stroke} />
          <path d="M8 6.6V9.2M8 11.2V11.3" {...stroke} />
        </>
      )}
      {kind === "cause" && (
        <>
          <circle cx="7" cy="7" r="4.25" {...stroke} />
          <path d="M10.2 10.2L13.5 13.5" {...stroke} />
        </>
      )}
      {kind === "action" && (
        <path
          d="M10.6 2.7a3 3 0 0 0-3.9 3.9L2.8 10.5a1.2 1.2 0 0 0 1.7 1.7l3.9-3.9a3 3 0 0 0 3.9-3.9l-1.8 1.8-1.5-.2-.2-1.5 1.8-1.8Z"
          {...stroke}
        />
      )}
      {kind === "result" && (
        <>
          <circle cx="8" cy="8" r="5.75" {...stroke} />
          <path d="M5.5 8.2L7.2 9.9L10.6 6.4" {...stroke} />
        </>
      )}
    </svg>
  );
}
