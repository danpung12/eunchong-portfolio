import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-[1120px] flex-1 flex-col justify-center px-5 py-20 lg:px-6 lg:py-28">
      <p className="text-[0.875rem] font-semibold text-muted tabular-nums">404</p>
      <h1 className="mt-3 text-[clamp(2rem,1.4rem+2.4vw,3rem)] leading-[1.2] font-extrabold tracking-[-0.03em] text-text">
        찾는 프로젝트가 없어요
      </h1>
      <p className="mt-4 max-w-[36rem] text-[1rem] leading-[1.7] text-muted md:text-[1.0625rem]">
        주소가 바뀌었거나 없는 페이지입니다. 홈이나 대표 프로젝트 목록으로 이동해 주세요.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-[48px] items-center justify-center rounded-button bg-text px-5 text-[0.9375rem] font-semibold text-bg transition-opacity duration-150 hover:opacity-90"
        >
          홈으로
        </Link>
        <Link
          href="/#projects"
          className="inline-flex min-h-[48px] items-center justify-center rounded-button border border-line-strong bg-surface px-5 text-[0.9375rem] font-semibold text-text transition-colors duration-150 hover:border-text hover:bg-surface-muted"
        >
          대표 프로젝트 보기
        </Link>
      </div>
    </main>
  );
}
