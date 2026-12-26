"use client";

import { Button } from "antd";
import Link from "next/link";

import ResponsiveCarousel from "../common/ResponsiveCarousel";
import ContentCard from "../content/ContentCard";
import { toCardProps, useHomeContents } from "./useHomeContents";
import { useDeferredInView } from "../../hooks/useDeferredInView";

export default function PopularContents() {
  const { ref, inView } = useDeferredInView();
  const { items, loading } = useHomeContents("best", 12, inView);

  if (!loading && !items.length) return null;

  return (
    <section
      ref={ref}
      dir="rtl"
      className="belowFoldSection mx-auto w-full max-w-[1440px] px-4 py-6 md:px-6"
    >
      <div className="mb-5 flex items-end justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-xl font-bold text-slate-900 md:text-2xl">
            محتواهای محبوب
          </h2>

          <p className="mt-2 hidden text-sm text-slate-500 md:block">
            محتواهایی که این روزها بیشتر از همه مورد توجه کاربران هستند
          </p>
        </div>

        {items.length > 4 && (
          <>
            <Button
              type="link"
              href="/contents?sort=best"
              className="px-0! text-xs! font-semibold! text-(--primary)! md:hidden!"
            >
              مشاهده همه محتواها
            </Button>

            <Button
              type="link"
              href="/contents?sort=best"
              className="hidden! px-0! text-sm! font-semibold! text-(--primary)! md:block!"
            >
              مشاهده همه
            </Button>
          </>
        )}
      </div>

      <ResponsiveCarousel
        items={items}
        getItemKey={(content) => content.id}
        renderItem={(content) => (
          <Link href={content.href} className="block h-full">
            <ContentCard content={toCardProps(content) as any} />
          </Link>
        )}
      />
    </section>
  );
}
