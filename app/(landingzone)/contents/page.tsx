"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import QuickLinks from "../../../src/components/quick-links/QuickLinks";
import ContentsFilters from "../../../src/components/contents-page/ContentsFilters";
import ContentsHeader from "../../../src/components/contents-page/ContentsHeader";
import ContentsList, {
  type ContentsListItem,
} from "../../../src/components/contents-page/ContentsList";
import ContentsPagination from "../../../src/components/contents-page/ContentsPagination";
import {
  getContents,
  mapEntry,
  type ContentItem,
} from "../../../src/services/contents";

function ContentsPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [sort, setSort] = useState(searchParams.get("sort") ?? "");
  const [base, setBase] = useState(searchParams.get("base") ?? "");
  const [level, setLevel] = useState(searchParams.get("level") ?? "");
  const [subject, setSubject] = useState(searchParams.get("subject") ?? "");
  const [contentType, setContentType] = useState(
    searchParams.get("type") ?? "",
  );
  const [query, setQuery] = useState(searchParams.get("q") ?? "");

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const [contents, setContents] = useState<ContentItem[]>([]);
  const [total, setTotal] = useState(0);

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const mainRef = useRef<HTMLElement>(null);
  const quickLinksRef = useRef<HTMLDivElement>(null);
  const movingQuickLinksOutRef = useRef(false);

  useEffect(() => {
    setSort(searchParams.get("sort") ?? "");
    setBase(searchParams.get("base") ?? "");
    setLevel(searchParams.get("level") ?? "");
    setSubject(searchParams.get("subject") ?? "");
    setContentType(searchParams.get("type") ?? "");
    setQuery(searchParams.get("q") ?? "");
    setCurrentPage(1);
  }, [searchParams]);

  const updateFilterQuery = (
    key: "type" | "base" | "level" | "subject" | "sort" | "q",
    value: string,
  ) => {
    const params = new URLSearchParams(searchParams.toString());

    if (!value) {
      params.delete(key);
    } else {
      params.set(key, value);
    }

    const nextQuery = params.toString();

    router.replace(nextQuery ? `/contents?${nextQuery}` : "/contents");
  };

  const handleSortChange = (value: string) => {
    setSort(value);
    setCurrentPage(1);
    updateFilterQuery("sort", value);
  };

  const handleBaseChange = (value: string) => {
    setBase(value);
    setLevel("");
    setCurrentPage(1);

    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set("base", value);
    } else {
      params.delete("base");
    }

    params.delete("level");

    const nextQuery = params.toString();

    router.replace(nextQuery ? `/contents?${nextQuery}` : "/contents");
  };

  const handleLevelChange = (value: string) => {
    setLevel(value);
    setCurrentPage(1);
    updateFilterQuery("level", value);
  };

  const handleSubjectChange = (value: string) => {
    setSubject(value);
    setCurrentPage(1);
    updateFilterQuery("subject", value);
  };

  const handleContentTypeChange = (value: string) => {
    setContentType(value);
    setCurrentPage(1);
    updateFilterQuery("type", value);
  };

  useEffect(() => {
    let ignore = false;

    getContents({
      offset: (currentPage - 1) * pageSize,
      size: pageSize,
      categories: [level || base, subject, contentType].filter(Boolean),
      search: query ? [query] : [],
      sort: sort as "newest" | "best" | "most-viewed" | "",
    })
      .then((res) => {
        if (ignore) return;

        setContents(res.result.map(mapEntry));
        setTotal(res.total);
      })
      .catch(() => {
        if (ignore) return;

        setContents([]);
        setTotal(0);
      });

    return () => {
      ignore = true;
    };
  }, [base, level, subject, contentType, query, sort, currentPage, pageSize]);

  const filteredContents = useMemo(
    () =>
      contents.map(
        (item): ContentsListItem => ({
          id: item.id,
          title: item.title,
          description: item.description,
          type: item.type,
          subject: item.subject,
          base: item.base,
          author: item.author,
          updatedAt: item.updatedAt,
          views: item.likes,
          price: item.price > 0 ? item.price : undefined,
          href: item.href,
        }),
      ),
    [contents],
  );

  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  useEffect(() => {
    setCurrentPage((page) => Math.min(Math.max(page, 1), totalPages));
  }, [totalPages]);

  const resetFilters = () => {
    setSort("");
    setBase("");
    setLevel("");
    setSubject("");
    setContentType("");
    setQuery("");
    setCurrentPage(1);

    const params = new URLSearchParams(searchParams.toString());

    params.delete("type");
    params.delete("base");
    params.delete("level");
    params.delete("subject");
    params.delete("sort");
    params.delete("q");

    const nextQuery = params.toString();

    router.replace(nextQuery ? `/contents?${nextQuery}` : "/contents");
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handlePageSizeChange = (size: number) => {
    setPageSize(Math.min(size, 30));
    setCurrentPage(1);
  };

  const handleMobileFiltersChange = (open: boolean) => {
    setMobileFiltersOpen(open);

    if (!open) {
      movingQuickLinksOutRef.current = false;
      return;
    }

    if (window.innerWidth >= 1024) return;

    const main = mainRef.current;
    const quickLinks = quickLinksRef.current;

    if (!main || !quickLinks) return;

    const mainRect = main.getBoundingClientRect();
    const quickLinksRect = quickLinks.getBoundingClientRect();

    const quickLinksIsVisible =
      quickLinksRect.bottom > mainRect.top &&
      quickLinksRect.top < mainRect.bottom;

    if (!quickLinksIsVisible) return;

    movingQuickLinksOutRef.current = true;

    const targetScrollTop =
      main.scrollTop + quickLinksRect.bottom - mainRect.top;

    main.scrollTo({
      top: targetScrollTop,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const main = mainRef.current;
    const quickLinks = quickLinksRef.current;

    if (!main || !quickLinks) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (window.innerWidth >= 1024) return;

        if (entry.isIntersecting) {
          if (movingQuickLinksOutRef.current) return;

          setMobileFiltersOpen(false);
        } else {
          movingQuickLinksOutRef.current = false;
        }
      },
      {
        root: main,
        threshold: 0,
      },
    );

    observer.observe(quickLinks);

    return () => {
      observer.disconnect();
    };
  }, []);

  // Desktop wheel behavior:
  // When the pointer is outside the results list, route wheel scrolling
  // to the results list instead of scrolling the whole page.
  useEffect(() => {
    const handleWheel = (event: WheelEvent) => {
      if (window.innerWidth < 1024) return;

      const target = event.target;

      if (!(target instanceof HTMLElement)) return;

      if (target.closest("[data-contents-scroll]")) return;

      if (
        target.closest(
          ".ant-select-dropdown, .ant-dropdown, .ant-modal-wrap, .ant-drawer, .ant-popover",
        )
      ) {
        return;
      }

      for (
        let element: HTMLElement | null = target;
        element && element !== document.body;
        element = element.parentElement
      ) {
        const { overflowY } = window.getComputedStyle(element);

        const scrollable =
          (overflowY === "auto" || overflowY === "scroll") &&
          element.scrollHeight > element.clientHeight;

        if (!scrollable) continue;

        const canScroll =
          event.deltaY > 0
            ? element.scrollTop + element.clientHeight <
              element.scrollHeight - 1
            : element.scrollTop > 0;

        if (canScroll) return;
      }

      const scrollContainer = document.querySelector<HTMLElement>(
        "[data-contents-scroll]",
      );

      if (!scrollContainer) return;

      const maxScroll =
        scrollContainer.scrollHeight - scrollContainer.clientHeight;

      if (maxScroll <= 0) return;

      const nextScrollTop = Math.max(
        0,
        Math.min(maxScroll, scrollContainer.scrollTop + event.deltaY),
      );

      if (nextScrollTop === scrollContainer.scrollTop) return;

      scrollContainer.scrollTop = nextScrollTop;
      event.preventDefault();
    };

    window.addEventListener("wheel", handleWheel, {
      passive: false,
    });

    return () => {
      window.removeEventListener("wheel", handleWheel);
    };
  }, []);

  return (
    <main
      ref={mainRef}
      dir="rtl"
      className="contentsPage relative isolate flex h-[calc(100dvh-9.5rem)] min-h-0 w-full max-w-full flex-col overflow-x-hidden overflow-y-auto bg-[#f7f8f8] [--contents-mobile-bottom-nav-height:4.5rem] [--contents-mobile-header-offset:0px] md:h-[calc(100dvh-6rem)] md:overflow-hidden md:[--contents-mobile-bottom-nav-height:0px] md:[--contents-mobile-header-offset:0px] lg:h-[calc(100dvh-6rem)] lg:overflow-hidden lg:[--contents-mobile-header-offset:6.5rem] lg:[--contents-side-width:clamp(16rem,18vw,17rem)] lg:[--contents-layout-gap:1.75rem]"
    >
      {/* Mobile quick links: the only part that scrolls away */}
      <div
        ref={quickLinksRef}
        className="mx-auto w-[calc(100%-2.5rem)] max-w-6xl shrink-0 pt-1 md:hidden"
      >
        <div className="flex w-full items-center overflow-hidden rounded-2xl bg-white px-3 py-4 shadow-cu">
          <QuickLinks variant="contents" />
        </div>
      </div>

      {/* Sticky main area */}
      <div className="contents-sticky-shell sticky top-0 flex h-full min-h-0 w-full shrink-0 flex-col bg-[#f7f8f8]">
        {/* Page header */}
        <div className="shrink-0 bg-[#f7f8f8] pt-2">
          <ContentsHeader total={total} />
        </div>

        {/* Main contents area */}
        <div className="mx-auto flex min-h-0 w-[calc(100%-2.5rem)] max-w-6xl flex-1 flex-col pb-0 pt-3 sm:pt-4 md:w-[calc(100%-5rem)] md:pb-0 lg:w-[calc(100%-5rem)] lg:max-w-[1392px] lg:pb-0 lg:pt-4">
          <div
            dir="ltr"
            className="contents-layout flex min-h-0 w-full max-w-full flex-1 flex-col gap-3 lg:grid lg:h-full lg:min-h-0 lg:grid-cols-[minmax(0,1fr)_var(--contents-side-width)] lg:grid-rows-[minmax(0,1fr)] lg:items-stretch lg:gap-(--contents-layout-gap)"
          >
            {/* Filters */}
            <aside
              dir="rtl"
              className="contents-filter-slot z-30 order-1 w-full max-w-full min-w-0 shrink-0 overflow-visible bg-[#f7f8f8] pb-3 lg:static lg:order-1 lg:col-start-2 lg:row-start-1 lg:h-full lg:min-h-0 lg:overflow-hidden lg:bg-transparent lg:pb-0"
            >
              <ContentsFilters
                base={base}
                setBase={handleBaseChange}
                level={level}
                setLevel={handleLevelChange}
                subject={subject}
                setSubject={handleSubjectChange}
                contentType={contentType}
                setContentType={handleContentTypeChange}
                sort={sort}
                setSort={handleSortChange}
                query={query}
                setQuery={(value) => {
                  setQuery(value);
                  setCurrentPage(1);
                  updateFilterQuery("q", value);
                }}
                onReset={resetFilters}
                mobileOpen={mobileFiltersOpen}
                onMobileOpenChange={handleMobileFiltersChange}
              />
            </aside>

            {/* Results */}
            <section
              dir="rtl"
              className="contents-results-slot relative order-2 flex min-h-0 w-full max-w-full min-w-0 flex-1 flex-col bg-[#f7f8f8] lg:col-start-1 lg:row-start-1 lg:h-full lg:bg-transparent"
            >
              <div
                dir="ltr"
                data-contents-scroll
                className="cu-content-scroll contents-list-scroll min-h-0 w-full max-w-full flex-1 overflow-y-auto overscroll-contain pb-4 lg:pl-2 lg:pr-1 lg:pt-1"
              >
                <div dir="rtl" className="flex min-h-full w-full flex-col">
                  <ContentsList items={filteredContents} />

                  <div className="pt-4">
                    <ContentsPagination
                      current={currentPage}
                      pageSize={pageSize}
                      total={total}
                      onChange={handlePageChange}
                      onPageSizeChange={handlePageSizeChange}
                    />
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function ContentsPage() {
  return (
    <Suspense
      fallback={
        <main dir="rtl" className="min-h-screen bg-[#f7f8f8]">
          <h1 className="sr-only">محتواهای آموزشی</h1>
        </main>
      }
    >
      <ContentsPageContent />
    </Suspense>
  );
}
