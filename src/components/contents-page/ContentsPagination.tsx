"use client";

import { useMemo } from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

interface ContentsPaginationProps {
  current: number;
  pageSize: number;
  total: number;
  onChange: (page: number, pageSize: number) => void;
  onPageSizeChange: (pageSize: number) => void;
}

const PAGE_SIZE_OPTIONS = [5, 10, 20, 30] as const;
const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

const toPersianDigits = (value: number | string) =>
  String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]);

type PaginationItem =
  | { type: "page"; page: number }
  | { type: "ellipsis"; direction: "backward" | "forward" };

const buildPaginationItems = (
  totalPages: number,
  currentPage: number,
): PaginationItem[] => {
  if (totalPages <= 0) return [];

  const pages = new Set<number>([1, totalPages, currentPage]);

  if (currentPage > 1) pages.add(currentPage - 1);
  if (currentPage < totalPages) pages.add(currentPage + 1);

  const sorted = [...pages].sort((a, b) => a - b);
  const items: PaginationItem[] = [];

  for (let i = 0; i < sorted.length; i++) {
    const page = sorted[i];

    if (i > 0) {
      const previous = sorted[i - 1];
      const difference = page - previous;

      if (difference === 2) {
        items.push({
          type: "page",
          page: previous + 1,
        });
      } else if (difference > 2) {
        items.push({
          type: "ellipsis",
          direction: previous < currentPage ? "forward" : "backward",
        });
      }
    }

    items.push({ type: "page", page });
  }

  return items;
};

const scrollToContentsTop = () => {
  document.querySelector<HTMLElement>("[data-contents-scroll]")?.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

export default function ContentsPagination({
  current,
  pageSize,
  total,
  onChange,
  onPageSizeChange,
}: ContentsPaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const currentPage = Math.min(Math.max(current, 1), totalPages);

  const paginationItems = useMemo(
    () => buildPaginationItems(totalPages, currentPage),
    [totalPages, currentPage],
  );

  if (total < 6) return null;

  const compact = totalPages >= 8;

  const goToPage = (page: number) => {
    const nextPage = Math.min(Math.max(page, 1), totalPages);

    if (nextPage === currentPage) return;

    onChange(nextPage, pageSize);
    scrollToContentsTop();
  };

  const handlePageSizeChange = (newPageSize: number) => {
    onPageSizeChange(newPageSize);
    scrollToContentsTop();
  };

  const handleEllipsisClick = (direction: "backward" | "forward") => {
    const jumpSize = 5;

    goToPage(
      direction === "forward" ? currentPage + jumpSize : currentPage - jumpSize,
    );
  };

  return (
    <div
      dir="rtl"
      className="my-1 flex w-full min-w-0 justify-center overflow-hidden px-1 py-0.5 sm:my-1.5"
    >
      <div
        className={`flex w-full max-w-full min-w-0 flex-wrap items-center justify-center rounded-2xl border border-(--border) bg-white shadow-[0_3px_14px_rgba(15,23,42,0.05)] sm:w-fit sm:flex-nowrap ${
          compact
            ? "gap-1 p-1 md:gap-1.5 md:p-2"
            : "gap-1.5 p-1.5 sm:gap-2 sm:p-2 md:gap-3 md:p-2.5"
        }`}
      >
        {/* Page navigation */}
        {totalPages > 1 && (
          <div
            className={`flex w-auto min-w-0 shrink-0 items-center justify-center sm:shrink sm:w-auto ${
              compact ? "gap-0" : "gap-0.5 sm:gap-1 md:gap-1.5"
            }`}
          >
            {/* Previous page */}
            <button
              type="button"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="صفحه قبل"
              className={`flex shrink-0 items-center justify-center rounded-lg text-(--text) transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-30 ${
                compact
                  ? "h-7 w-6 md:h-9 md:w-8"
                  : "h-8 w-7 sm:h-9 sm:w-8 md:h-11 md:w-10"
              }`}
            >
              <ChevronRight
                size={compact ? 16 : 18}
                className="md:!h-5 md:!w-5"
                strokeWidth={2.2}
              />
            </button>

            {/* Page numbers */}
            <div
              dir="rtl"
              className={`flex min-w-0 shrink items-center justify-center ${
                compact ? "gap-0 md:gap-0.5" : "gap-[2px] md:gap-1"
              }`}
            >
              {paginationItems.map((item, index) => {
                if (item.type === "ellipsis") {
                  return (
                    <button
                      key={`ellipsis-${item.direction}-${index}`}
                      type="button"
                      onClick={() => handleEllipsisClick(item.direction)}
                      aria-label={
                        item.direction === "forward"
                          ? "پرش به صفحات جلو"
                          : "پرش به صفحات عقب"
                      }
                      title={
                        item.direction === "forward"
                          ? "رفتن به صفحات بعدی"
                          : "رفتن به صفحات قبلی"
                      }
                      className={`flex shrink-0 items-center justify-center rounded-md font-bold text-(--muted) transition-colors hover:bg-slate-100 hover:text-(--primary) ${
                        compact
                          ? "h-7 w-4 text-[10px] md:h-9 md:w-6 md:text-xs"
                          : "h-8 w-5 text-xs sm:h-9 md:h-11 md:w-7 md:text-sm"
                      }`}
                    >
                      …
                    </button>
                  );
                }

                const isActive = item.page === currentPage;

                return (
                  <button
                    key={item.page}
                    type="button"
                    onClick={() => goToPage(item.page)}
                    aria-label={`صفحه ${toPersianDigits(item.page)}`}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex shrink-0 items-center justify-center rounded-lg font-semibold tabular-nums transition-all duration-200 ${
                      compact
                        ? "h-7 w-[25px] text-[10px] md:h-9 md:w-8 md:text-xs"
                        : "h-8 w-[30px] text-xs sm:h-9 md:h-11 md:w-10 md:text-sm"
                    } ${
                      isActive
                        ? "bg-(--primary) text-white shadow-sm"
                        : "text-(--text) hover:bg-slate-100"
                    }`}
                  >
                    {toPersianDigits(item.page)}
                  </button>
                );
              })}
            </div>

            {/* Next page */}
            <button
              type="button"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="صفحه بعد"
              className={`flex shrink-0 items-center justify-center rounded-lg text-(--text) transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-30 ${
                compact
                  ? "h-7 w-6 md:h-9 md:w-8"
                  : "h-8 w-7 sm:h-9 sm:w-8 md:h-11 md:w-10"
              }`}
            >
              <ChevronLeft
                size={compact ? 16 : 18}
                className="md:!h-5 md:!w-5"
                strokeWidth={2.2}
              />
            </button>
          </div>
        )}

        {/* Divider */}
        {totalPages > 1 && (
          <div className="hidden h-6 w-px shrink-0 bg-(--border) sm:block md:h-8" />
        )}

        {/* Page size selector */}
        <div
          className={`flex h-9 w-auto shrink-0 items-center justify-center rounded-xl bg-slate-50 md:h-11 ${
            compact
              ? "gap-1 px-1 md:gap-2 md:px-2"
              : "gap-1.5 px-2 md:gap-2.5 md:px-3"
          }`}
        >
          <span className="whitespace-nowrap text-[10px] font-medium text-(--muted) md:text-xs">
            نمایش
          </span>

          <div className="relative shrink-0">
            <select
              value={pageSize}
              onChange={(event) =>
                handlePageSizeChange(Number(event.target.value))
              }
              aria-label="تعداد محتوا در هر صفحه"
              className="h-7 cursor-pointer appearance-none rounded-lg border border-(--border) bg-white pl-5 pr-2 text-xs font-bold text-(--text) outline-none transition-all duration-200 hover:border-(--border-hover) hover:bg-[#F4FAFF] focus:border-(--primary) focus:ring-2 focus:ring-[#DFF1FF] md:h-9 md:pl-6 md:pr-3 md:text-sm"
            >
              {PAGE_SIZE_OPTIONS.map((size) => (
                <option key={size} value={size}>
                  {toPersianDigits(size)}
                </option>
              ))}
            </select>

            <ChevronDown
              size={12}
              className="pointer-events-none absolute left-1 top-1/2 -translate-y-1/2 text-(--muted) md:!left-1.5 md:!h-4 md:!w-4"
            />
          </div>

          <span className="hidden whitespace-nowrap text-[10px] font-medium text-(--muted) sm:inline md:text-xs">
            محتوا در صفحه
          </span>
        </div>
      </div>
    </div>
  );
}
