import Link from "next/link";

// 없는 주소 안내. 디자인 시안 브랜치에서 DESIGN.md 8절 기준으로 다듬는다
export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-24">
      <h1 className="text-2xl font-bold">찾는 프로젝트가 없어요</h1>
      <p className="mt-4">
        <Link href="/">홈으로</Link>
      </p>
    </main>
  );
}
