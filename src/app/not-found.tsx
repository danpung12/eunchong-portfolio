import Link from "next/link";
import { buttonPrimary, buttonSecondary } from "@/components/styles";

// 없는 주소 안내(DESIGN.md 8절): "찾는 프로젝트가 없어요" 문구와 홈·대표 프로젝트로 가는 링크
export default function NotFound() {
  return (
    <section aria-labelledby="not-found-title" className="site-container py-20 lg:py-32">
      <p className="text-label text-muted">404 · 없는 주소</p>
      <h1 id="not-found-title" className="mt-3 text-title">
        찾는 프로젝트가 없어요
      </h1>
      <p className="mt-4 max-w-lead text-lead text-muted">주소를 다시 확인하거나 아래 링크로 이동해 주세요.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className={buttonPrimary}>
          홈으로
        </Link>
        <Link href="/#projects" className={buttonSecondary}>
          대표 프로젝트 보기
        </Link>
      </div>
    </section>
  );
}
