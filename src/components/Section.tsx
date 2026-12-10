import type { ReactNode } from "react";

interface SectionProps {
  id?: string;
  title?: string;
  muted?: boolean;
  topBorder?: boolean;
  children: ReactNode;
  className?: string;
}

export function Section({
  id,
  title,
  muted = false,
  topBorder = false,
  children,
  className = "",
}: SectionProps) {
  const surfaceClass = muted
    ? "border-y border-line bg-surface-muted"
    : topBorder
      ? "border-t border-line bg-bg"
      : "bg-bg";

  return (
    <section
      id={id}
      className={`${surfaceClass} scroll-mt-6 py-16 lg:py-24 ${className}`.trim()}
    >
      <div className="mx-auto w-full max-w-[1120px] px-5 lg:px-6">
        {title ? (
          <h2 className="mb-8 text-[1.75rem] leading-[1.3] font-bold tracking-[-0.02em] text-text lg:mb-10 lg:text-[2.125rem]">
            {title}
          </h2>
        ) : null}
        {children}
      </div>
    </section>
  );
}
