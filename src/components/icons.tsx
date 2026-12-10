import type { ReactNode, SVGProps } from "react";

// 새 창으로 열리는 외부 링크 표시. 링크 글자 뒤에 붙고 스크린 리더에는 읽히지 않는다
export function ExternalIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="13"
      height="13"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M5 11 11 5M6 5h5v5" />
    </svg>
  );
}

// 손그림 아이콘의 공통 틀: 형광펜으로 먼저 찍은 노란 얼룩 위에 먹색 펜 선을 겹친다.
// 선 안쪽을 비워 두어 얼룩이 그림 사이로 비친다(도희의 소제목 옆 그림을 캐릭터 없이 옮긴 것)
function Doodle({ blob, children }: { blob: string; children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 48 48"
      width="52"
      height="52"
      fill="none"
      stroke="var(--color-ink)"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="shrink-0"
    >
      <path d={blob} fill="var(--color-marker)" stroke="none" />
      {children}
    </svg>
  );
}

// 학력 그룹 옆 학사모
export function DoodleCap() {
  return (
    <Doodle blob="M15 24c5-8 21-9 27-1 5 8-2 18-14 18-12 0-17-9-13-17z">
      <path d="M13 22.5v9c0 2.8 4.9 5 11 5s11-2.2 11-5v-9" />
      <path d="M4.5 18.5 24 10l19.5 8.5L24 27z" />
      <path d="M43.5 18.5v9.5" />
      <circle cx="43.5" cy="30.5" r="2" fill="var(--color-ink)" stroke="none" />
    </Doodle>
  );
}

// 자격 그룹 옆 리본 달린 자격증. 리본 원은 노랗게 칠해 아래 선을 가린다
export function DoodleCertificate() {
  return (
    <Doodle blob="M14 15c7-9 24-7 27 4 3 11-7 21-18 19-11-2-15-14-9-23z">
      <rect x="7" y="6" width="26" height="32" rx="3" />
      <path d="M13 14h14M13 20h14M13 26h7" />
      <path d="M30 38.5 28.5 45l4.5-2.4 4.5 2.4-1.5-6.5" />
      <circle cx="33" cy="33" r="6.5" fill="var(--color-marker)" />
    </Doodle>
  );
}

// 특허 그룹 옆 아이디어 전구
export function DoodleBulb() {
  return (
    <Doodle blob="M15 12c7-8 22-6 24 5 2 10-6 17-15 16-10-1-15-12-9-21z">
      <path d="M24 6.5c-7 0-12 5.1-12 11.6 0 4.2 2.1 7 4.2 9 1.4 1.3 2.1 2.8 2.1 4.6v2.2h11.4v-2.2c0-1.8.7-3.3 2.1-4.6 2.1-2 4.2-4.8 4.2-9 0-6.5-5-11.6-12-11.6z" />
      <path d="M19.5 39h9M21 43.5h6" />
      <path d="M20.5 22.5 24 26l3.5-3.5M24 26v7.5" />
      <path d="M40 6.5l-2.6 3.2M45 13l-3.8 1.2M8 6.5l2.6 3.2" />
    </Doodle>
  );
}
