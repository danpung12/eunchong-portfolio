import type { ExternalLink } from "@/data/types";

interface LinkButtonsProps {
  links: ExternalLink[];
}

/**
 * 외부 링크 버튼 줄. 링크가 없으면 렌더링하지 않으며,
 * note(예: 첫 응답 지연 안내)가 있는 링크는 버튼 아래 캡션으로 함께 표시한다.
 */
export function LinkButtons({ links }: LinkButtonsProps) {
  if (links.length === 0) return null;

  const notedLinks = links.filter((link) => Boolean(link.note));

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center gap-2.5">
        {links.map((link) => {
          const isPrimary = link.type === "service";
          return (
            <a
              key={`${link.type}-${link.url}`}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={
                isPrimary
                  ? "inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-button bg-text px-4 text-[0.9375rem] font-semibold text-bg transition-opacity duration-150 hover:opacity-90"
                  : "inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-button border border-line-strong bg-surface px-4 text-[0.9375rem] font-semibold text-text transition-colors duration-150 hover:border-text hover:bg-bg"
              }
            >
              <span>{link.label}</span>
              <span aria-hidden="true">↗</span>
              <span className="sr-only"> (새 탭)</span>
            </a>
          );
        })}
      </div>

      {notedLinks.length > 0 ? (
        <div className="space-y-1">
          {notedLinks.map((link) => (
            <p
              key={`${link.url}-note`}
              className="text-[0.8125rem] leading-[1.6] text-muted md:text-[0.875rem]"
            >
              {link.label}: {link.note}
            </p>
          ))}
        </div>
      ) : null}
    </div>
  );
}
