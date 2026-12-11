import type { ReactNode } from "react";

interface DetailSectionProps {
  id: string;
  title: string;
  description?: string;
  /** linen: 리넨 띠 위에 놓는 구역 */
  tone?: "paper" | "linen";
  /**
   * default: 보통 구역
   * follow: 바로 위 구역(화면 무대)과 같은 바탕에서 이어지는 구역이라 윗 여백을 줄인다
   * quiet: 각주처럼 작게 보여 주는 구역. 제목이 작고, 위 구역과는 가는 선으로만 나눈다
   */
  variant?: "default" | "follow" | "quiet";
  /** 넓은 화면에서만 제목 아래에 붙여 보여 줄 내용(예: 구역 안 목차) */
  aside?: ReactNode;
  children: ReactNode;
}

const paddingByVariant = {
  default: "py-16 sm:py-24",
  follow: "pb-16 sm:pb-24",
  quiet: "pb-14 sm:pb-16",
};

// 본문 구역 틀: 넓은 화면에서는 제목을 왼쪽 열에 두고 스크롤하는 동안 붙여 둔다. 좁은 화면에서는 제목이 위에 온다
export function DetailSection({
  id,
  title,
  description,
  tone = "paper",
  variant = "default",
  aside,
  children,
}: DetailSectionProps) {
  const headingId = `${id}-heading`;
  const isQuiet = variant === "quiet";

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`scroll-mt-20 ${tone === "linen" ? "bg-[#F4EFE8]" : "bg-[#FCFAF7]"} ${paddingByVariant[variant]}`}
    >
      <div className="mx-auto w-full max-w-[1080px] px-5 sm:px-6">
        <div
          className={`lg:grid lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-x-16 ${
            isQuiet ? "border-t border-[#E4DCD1] pt-8 sm:pt-10" : ""
          }`}
        >
          <header className="lg:sticky lg:top-24 lg:self-start">
            <h2
              id={headingId}
              className={
                isQuiet
                  ? "text-[18px] leading-[1.35] font-bold tracking-[-0.015em] text-balance text-[#1F2024]"
                  : "text-[26px] leading-[1.25] font-bold tracking-[-0.025em] text-balance text-[#2458D3] sm:text-[28px]"
              }
            >
              {title}
            </h2>
            {description && (
              <p className="mt-2.5 max-w-[34rem] text-[14.5px] leading-[1.6] text-pretty text-[#5A5753]">
                {description}
              </p>
            )}
            {aside && <div className="mt-8 hidden lg:block">{aside}</div>}
          </header>
          <div className={`min-w-0 ${isQuiet ? "mt-6" : "mt-9"} lg:mt-0`}>{children}</div>
        </div>
      </div>
    </section>
  );
}
