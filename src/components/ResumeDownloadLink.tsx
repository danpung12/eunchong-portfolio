interface ResumeDownloadLinkProps {
  href: string;
  variant?: "light" | "dark";
}

// 포트폴리오 PDF를 다운로드 링크로 제공한다
export function ResumeDownloadLink({ href, variant = "light" }: ResumeDownloadLinkProps) {
  const baseClass =
    "inline-flex items-center justify-center gap-2 rounded-[10px] px-4 py-2.5 text-sm font-semibold transition-colors";
  const variantClass =
    variant === "dark"
      ? "border border-[#3A3C44] bg-[#2A2C32] text-[#F7F4EF] hover:border-[#555864] hover:bg-[#33363E]"
      : "border border-[#DED6CA] bg-white text-[#1F2024] hover:border-[#C8BEB0] hover:bg-[#F9F6F1]";

  return (
    <a href={href} download="이은총_풀스택_포트폴리오.pdf" className={`${baseClass} ${variantClass}`}>
      <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4 shrink-0 opacity-75" aria-hidden="true">
        <path
          d="M8 2.5V10M8 10L5.25 7.25M8 10L10.75 7.25"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3 11.5V12.5C3 13.05 3.45 13.5 4 13.5H12C12.55 13.5 13 13.05 13 12.5V11.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>이력서 다운</span>
    </a>
  );
}
