"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ScreenImage } from "@/data/types";
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon, ExpandIcon } from "./DetailIcons";

interface ProjectScreensShowcaseProps {
  projectTitle: string;
  screens: ScreenImage[];
}

export function ProjectScreensShowcase({ projectTitle, screens }: ProjectScreensShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const lastTriggerIndexRef = useRef<number | null>(null);

  const isOpen = activeIndex !== null;
  const activeScreen = activeIndex !== null ? screens[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    closeButtonRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveIndex(null);
      } else if (event.key === "ArrowRight" && screens.length > 1) {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % screens.length));
      } else if (event.key === "ArrowLeft" && screens.length > 1) {
        setActiveIndex((prev) => (prev === null ? null : (prev - 1 + screens.length) % screens.length));
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, screens.length]);

  function openModal(index: number) {
    lastTriggerIndexRef.current = index;
    setActiveIndex(index);
  }

  function closeModal() {
    setActiveIndex(null);
    const triggerIndex = lastTriggerIndexRef.current;
    if (triggerIndex !== null) {
      window.requestAnimationFrame(() => {
        triggerRefs.current[triggerIndex]?.focus();
      });
    }
  }

  if (screens.length === 0) return null;

  // 데스크톱 1장 + 모바일 1장 조합이면 비율이 조화로운 비대칭 2열로 배치한다
  const isDesktopMobilePair =
    screens.length === 2 && screens[0].viewport === "desktop" && screens[1].viewport === "mobile";

  return (
    <section
      id="screens"
      aria-labelledby="screens-heading"
      className="scroll-mt-16 bg-[#FCFAF7] pt-2 pb-14 sm:pb-16"
    >
      <div className="mx-auto w-full max-w-[1080px] px-5 sm:px-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="screens-heading" className="text-[20px] font-bold tracking-[-0.02em] text-[#1F2024] sm:text-[22px]">
            서비스 화면
          </h2>
          <p className="text-[13px] text-[#5A5753]">화면을 누르면 크게 볼 수 있습니다.</p>
        </div>

        <div
          className={
            isDesktopMobilePair
              ? "mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch"
              : "mt-5 grid grid-cols-1 gap-6 md:grid-cols-2"
          }
        >
          {screens.map((screen, index) => {
            const isMobile = screen.viewport === "mobile";
            const colSpanClass = isDesktopMobilePair ? (isMobile ? "lg:col-span-4" : "lg:col-span-8") : "";

            return (
              <figure key={screen.src} className={`flex flex-col ${colSpanClass}`}>
                <button
                  ref={(el) => {
                    triggerRefs.current[index] = el;
                  }}
                  type="button"
                  onClick={() => openModal(index)}
                  aria-label={`${projectTitle} ${screen.caption ?? (isMobile ? "모바일 화면" : "데스크톱 화면")} 크게 보기`}
                  className={`group relative flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-[20px] border border-[#E4DCD1] p-2.5 text-left shadow-[0_2px_14px_rgba(31,32,36,0.04)] transition-colors hover:border-[#CFC5B7] ${
                    isMobile ? "bg-[#F7F3EC] lg:flex-1" : "bg-white"
                  }`}
                >
                  <div
                    className={
                      isMobile
                        ? "mx-auto w-[228px] overflow-hidden rounded-[14px] border border-[#E4DCD1] bg-white shadow-xs lg:w-[210px]"
                        : "w-full overflow-hidden rounded-[12px] border border-[#EFE9E0] bg-[#FAF8F5]"
                    }
                  >
                    <Image
                      src={screen.src}
                      alt={screen.alt}
                      width={screen.width}
                      height={screen.height}
                      sizes={
                        isMobile
                          ? "(max-width: 1024px) 228px, 210px"
                          : "(max-width: 1024px) 100vw, 700px"
                      }
                      loading={index === 0 ? "eager" : "lazy"}
                      className={
                        isMobile
                          ? "aspect-[390/760] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
                          : "aspect-[16/10] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
                      }
                    />
                  </div>

                  <span
                    aria-hidden="true"
                    className="absolute right-4 bottom-4 inline-flex items-center gap-1 rounded-full border border-[#E4DCD1] bg-[#FCFAF7]/95 px-2.5 py-1 text-[12px] font-semibold text-[#3D3A37] shadow-xs transition-colors group-hover:border-[#2458D3] group-hover:text-[#2458D3]"
                  >
                    <ExpandIcon className="h-3 w-3" />
                    <span>크게 보기</span>
                  </span>
                </button>

                {(screen.caption || screen.isDemoData) && (
                  <figcaption className="mt-2.5 flex flex-wrap items-center gap-2 px-1 text-[13px] leading-[1.5] text-[#5A5753]">
                    {screen.isDemoData && (
                      <span className="rounded bg-[#FBECE0] px-2 py-0.5 text-[11.5px] font-semibold text-[#7A4424]">
                        시연 데이터
                      </span>
                    )}
                    {screen.caption && <span className="break-keep">{screen.caption}</span>}
                  </figcaption>
                )}
              </figure>
            );
          })}
        </div>
      </div>

      {/* 확대 보기 모달 */}
      {activeScreen && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} 화면 확대 보기`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F2024]/82 p-4 backdrop-blur-xs sm:p-8"
          onClick={closeModal}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-[1040px] flex-col overflow-hidden rounded-[20px] border border-[#3A3C44] bg-[#FCFAF7] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#E6DFD5] px-5 py-3.5">
              <div className="min-w-0">
                <p className="truncate text-[14px] font-semibold text-[#1F2024]">
                  {activeScreen.caption ?? activeScreen.alt}
                </p>
                {screens.length > 1 && (
                  <p className="text-[12px] text-[#5A5753] tabular-nums">
                    {activeIndex + 1} / {screens.length}
                  </p>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                {screens.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => setActiveIndex((activeIndex - 1 + screens.length) % screens.length)}
                      aria-label="이전 화면"
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E4DCD1] bg-white text-[#1F2024] transition-colors hover:bg-[#F4EFE8]"
                    >
                      <ArrowLeftIcon className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveIndex((activeIndex + 1) % screens.length)}
                      aria-label="다음 화면"
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E4DCD1] bg-white text-[#1F2024] transition-colors hover:bg-[#F4EFE8]"
                    >
                      <ArrowRightIcon className="h-4 w-4" />
                    </button>
                  </>
                )}
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeModal}
                  aria-label="확대 보기 닫기"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-[#1F2024] text-[#FCFAF7] transition-colors hover:bg-[#33353C]"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex min-h-[280px] flex-1 items-center justify-center overflow-auto bg-[#F4EFE8] p-4 sm:p-6">
              <Image
                src={activeScreen.src}
                alt={activeScreen.alt}
                width={activeScreen.width}
                height={activeScreen.height}
                loading="eager"
                sizes="(max-width: 1080px) 92vw, 960px"
                className={
                  activeScreen.viewport === "mobile"
                    ? "h-auto max-h-[74vh] w-auto max-w-[360px] rounded-[14px] border border-[#E4DCD1] bg-white object-contain shadow-md"
                    : "h-auto max-h-[74vh] w-full max-w-[960px] rounded-[12px] border border-[#E4DCD1] bg-white object-contain shadow-md"
                }
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
