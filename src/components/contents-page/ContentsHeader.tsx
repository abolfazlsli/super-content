"use client";

import { DownOutlined } from "@ant-design/icons";
import { useState } from "react";
import QuickLinks from "../quick-links/QuickLinks";

const persianNumberFormatter = new Intl.NumberFormat("fa-IR");

interface ContentsHeaderProps {
  total: number;
}

export default function ContentsHeader({
  total,
}: ContentsHeaderProps) {
  const formattedTotal = persianNumberFormatter.format(total);
  const [mobileQuickLinksOpen, setMobileQuickLinksOpen] = useState(false);

  return (
    <>
      <div
        dir="rtl"
        className="relative z-0 w-full lg:hidden"
      >
        <div className="mx-auto w-[calc(100%-2.5rem)] max-w-6xl md:w-[calc(100%-5rem)]">
          <div className="overflow-hidden rounded-2xl bg-white shadow-cu">
            <button
              type="button"
              onClick={() => setMobileQuickLinksOpen((open) => !open)}
              aria-expanded={mobileQuickLinksOpen}
              aria-controls="mobile-contents-quick-links"
              className="flex w-full items-center justify-between gap-3 px-4 py-3 text-right md:pointer-events-none"
            >
              <h1 className="min-w-0 truncate whitespace-nowrap text-base font-black tracking-[-0.02em] text-(--text) md:text-lg">
                محتواهای آموزشی
              </h1>

              <span className="flex shrink-0 items-center gap-2">
                <span className="whitespace-nowrap text-[10px] font-medium text-(--muted) md:text-[11px]">
                  {formattedTotal} محتوا
                </span>
                <DownOutlined
                  className={`text-[10px] text-(--muted) transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
                    mobileQuickLinksOpen ? "rotate-180" : "rotate-0"
                  }`}
                />
              </span>
            </button>

            <div
              id="mobile-contents-quick-links"
              className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
                mobileQuickLinksOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "pointer-events-none grid-rows-[0fr] opacity-0"
              }`}
              aria-hidden={!mobileQuickLinksOpen}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="border-t border-(--border) px-3 py-3 md:px-4">
                  <QuickLinks
                    variant="contents"
                    mobileAutoPlay={mobileQuickLinksOpen}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div dir="rtl" className="hidden h-[100px] w-full pt-3 lg:block">
        <div className="mx-auto h-[88px] w-[calc(100%-5rem)] max-w-[1392px]">
          <div
            dir="ltr"
            className="grid h-full w-full grid-cols-[minmax(0,1fr)_var(--contents-side-width)] items-center gap-(--contents-layout-gap)"
          >
            <div className="col-start-1 row-start-1 flex h-full min-w-0 items-center overflow-hidden rounded-3xl bg-white px-5 shadow-cu">
              <QuickLinks variant="contents" />
            </div>

            <div className="col-start-2 row-start-1 flex h-full w-full min-w-0 items-center justify-self-end rounded-3xl bg-white px-5 shadow-cu">
              <div
                dir="rtl"
                className="flex w-full items-center justify-between gap-3"
              >
                <h1 className="min-w-0 truncate whitespace-nowrap text-xl font-black tracking-[-0.02em] text-(--text)">
                  محتواهای آموزشی
                </h1>

                <span className="shrink-0 whitespace-nowrap text-[11px] font-medium text-(--muted)">
                  {formattedTotal} محتوا
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
