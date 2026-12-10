import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="wrap missing-page">
      <h1>찾는 프로젝트가 없어요</h1>
      <div className="hero-actions">
        <Link className="primary-link" href="/">홈으로</Link>
        <Link className="outline-link" href="/#projects">대표 프로젝트 보기</Link>
      </div>
    </main>
  );
}
