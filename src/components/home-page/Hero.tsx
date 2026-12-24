"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const slides = [
  {
    id: 1,
    eyebrow: "محتوای آموزشی",
    title: "دانش مورد نیازت را همین‌جا پیدا کن",
    description:
      "به مجموعه‌ای از دوره‌ها، فایل‌ها و منابع آموزشی کاربردی دسترسی داشته باش.",
    primaryAction: "مشاهده محتوا",
    secondaryAction: "دسته‌بندی‌ها",
    badge: "پیشنهاد ویژه",
    background: "#d0f0fe",
    character: "/images/banners/character1.avif",
  },
  {
    id: 2,
    eyebrow: "دوره‌های تخصصی",
    title: "مهارت‌های جدید را حرفه‌ای یاد بگیر",
    description:
      "از برنامه‌نویسی و طراحی تا مهارت‌های کاربردی، محتوای مناسب مسیرت را پیدا کن.",
    primaryAction: "مشاهده دوره‌ها",
    secondaryAction: "شروع یادگیری",
    badge: "محبوب‌ترین‌ها",
    background: "#d1ecdd",
    character: "/images/banners/character2.avif",
  },
  {
    id: 3,
    eyebrow: "محتوای دیجیتال",
    title: "ابزارهای بهتر برای کار حرفه‌ای",
    description:
      "به منابع و محصولات دیجیتال مورد نیازت سریع‌تر و ساده‌تر دسترسی داشته باش.",
    primaryAction: "مشاهده محصولات",
    secondaryAction: "کاوش محتوا",
    badge: "جدید",
    background: "#f8eac9",
    character: "/images/banners/character3.avif",
  },
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [outgoingIndex, setOutgoingIndex] = useState<number | null>(null);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);
  const transitionTimeoutRef = useRef<number | null>(null);
  const pointerStartRef = useRef<{
    pointerId: number;
    x: number;
    y: number;
  } | null>(null);

  useEffect(() => {
    return () => {
      if (transitionTimeoutRef.current !== null) {
        window.clearTimeout(transitionTimeoutRef.current);
      }
    };
  }, []);

  const changeSlide = (nextIndex: number, direction: 1 | -1) => {
    if (nextIndex === activeIndex || outgoingIndex !== null) return;

    if (transitionTimeoutRef.current !== null) {
      window.clearTimeout(transitionTimeoutRef.current);
    }

    setOutgoingIndex(activeIndex);
    setSlideDirection(direction);
    setActiveIndex(nextIndex);

    transitionTimeoutRef.current = window.setTimeout(() => {
      setOutgoingIndex(null);
      transitionTimeoutRef.current = null;
    }, 750);
  };

  const showPrevious = () => {
    changeSlide((activeIndex - 1 + slides.length) % slides.length, -1);
  };

  const showNext = () => {
    changeSlide((activeIndex + 1) % slides.length, 1);
  };

  const showSlide = (nextIndex: number) => {
    if (nextIndex === activeIndex) return;

    const forwardDistance =
      (nextIndex - activeIndex + slides.length) % slides.length;
    changeSlide(
      nextIndex,
      forwardDistance <= slides.length / 2 ? 1 : -1,
    );
  };

  useEffect(() => {
    const interval = window.setInterval(() => {
      if (document.hidden || isPaused) return;
      changeSlide((activeIndex + 1) % slides.length, 1);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [activeIndex, isPaused]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    pointerStartRef.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsPaused(true);
  };
  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = pointerStartRef.current;
    if (!start || start.pointerId !== event.pointerId) return;

    const horizontalDistance = event.clientX - start.x;
    const verticalDistance = event.clientY - start.y;
    pointerStartRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    setIsPaused(false);

    if (
      Math.abs(horizontalDistance) < 45 ||
      Math.abs(horizontalDistance) <= Math.abs(verticalDistance)
    ) {
      return;
    }

    if (horizontalDistance > 0) showPrevious();
    else showNext();
  };

  const resetPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartRef.current?.pointerId === event.pointerId) {
      pointerStartRef.current = null;
      setIsPaused(false);
    }
  };

  return (
    <section
      className="w-full px-4 pt-0 -mt-1 md:mt-0 md:px-6 md:pt-3 lg:pt-4"
      dir="rtl"
    >
      <div className="relative mx-auto w-full max-w-360 overflow-hidden rounded-[28px] shadow-cu max-md:rounded-[20px]">
        <div
          aria-live="polite"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={resetPointer}
          onLostPointerCapture={resetPointer}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          className="relative h-[60vh] cursor-grab touch-pan-y active:cursor-grabbing max-md:h-60 min-[768px]:max-[1199px]:h-[48vh]"
        >
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              aria-hidden={activeIndex !== index}
              inert={activeIndex !== index ? true : undefined}
              className={`absolute inset-0 select-none will-change-transform ${
                activeIndex === index
                  ? `z-10 opacity-100 ${
                      outgoingIndex === null
                        ? ""
                        : slideDirection === 1
                          ? "heroSlideEnterFromRight"
                          : "heroSlideEnterFromLeft"
                    }`
                  : outgoingIndex === index
                    ? `z-0 opacity-100 ${
                        slideDirection === 1
                          ? "heroSlideExitToLeft"
                          : "heroSlideExitToRight"
                      }`
                    : "pointer-events-none opacity-0"
              }`}
            >
              <div
                className="relative h-full select-none overflow-hidden rounded-[28px] max-md:rounded-[20px]"
                style={{ backgroundColor: slide.background }}
              >
                <Image
                  src={slide.character}
                  alt=""
                  aria-hidden="true"
                  width={768}
                  height={slide.id === 2 ? 849 : 1152}
                  sizes="(max-width: 767px) 55vw, (max-width: 1199px) 48vw, 48vw"
                  priority={index === 0}
                  fetchPriority={slide.id === 1 ? "high" : "auto"}
                  decoding="async"
                  className="absolute bottom-0 left-[4%] z-1 h-[92%] w-auto max-w-[48%] object-contain object-bottom max-md:left-[-3%] max-md:h-[96%] max-md:max-w-[55%] sm:left-[2%] sm:h-[94%] sm:max-w-[52%] md:left-[4%] md:h-[92%] md:max-w-[48%]"
                />

                <div className="absolute inset-0 z-2 bg-linear-to-l from-[#00000035] via-[#00000000] to-transparent max-md:from-[#00000045] max-md:via-[#00000005]" />

                <div className="absolute inset-y-0 right-0 z-10 flex w-[54%] select-none items-center max-[449px]:w-[68%] min-[450px]:max-[767px]:w-[76%] min-[768px]:max-[1199px]:w-[60%]">
                  <div className="w-full max-w-[700px] px-6 py-8 text-right [direction:rtl] sm:px-8 md:px-10 lg:px-12 max-md:px-3 max-md:py-5 min-[450px]:max-[767px]:pr-5! min-[450px]:max-[767px]:pl-0! min-[450px]:max-[767px]:py-5! min-[640px]:max-[767px]:py-4! min-[768px]:max-[1199px]:px-6 min-[768px]:max-[1199px]:py-4">
                    <span className="mb-3 inline-flex cursor-default rounded-full bg-black/10 px-4 py-1.5 text-xs font-medium backdrop-blur-md max-md:mb-2 max-md:px-3 max-md:py-1 max-md:text-[10px] min-[640px]:max-[767px]:mb-1! min-[640px]:max-[767px]:px-2.5! min-[640px]:max-[767px]:py-0.5! min-[640px]:max-[767px]:text-[9px]!">
                      {slide.badge}
                    </span>

                    <span className="mb-3 block text-sm font-medium text-black/55 max-md:mb-2 max-md:text-[11px] min-[640px]:max-[767px]:mb-1! min-[640px]:max-[767px]:text-[10px]! min-[768px]:max-[1199px]:mb-2 min-[768px]:max-[1199px]:text-[13px]">
                      {slide.eyebrow}
                    </span>

                    <h1 className="heroSliderText mb-4 max-w-[680px] whitespace-nowrap text-2xl font-bold leading-normal text-slate-900 sm:text-3xl md:text-4xl lg:text-[40px] max-md:mb-2 max-md:max-w-[230px] max-md:whitespace-normal max-md:text-[19px] max-md:leading-[1.45] max-md:[text-align:right] max-md:[text-wrap:pretty] max-md:[text-rendering:optimizeLegibility] min-[450px]:max-[767px]:max-w-full! min-[450px]:max-[767px]:text-[20px]! min-[640px]:max-[767px]:mb-2! min-[640px]:max-[767px]:text-[18px]! min-[640px]:max-[767px]:leading-[1.35]! min-[768px]:max-[1199px]:mb-3 min-[768px]:max-[1199px]:max-w-[500px] min-[768px]:max-[1199px]:whitespace-normal min-[768px]:max-[1199px]:text-[30px] min-[768px]:max-[1199px]:leading-[1.4]">
                      {slide.title}
                    </h1>

                    <p className="mb-7 max-w-[620px] text-sm leading-7 text-slate-700 sm:text-base max-md:mb-4 max-md:max-w-[240px] max-md:text-[8px] max-md:leading-6 max-md:[text-align:right] max-md:[text-wrap:pretty] max-md:[text-rendering:optimizeLegibility] min-[450px]:max-[767px]:max-w-full! min-[450px]:max-[767px]:text-[11px]! min-[640px]:max-[767px]:mb-3! min-[640px]:max-[767px]:max-w-[520px]! min-[640px]:max-[767px]:text-[9px]! min-[640px]:max-[767px]:leading-4! min-[768px]:max-[1199px]:mb-5 min-[768px]:max-[1199px]:max-w-[500px] min-[768px]:max-[1199px]:text-[13px] min-[768px]:max-[1199px]:leading-6">
                      {slide.description}
                    </p>

                    <div className="flex flex-nowrap justify-start gap-2 max-md:gap-1.5 min-[640px]:max-[767px]:gap-2.5! min-[768px]:max-[1199px]:gap-2">
                      <Link
                        href="/contents"
                        className="flex cursor-pointer items-center justify-center rounded-xl bg-(--primary) px-5 py-3 text-white shadow-sm max-md:h-6 max-md:rounded-md max-md:px-2! max-md:py-0! max-md:text-[9px]! min-[640px]:max-[767px]:h-9 min-[640px]:max-[767px]:rounded-lg min-[640px]:max-[767px]:px-4! min-[640px]:max-[767px]:py-0! min-[640px]:max-[767px]:text-[11px]! min-[768px]:max-[1199px]:h-9 min-[768px]:max-[1199px]:rounded-lg min-[768px]:max-[1199px]:px-3! min-[768px]:max-[1199px]:py-0! min-[768px]:max-[1199px]:text-[12px]! min-[1200px]:h-11! min-[1200px]:px-6! min-[1200px]:py-3! min-[1200px]:text-sm!"
                      >
                        {slide.primaryAction}
                      </Link>

                      <Link
                        href="/contents"
                        className="flex cursor-pointer items-center justify-center rounded-xl border border-black/15 bg-black/5 px-5 py-3 text-slate-800 backdrop-blur-md hover:bg-black/10 hover:text-slate-900 max-md:h-6 max-md:rounded-md max-md:px-2! max-md:py-0! max-md:text-[9px]! min-[640px]:max-[767px]:h-9 min-[640px]:max-[767px]:rounded-lg min-[640px]:max-[767px]:px-4! min-[640px]:max-[767px]:py-0! min-[640px]:max-[767px]:text-[11px]! min-[768px]:max-[1199px]:h-9 min-[768px]:max-[1199px]:rounded-lg min-[768px]:max-[1199px]:px-3! min-[768px]:max-[1199px]:py-0! min-[768px]:max-[1199px]:text-[12px]! min-[1200px]:h-11! min-[1200px]:px-6! min-[1200px]:py-3! min-[1200px]:text-sm!"
                      >
                        {slide.secondaryAction}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          className="absolute bottom-[clamp(0.75rem,2vw,1.25rem)] left-1/2 z-30 flex -translate-x-1/2 items-center gap-0.5 md:hidden"
          aria-label="انتخاب اسلاید"
          role="group"
        >
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`اسلاید ${index + 1}`}
              aria-current={activeIndex === index}
              onClick={() => showSlide(index)}
              className="flex h-5 w-5 items-center justify-center"
            >
              <span
                className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ${
                activeIndex === index
                  ? "w-5 bg-slate-800"
                  : "w-1.5 bg-slate-800/30"
              }`}
              />
            </button>
          ))}
        </div>

        <div className="absolute bottom-6 left-6 z-20 hidden items-center gap-2 md:flex">
          <button
            type="button"
            aria-label="Previous slide"
            className="heroSliderControl flex size-10 cursor-pointer items-center justify-center rounded-full bg-white text-slate-700 shadow-md"
            onClick={showPrevious}
          >
            <ArrowRight size={18} />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            className="heroSliderControl flex size-10 cursor-pointer items-center justify-center rounded-full bg-white text-slate-700 shadow-md"
            onClick={showNext}
          >
            <ArrowLeft size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
