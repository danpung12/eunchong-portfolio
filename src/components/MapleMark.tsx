interface MapleMarkProps {
  size?: number;
  className?: string;
}

/**
 * 닉네임 danpung12에서 착안한 오리지널 단풍 마크.
 * 헤더 이름 왼쪽(22px)과 파비콘(icon.svg)에만 사용한다.
 */
export function MapleMark({ size = 22, className = "" }: MapleMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={`shrink-0 text-maple ${className}`.trim()}
    >
      <g transform="translate(16 17)">
        <path d="M0 0C5.2-4.9 4.2-10.5 0-14C-4.2-10.5-5.2-4.9 0 0Z" />
        <path transform="rotate(62)" d="M0 0C4.6-4 3.7-8.6 0-11.5C-3.7-8.6-4.6-4 0 0Z" />
        <path transform="rotate(-62)" d="M0 0C4.6-4 3.7-8.6 0-11.5C-3.7-8.6-4.6-4 0 0Z" />
        <path transform="rotate(118)" d="M0 0C3.6-2.8 2.9-6 0-8C-2.9-6-3.6-2.8 0 0Z" />
        <path transform="rotate(-118)" d="M0 0C3.6-2.8 2.9-6 0-8C-2.9-6-3.6-2.8 0 0Z" />
        <circle r="2.8" />
        <path
          d="M0 1.5C0.4 5 1 8.5 1.8 11.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
