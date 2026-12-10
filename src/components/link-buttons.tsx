import type { ExternalLink as ExternalLinkData } from "@/data/types";
import { ExternalLink } from "./external-link";
import { buttonPrimarySmall, buttonSecondarySmall } from "./styles";

// 상세 상단 외부 링크 버튼 줄. 데이터에 있는 링크만 그리고(없는 링크는 버튼 자체가 없다), note는 버튼 옆 캡션으로 붙인다
export function LinkButtons({ links, className }: { links: ExternalLinkData[]; className?: string }) {
  if (links.length === 0) return null;

  return (
    <ul className={`flex flex-wrap items-center gap-3 ${className ?? ""}`}>
      {links.map((link, index) => {
        const noteId = link.note ? `link-note-${index}` : undefined;
        return (
          <li key={link.url} className="flex flex-wrap items-center gap-x-3 gap-y-1">
            {/* 첫 링크(서비스)만 채운 버튼으로 두고 나머지는 테두리 버튼 */}
            <ExternalLink
              href={link.url}
              aria-describedby={noteId}
              className={index === 0 ? buttonPrimarySmall : buttonSecondarySmall}
            >
              {link.label}
            </ExternalLink>
            {link.note && (
              <span id={noteId} className="text-caption text-muted">
                {link.note}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
