"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { projectTints } from "@/components/projects/projectTints";
import type { ProjectSlug, ScreenImage } from "@/data/types";
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon, ExpandIcon } from "./DetailIcons";

interface ProjectScreensProps {
  slug: ProjectSlug;
  projectTitle: string;
  screens: ScreenImage[];
}

// 캡처 위에 얹는 확대 안내. 버튼 이름에 함께 읽히도록 글자는 지우지 않는다.
// compact: 좁은 화면의 2열 휴대폰 틀에서는 글자를 화면에서만 숨기고 아이콘만 보인다
function ZoomHint({ compact = false }: { compact?: boolean }) {
  return (
    <span
      className={`absolute inline-flex items-center gap-1 rounded-full bg-white/92 py-1 text-[12px] font-semibold text-[#1F2024] shadow-[0_2px_8px_rgba(31,32,36,0.12)] ring-1 ring-black/5 ${
        compact ? "right-2 bottom-2 px-1.5 sm:right-3 sm:bottom-3 sm:px-2.5" : "right-3 bottom-3 px-2.5"
      }`}
    >
      <ExpandIcon className="h-3 w-3" />
      <span className={compact ? "max-sm:sr-only" : undefined}>크게 보기</span>
    </span>
  );
}

// 캡션은 "제목 · 설명 · 설명" 형식이다. 제목은 시연 데이터 표시와 한 줄에, 설명은 다음 줄에 둔다.
// 낱말 중간에서 끊기지 않게 keep-all을 쓰고, 가운뎃점 앞은 줄바꿈 없는 공백으로 이어 점이 줄 맨 앞에 오지 않게 한다
function Caption({ screen }: { screen: ScreenImage }) {
  if (!screen.caption && !screen.isDemoData) return null;
  const [title, ...details] = (screen.caption ?? "").split(" · ");
  return (
    <figcaption className="mt-3 text-[13.5px] leading-[1.55] break-keep text-[#1F2024]">
      <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {screen.isDemoData && (
          <span className="rounded-full bg-white/75 px-2 py-0.5 text-[11.5px] font-semibold text-[#3B3A38] ring-1 ring-black/5">
            시연 데이터
          </span>
        )}
        {title && <span className="font-semibold">{title}</span>}
      </span>
      {details.length > 0 && (
        <span className="mt-1 block text-pretty text-[#3B3A38]">{details.join(" · ")}</span>
      )}
    </figcaption>
  );
}

// 홈 카드와 같은 프로젝트 색 패널(점 무늬) 위에 데스크톱은 브라우저 틀, 모바일은 휴대폰 틀로 올린다
export function ProjectScreens({ slug, projectTitle, screens }: ProjectScreensProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const lastTriggerRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const isOpen = activeIndex !== null;

  // 확대 보기가 열려 있는 동안 뒤 페이지가 스크롤되지 않게 한다
  useEffect(() => {
    if (!isOpen) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [isOpen]);

  if (screens.length === 0) return null;

  const tint = projectTints[slug];
  const indexed = screens.map((screen, index) => ({ screen, index }));
  const desktopScreens = indexed.filter((item) => item.screen.viewport === "desktop");
  const mobileScreens = indexed.filter((item) => item.screen.viewport === "mobile");
  // 휴대폰 화면이 많으면(앱 프로젝트) 옆 열 대신 아래에 3열로 깐다. 휴대폰 화면만 있을 때도 같다
  const phoneGrid = desktopScreens.length === 0 || mobileScreens.length > 2;
  // 그때 데스크톱 화면이 여러 장이면 위 줄에 두 장씩 나란히 놓는다
  const desktopSideBySide = phoneGrid && desktopScreens.length > 1;
  const activeScreen = activeIndex !== null ? screens[activeIndex] : null;

  function openAt(index: number) {
    lastTriggerRef.current = index;
    setActiveIndex(index);
    dialogRef.current?.showModal();
    closeButtonRef.current?.focus();
  }

  function closeDialog() {
    dialogRef.current?.close();
  }

  // Esc·닫기 버튼·바깥 클릭 모두 dialog의 close 이벤트로 모인다. 닫히면 누른 캡처로 초점을 돌려준다
  function handleClose() {
    setActiveIndex(null);
    const triggerIndex = lastTriggerRef.current;
    if (triggerIndex !== null) {
      window.requestAnimationFrame(() => triggerRefs.current[triggerIndex]?.focus());
    }
  }

  function step(delta: number) {
    setActiveIndex((current) => (current === null ? null : (current + delta + screens.length) % screens.length));
  }

  return (
    <section aria-labelledby="screens-heading" className="pb-16 sm:pb-20">
      <h2 id="screens-heading" className="sr-only">
        서비스 화면
      </h2>
      <div className="mx-auto w-full max-w-[1080px] px-5 sm:px-6">
        <div
          className="relative overflow-hidden rounded-[20px] px-5 pt-7 pb-6 sm:rounded-[24px] sm:px-9 sm:pt-11 sm:pb-8 lg:px-14 lg:pt-14 lg:pb-10"
          style={{ backgroundImage: `linear-gradient(135deg, ${tint.from} 0%, ${tint.to} 100%)` }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-50 [background-image:radial-gradient(#ffffff_1px,transparent_1px)] [background-size:18px_18px]"
          />
          <div aria-hidden="true" className="absolute -top-1/3 -right-1/4 size-[70%] rounded-full bg-white/25 blur-3xl" />

          {/* 데스크톱 화면이 여러 장이면 모바일 화면을 세로 가운데에 두어 한쪽이 비어 보이지 않게 한다 */}
          <div
            className={`relative grid grid-cols-1 gap-x-10 gap-y-9 lg:gap-x-14 ${
              phoneGrid ? "" : "md:grid-cols-[minmax(0,1fr)_auto]"
            } ${desktopScreens.length > 1 ? "md:items-center" : "md:items-end"}`}
          >
            {desktopScreens.length > 0 && (
              <div className={desktopSideBySide ? "grid min-w-0 gap-x-8 gap-y-9 md:grid-cols-2" : "min-w-0 space-y-9"}>
                {desktopScreens.map(({ screen, index }) => (
                  <figure key={screen.src}>
                    <button
                      ref={(element) => {
                        triggerRefs.current[index] = element;
                      }}
                      type="button"
                      onClick={() => openAt(index)}
                      className="group block w-full cursor-zoom-in rounded-[12px] text-left focus-visible:outline-offset-4"
                    >
                      <span className="block overflow-hidden rounded-[12px] bg-white shadow-[0_30px_60px_-28px_rgba(59,43,38,0.55)] ring-1 ring-black/10 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-1">
                        <span
                          aria-hidden="true"
                          className="flex items-center gap-1.5 border-b border-black/5 bg-[#FAF8F5] px-3.5 py-2.5"
                        >
                          <span className="size-2.5 rounded-full bg-[#FF5F57]" />
                          <span className="size-2.5 rounded-full bg-[#FEBC2E]" />
                          <span className="size-2.5 rounded-full bg-[#28C840]" />
                        </span>
                        <span className="relative block">
                          <Image
                            src={screen.src}
                            alt={screen.alt}
                            width={screen.width}
                            height={screen.height}
                            sizes={
                              desktopSideBySide
                                ? "(min-width: 1080px) 470px, (min-width: 768px) 44vw, 88vw"
                                : "(min-width: 1080px) 660px, (min-width: 768px) 62vw, 88vw"
                            }
                            quality={90}
                            loading={index === 0 ? "eager" : "lazy"}
                            className="block aspect-[16/10] h-auto w-full object-cover object-top"
                          />
                          <ZoomHint />
                        </span>
                      </span>
                    </button>
                    <Caption screen={screen} />
                  </figure>
                ))}
              </div>
            )}

            {mobileScreens.length > 0 && (
              <div
                className={
                  phoneGrid
                    ? "grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 sm:gap-x-8 lg:gap-x-12"
                    : "flex flex-wrap justify-center gap-8 md:justify-end"
                }
              >
                {mobileScreens.map(({ screen, index }) => (
                  <figure key={screen.src} className={phoneGrid ? "min-w-0" : "w-[188px] sm:w-[200px] lg:w-[212px]"}>
                    <button
                      ref={(element) => {
                        triggerRefs.current[index] = element;
                      }}
                      type="button"
                      onClick={() => openAt(index)}
                      className="group block w-full cursor-zoom-in rounded-[28px] text-left focus-visible:outline-offset-4"
                    >
                      <span className="block rounded-[28px] bg-white p-1.5 shadow-[0_30px_60px_-28px_rgba(59,43,38,0.6)] ring-1 ring-black/10 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-1">
                        <span className="relative block overflow-hidden rounded-[22px] ring-1 ring-black/5">
                          <Image
                            src={screen.src}
                            alt={screen.alt}
                            width={screen.width}
                            height={screen.height}
                            sizes={phoneGrid ? "(min-width: 1080px) 260px, (min-width: 640px) 28vw, 44vw" : "212px"}
                            quality={90}
                            loading={index === 0 ? "eager" : "lazy"}
                            className="block h-auto w-full"
                          />
                          <ZoomHint compact={phoneGrid} />
                        </span>
                      </span>
                    </button>
                    <Caption screen={screen} />
                  </figure>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 확대 보기: 네이티브 dialog라 초점 가두기와 Esc 닫기를 브라우저가 맡는다 */}
      <dialog
        ref={dialogRef}
        aria-label={`${projectTitle} 화면 확대 보기`}
        onClose={handleClose}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDialog();
        }}
        onKeyDown={(event) => {
          if (screens.length < 2) return;
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none items-center justify-center bg-transparent p-3 backdrop:bg-[#1F2024]/80 backdrop:backdrop-blur-[2px] open:flex sm:p-8"
      >
        <div className="flex max-h-full w-full max-w-[1280px] flex-col overflow-hidden rounded-[18px] bg-[#FCFAF7] shadow-2xl">
          <div className="flex items-center justify-between gap-4 border-b border-[#E4DCD1] px-4 py-3 sm:px-5">
            <div className="min-w-0">
              <p className="truncate text-[14px] font-semibold text-[#1F2024]">
                {activeScreen ? (activeScreen.caption ?? activeScreen.alt) : projectTitle}
              </p>
              {activeIndex !== null && screens.length > 1 && (
                <p className="text-[12.5px] text-[#6B6762] tabular-nums">
                  {activeIndex + 1} / {screens.length}
                </p>
              )}
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              {screens.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="이전 화면"
                    className="inline-flex size-10 cursor-pointer items-center justify-center rounded-lg border border-[#E4DCD1] bg-white text-[#1F2024] transition-colors hover:bg-[#F4EFE8]"
                  >
                    <ArrowLeftIcon className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="다음 화면"
                    className="inline-flex size-10 cursor-pointer items-center justify-center rounded-lg border border-[#E4DCD1] bg-white text-[#1F2024] transition-colors hover:bg-[#F4EFE8]"
                  >
                    <ArrowRightIcon className="h-4 w-4" />
                  </button>
                </>
              )}
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeDialog}
                aria-label="확대 보기 닫기"
                className="inline-flex size-10 cursor-pointer items-center justify-center rounded-lg bg-[#1F2024] text-[#FCFAF7] transition-colors hover:bg-[#3A3B41]"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex min-h-[280px] flex-1 items-center justify-center overflow-auto bg-[#F4EFE8] p-4 sm:p-6">
            {activeScreen && (
              <Image
                key={activeScreen.src}
                src={activeScreen.src}
                alt={activeScreen.alt}
                width={activeScreen.width}
                height={activeScreen.height}
                sizes={activeScreen.viewport === "mobile" ? "420px" : "(min-width: 1320px) 1200px, 92vw"}
                quality={90}
                className={
                  activeScreen.viewport === "mobile"
                    ? "h-auto max-h-[80dvh] w-auto max-w-full rounded-[16px] object-contain ring-1 ring-black/10"
                    : "h-auto max-h-[80dvh] w-full max-w-[1200px] rounded-[10px] object-contain ring-1 ring-black/10"
                }
              />
            )}
          </div>
        </div>
      </dialog>
    </section>
  );
}
