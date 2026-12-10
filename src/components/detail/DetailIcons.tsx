// 상세 페이지 전용 경량 아이콘과 검증 구역용 미니 마스코트 선화

/** 외부 링크용 대각선 화살표 아이콘 (홈과 동일한 시각 언어) */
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

/** 뒤로 가기(목록 이동)용 좌측 화살표 */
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

/** 다음 이동용 우측 화살표 */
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

/** 이미지 확대 보기 아이콘 */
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

/** 모달 닫기 아이콘 */
export function CloseIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M5 5L15 15M15 5L5 15"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * 검증 범위·기록 구역 제목 옆에 절제해 배치하는 선화 마스코트 아이콘.
 * 홈의 EducationMascotIcon과 동일한 선 두께(#3B2B26), 살구 볼터치(#F4B89B), 허니 포인트(#FCE2AE)를 따른다.
 */
export function DetailNoteMascotIcon({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* 귀 */}
      <circle cx="15" cy="13" r="4.8" fill="#FFFFFF" stroke="#3B2B26" strokeWidth="2.2" />
      <circle cx="15" cy="13" r="2.2" fill="#F8D2BE" />
      <circle cx="33" cy="13" r="4.8" fill="#FFFFFF" stroke="#3B2B26" strokeWidth="2.2" />
      <circle cx="33" cy="13" r="2.2" fill="#F8D2BE" />
      {/* 얼굴 */}
      <ellipse cx="24" cy="21.5" rx="12.8" ry="10.6" fill="#FFFFFF" stroke="#3B2B26" strokeWidth="2.2" />
      {/* 눈 */}
      <circle cx="19.3" cy="20.6" r="1.45" fill="#3B2B26" />
      <circle cx="28.7" cy="20.6" r="1.45" fill="#3B2B26" />
      {/* 볼 터치 */}
      <ellipse cx="14.6" cy="23.8" rx="2.1" ry="1.2" fill="#F4B89B" opacity="0.85" />
      <ellipse cx="33.4" cy="23.8" rx="2.1" ry="1.2" fill="#F4B89B" opacity="0.85" />
      {/* 작은 미소 */}
      <path d="M22 24.4C22.8 25.3 25.2 25.3 26 24.4" stroke="#3B2B26" strokeWidth="1.7" strokeLinecap="round" />
      {/* 체크리스트 메모판 */}
      <rect
        x="12"
        y="30.5"
        width="24"
        height="13.5"
        rx="3.5"
        fill="#FCE2AE"
        stroke="#3B2B26"
        strokeWidth="2.1"
      />
      <path
        d="M16.5 37.2L19 39.6L23.2 34.8"
        stroke="#2458D3"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M26.5 35.8H31.8M26.5 39.2H30.5" stroke="#3B2B26" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
