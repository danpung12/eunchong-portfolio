import type { AnchorHTMLAttributes, ReactNode } from "react";

type ExternalLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "target" | "rel"> & {
  href: string;
  children: ReactNode;
};

// 외부 링크: 새 탭으로 열고 ↗ 표시를 붙이며, 스크린리더에는 "(새 탭)"을 함께 읽힌다(DESIGN.md 8절)
export function ExternalLink({ href, children, ...rest }: ExternalLinkProps) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
      <span aria-hidden="true">↗</span>
      <span className="sr-only"> (새 탭)</span>
    </a>
  );
}
