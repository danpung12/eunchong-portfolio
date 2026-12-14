import { ExternalArrowIcon } from "./detail/DetailIcons";

interface PortfolioPdfLinkProps {
  href: string;
  variant?: "light" | "dark";
}

export function PortfolioPdfLink({ href, variant = "light" }: PortfolioPdfLinkProps) {
  const baseClass =
    "inline-flex items-center justify-center gap-2 rounded-[10px] px-4 py-2.5 text-sm font-semibold transition-colors";
  const variantClass =
    variant === "dark"
      ? "border border-[#3A3C44] bg-[#2A2C32] text-[#F7F4EF] hover:border-[#555864] hover:bg-[#33363E]"
      : "border border-[#DED6CA] bg-white text-[#1F2024] hover:border-[#C8BEB0] hover:bg-[#F9F6F1]";

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${baseClass} ${variantClass}`}>
      <span>포트폴리오 PDF 보기</span>
      <ExternalArrowIcon />
      <span className="sr-only"> (새 탭)</span>
    </a>
  );
}
