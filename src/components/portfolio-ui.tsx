import Image from "next/image";
import type { Evidence, ExternalLink, ScreenImage } from "@/data/types";

export function Arrow({ direction = "right" }: { direction?: "right" | "left" | "down" | "out" }) {
  return (
    <svg className={`arrow arrow-${direction}`} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3.5 10h12M10 4.5l5.5 5.5-5.5 5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function OutLink({ link, className = "" }: { link: ExternalLink; className?: string }) {
  return (
    <a className={`out-link ${className}`} href={link.url} target="_blank" rel="noopener noreferrer">
      {link.label}<Arrow direction="out" />
      {!link.label.includes("새 탭") && <span className="sr-only"> (새 탭)</span>}
    </a>
  );
}

export function LinkList({ links }: { links: ExternalLink[] }) {
  return (
    <ul className="link-list">
      {links.map((link) => (
        <li key={link.url}>
          <OutLink link={link} className="outline-link" />
          {link.note && <p className="caption">{link.note}</p>}
        </li>
      ))}
    </ul>
  );
}

// 대표 결과를 인용하는 모든 위치에서 측정 조건을 함께 표시한다.
export function EvidenceNote({ evidence }: { evidence: Evidence }) {
  return (
    <div className="evidence">
      <p>{evidence.lead.trimEnd()} <strong className="highlight">{evidence.highlight}</strong>{evidence.tail}</p>
      <p className="caption">{evidence.caveat}</p>
    </div>
  );
}

export function Capture({ screen, sizes }: { screen: ScreenImage; sizes: string }) {
  return <Image className="capture" src={screen.src} alt={screen.alt} width={screen.width} height={screen.height} sizes={sizes} />;
}
