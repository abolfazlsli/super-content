"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import CarouselNavigation from "./CarouselNavigation";

interface ResponsiveCarouselProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
  getItemKey?: (item: T, index: number) => string | number;
}

export default function ResponsiveCarousel<T>({
  items,
  renderItem,
  getItemKey,
}: ResponsiveCarouselProps<T>) {
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const scrollFrameRef = useRef<number | null>(null);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [desktopPage, setDesktopPage] = useState(0);

  const itemGroups = useMemo(() => {
    const groups: T[][] = [];

    for (let start = 0; start < items.length; start += 4) {
      const remaining = items.length - start;

      if (remaining >= 4) {
        groups.push(items.slice(start, start + 4));
        continue;
      }

      groups.push(items.slice(Math.max(0, items.length - 4)));
      break;
    }

    return groups;
  }, [items]);

  const moveMobile = useCallback((direction: -1 | 1) => {
    const track = mobileTrackRef.current;
    if (!track) return;
    const nextIndex = Math.max(
      0,
      Math.min(items.length - 1, mobileIndex + direction),
    );
    const card = track.children[nextIndex] as HTMLElement | undefined;
    if (card) track.scrollTo({
      left: card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2,
      behavior: "smooth",
    });
    setMobileIndex(nextIndex);
  }, [items.length, mobileIndex]);

  const updateMobileIndex = useCallback(() => {
    if (scrollFrameRef.current !== null) return;

    scrollFrameRef.current = window.requestAnimationFrame(() => {
      scrollFrameRef.current = null;

      const track = mobileTrackRef.current;
      if (!track) return;

      const cards = Array.from(track.children);
      const trackCenter = track.scrollLeft + track.clientWidth / 2;
      let closestIndex = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      cards.forEach((card, index) => {
        const element = card as HTMLElement;
        const cardCenter = element.offsetLeft + element.offsetWidth / 2;
        const distance = Math.abs(cardCenter - trackCenter);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      setMobileIndex(closestIndex);
    });
  }, []);

  const maxDesktopPage = Math.max(0, itemGroups.length - 1);

  useEffect(() => {
    return () => {
      if (scrollFrameRef.current !== null) {
        window.cancelAnimationFrame(scrollFrameRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (
      items.length <= 1 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const interval = window.setInterval(() => {
      if (document.hidden) return;
      if (window.innerWidth < 1024) {
        setMobileIndex((current) => {
          const nextIndex = (current + 1) % items.length;
          const card = mobileTrackRef.current?.children[
            nextIndex
          ] as HTMLElement | undefined;
          const track = mobileTrackRef.current;
          if (card && track) {
            track.scrollTo({
              left:
                card.offsetLeft -
                (track.clientWidth - card.offsetWidth) / 2,
              behavior: "smooth",
            });
          }
          return nextIndex;
        });
        return;
      }

      setDesktopPage((current) =>
        current >= maxDesktopPage ? 0 : current + 1,
      );
    }, window.innerWidth < 1024 ? 2000 : 5000);

    return () => window.clearInterval(interval);
  }, [items.length, maxDesktopPage]);

  return (
    <div className="relative">
      <div className="relative lg:hidden">
        {items.length === 1 ? (
          <div className="w-full">{renderItem(items[0])}</div>
        ) : (
          <>
            <CarouselNavigation
              onPrevious={() => moveMobile(-1)}
              onNext={() => moveMobile(1)}
              previousLabel="مورد قبلی"
              nextLabel="مورد بعدی"
            />
            <div
              ref={mobileTrackRef}
              dir="rtl"
              onScroll={updateMobileIndex}
              className="cu-content-scroll flex w-full snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {items.map((item, index) => (
                <div
                  key={getItemKey?.(item, index) ?? index}
                  className="w-full shrink-0 snap-center"
                >
                  {renderItem(item)}
                </div>
              ))}
            </div>
            <div
              className="mt-3 flex items-center justify-center gap-1.5"
              aria-label="انتخاب اسلاید"
              role="group"
            >
              {items.map((item, index) => (
                <button
                  key={getItemKey?.(item, index) ?? index}
                  type="button"
                  aria-label={`اسلاید ${index + 1}`}
                  aria-current={mobileIndex === index}
                  onClick={() => {
                    const track = mobileTrackRef.current;
                    const card = track?.children[index] as
                      | HTMLElement
                      | undefined;
                    if (card && track) {
                      track.scrollTo({
                        left:
                          card.offsetLeft -
                          (track.clientWidth - card.offsetWidth) / 2,
                        behavior: "smooth",
                      });
                    }
                    setMobileIndex(index);
                  }}
                  className="
                   w-6 items-center justify-center"
                >
                  <span
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      mobileIndex === index
                        ? "w-5 bg-(--primary)"
                        : "w-1.5 bg-slate-300"
                    }`}
                  />
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="hidden lg:block">
        {items.length < 5 ? (
          <div className="grid grid-cols-4 gap-4">
            {items.map((item, index) => (
              <div
                key={getItemKey?.(item, index) ?? index}
              >
                {renderItem(item)}
              </div>
            ))}
          </div>
        ) : (
          <>
            <CarouselNavigation
              onPrevious={() =>
                setDesktopPage((page) =>
                  page === 0 ? maxDesktopPage : page - 1,
                )
              }
              onNext={() =>
                setDesktopPage((page) =>
                  page >= maxDesktopPage ? 0 : page + 1,
                )
              }
              previousLabel="موارد قبلی"
              nextLabel="موارد بعدی"
            />

            <div className="grid grid-cols-4 gap-4">
              {itemGroups[desktopPage].map((item, index) => (
                <div
                  key={
                    getItemKey?.(
                      item,
                      desktopPage * 4 + index,
                    ) ?? index
                  }
                >
                  {renderItem(item)}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
