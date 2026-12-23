"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";

import {
  BookOpen,
  ClipboardList,
  FileQuestion,
  LayoutGrid,
  Library,
  LibraryBig,
  MessageCircleQuestion,
  NotebookPen,
  NotebookTabs,
  Video,
  type LucideIcon,
} from "lucide-react";

import { useTaxonomy } from "../../services/taxonomy";

const typeIcons: { match: string; icon: LucideIcon }[] = [
  { match: "گنجینه", icon: LibraryBig },
  { match: "سوال", icon: FileQuestion },
  { match: "سؤال", icon: FileQuestion },
  { match: "درسنامه", icon: BookOpen },
  { match: "جزوه", icon: NotebookPen },
  { match: "آزمون", icon: NotebookTabs },
  { match: "تمرین", icon: ClipboardList },
  { match: "ویدئو", icon: Video },
  { match: "ویدیو", icon: Video },
  { match: "پرسش", icon: MessageCircleQuestion },
];

const iconOf = (name: string) =>
  typeIcons.find((item) => name.includes(item.match))?.icon ?? Library;

interface QuickLinksProps {
  compact?: boolean;
  variant?: "default" | "contents";
  mobileAutoPlay?: boolean;
}

function QuickLinksContent({
  compact = false,
  variant = "default",
  mobileAutoPlay = true,
}: QuickLinksProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const contentsVariant = variant === "contents";

  const selectedContentType =
    pathname === "/contents" ? searchParams.get("type") ?? "" : "";

  const { types } = useTaxonomy();

  const buildContentsHref = (value: string) => {
    const params = new URLSearchParams(
      pathname === "/contents" ? searchParams.toString() : "",
    );

    if (value) params.set("type", value);
    else params.delete("type");

    const query = params.toString();

    return query ? `/contents?${query}` : "/contents";
  };

  const quickLinks = [
    ...types.slice(0, 9).map((type) => ({
      id: type.id,
      title: type.name,
      icon: iconOf(type.name),
    })),
    { id: "", title: "همه محتواها", icon: LayoutGrid },
  ];

  const [mobileOffset, setMobileOffset] = useState(0);
  const mobileRailRef = useRef<HTMLDivElement>(null);
  const mobileAnimationRef = useRef<Animation | null>(null);

  useEffect(() => {
    if (
      !contentsVariant ||
      !mobileAutoPlay ||
      quickLinks.length <= 4 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const intervalTimer = window.setInterval(() => {
      if (document.hidden) return;

      const rail = mobileRailRef.current;
      if (!rail) return;

      mobileAnimationRef.current?.cancel();
      const animation = rail.animate(
        [
          { transform: "translate3d(0, 0, 0)" },
          { transform: "translate3d(-20%, 0, 0)" },
        ],
        {
          duration: 650,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "forwards",
        },
      );

      mobileAnimationRef.current = animation;
      animation.onfinish = () => {
        animation.cancel();
        mobileAnimationRef.current = null;
        setMobileOffset((current) => (current + 1) % quickLinks.length);
      };
    }, 1800);

    return () => {
      window.clearInterval(intervalTimer);
      mobileAnimationRef.current?.cancel();
      mobileAnimationRef.current = null;
    };
  }, [contentsVariant, mobileAutoPlay, quickLinks.length]);

  const mobileItems =
    quickLinks.length > 4
      ? Array.from({ length: 5 }, (_, index) =>
          quickLinks[(mobileOffset + index) % quickLinks.length],
        )
      : quickLinks;

  const containerClassName = contentsVariant
    ? "w-full"
    : compact
      ? "w-full"
      : "mx-auto w-full max-w-[1440px] px-4 py-4 md:flex md:justify-center md:gap-7 md:overflow-x-auto md:[scrollbar-width:none] md:[&::-webkit-scrollbar]:hidden";

  const listClassName = contentsVariant
    ? "grid h-full w-full grid-cols-5 grid-rows-2 items-center gap-x-2 gap-y-3 sm:gap-x-3 sm:gap-y-3 lg:flex lg:h-full lg:w-full lg:items-center lg:justify-between lg:gap-0"
    : compact
      ? "flex h-10 w-full items-center gap-1"
      : "grid grid-cols-5 gap-3 sm:gap-4 md:flex md:shrink-0 md:gap-7 max-[1199px]:!grid max-[1199px]:!w-full max-[1199px]:!grid-cols-5 max-[1199px]:!grid-rows-2 max-[1199px]:!gap-x-4 max-[1199px]:!gap-y-3";

  return (
    <div dir="rtl" className={containerClassName}>
      {contentsVariant && (
        <div className="w-full overflow-hidden md:hidden">
          <div
            ref={mobileRailRef}
            dir="ltr"
            className="flex w-[125%] items-start"
            style={{
              willChange: "transform",
            }}
          >
            {mobileItems.map((item) => {
              const Icon = item.icon;
              const isSelected =
                pathname === "/contents" &&
                item.id === selectedContentType;
              const href = buildContentsHref(item.id);

              return (
                <Link
                  key={item.id || "all"}
                  href={href}
                  className={`group flex w-1/5 shrink-0 basis-1/5 select-none flex-col items-center justify-center gap-1 text-center px-0.5 ${
                    isSelected ? "text-(--primary)" : ""
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                      isSelected
                        ? "bg-(--primary-light) text-(--primary)"
                        : "bg-neutral-100 text-(--primary)"
                    }`}
                  >
                    <Icon size={21} strokeWidth={1.8} />
                  </span>

                  <span
                    className={`w-full truncate whitespace-nowrap text-[9px] font-semibold leading-4 ${
                      isSelected
                        ? "text-(--primary)"
                        : "text-neutral-700"
                    }`}
                  >
                    {item.title}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      <div
        className={`${contentsVariant ? "hidden lg:flex " : ""}${listClassName}`}
      >
        {quickLinks.map((item) => {
          const Icon = item.icon;
          const isSelected =
            pathname === "/contents" && item.id === selectedContentType;
          const href = buildContentsHref(item.id);

          return (
            <Link
              key={item.id || "all"}
              href={href}
              className={
                contentsVariant
                  ? `group flex min-w-0 select-none flex-col items-center justify-center gap-1 text-center lg:flex-1 ${
                      isSelected ? "text-(--primary)" : ""
                    }`
                  : compact
                    ? `group flex min-w-0 flex-1 flex-row items-center justify-center gap-1.5 text-center ${
                        isSelected ? "text-(--primary)" : ""
                      }`
                    : `group flex w-full select-none flex-col items-center gap-2 text-center md:w-[72px] md:shrink-0 max-[1199px]:!w-full ${
                        isSelected ? "text-(--primary)" : ""
                      }`
              }
            >
              <span
                className={
                  contentsVariant
                    ? `flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-200 sm:h-11 sm:w-11 ${
                        isSelected
                          ? "bg-(--primary-light) text-(--primary)"
                          : "bg-neutral-100 text-(--primary) group-hover:-translate-y-0.5 group-hover:bg-(--primary-hover)"
                      }`
                    : compact
                      ? `flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                          isSelected
                            ? "bg-(--primary-light) text-(--primary)"
                            : "bg-neutral-100 text-(--primary) group-hover:-translate-y-0.5 group-hover:bg-(--primary-hover)"
                        }`
                      : `flex h-14 w-14 items-center justify-center rounded-full transition-all duration-200 ${
                          isSelected
                            ? "bg-(--primary-light) text-(--primary)"
                            : "bg-neutral-100 text-(--primary) group-hover:-translate-y-0.5 group-hover:bg-(--primary-hover) group-hover:!text-(--primary)"
                        }`
                }
              >
                <Icon
                  size={contentsVariant ? 24 : compact ? 21 : 28}
                  strokeWidth={1.8}
                />
              </span>

              <span
                className={
                  contentsVariant
                    ? `w-full truncate whitespace-nowrap text-[10px] font-semibold leading-4 transition-colors sm:text-[11px] ${
                        isSelected
                          ? "text-(--primary)"
                          : "text-neutral-700 group-hover:text-(--primary)"
                      }`
                    : compact
                      ? `max-w-full truncate whitespace-nowrap text-[10px] font-semibold leading-4 transition-colors ${
                          isSelected
                            ? "text-(--primary)"
                            : "text-neutral-700 group-hover:text-(--primary)"
                        }`
                      : `w-full whitespace-nowrap text-xs font-medium leading-5 transition-colors ${
                          isSelected
                            ? "text-(--primary)"
                            : "text-neutral-700 group-hover:text-(--primary)"
                        }`
                }
              >
                {item.title}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default function QuickLinks(props: QuickLinksProps) {
  return (
    <Suspense fallback={null}>
      <QuickLinksContent {...props} />
    </Suspense>
  );
}
