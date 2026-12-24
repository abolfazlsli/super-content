import ContentsCard from "./ContentsCard";
import { SearchX } from "lucide-react";

export interface ContentsListItem {
  id: number | string;
  title: string;
  description?: string;
  type: string;
  subject?: string;
  base?: string;
  author?: string;
  updatedAt?: string;
  views?: number;
  rating?: number;
  reviews?: number;
  price?: number;
  originalPrice?: number;
  discount?: number;
  pages?: number;
  format?: string;
  href?: string;
}

interface ContentsListProps {
  items: ContentsListItem[];
}

export default function ContentsList({ items }: ContentsListProps) {
  if (!items.length) {
    return (
      <div className="flex h-full min-h-full w-full flex-1 flex-col pb-4">
        <div
          dir="rtl"
          className="flex min-h-full w-full flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-(--border) bg-white px-5 text-center shadow-cu sm:px-6"
        >
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-(--primary-light) text-2xl text-(--primary)">
            <SearchX size={28} strokeWidth={2.2} />
          </div>

          <h3 className="text-base font-black text-(--text)">
            محتوایی پیدا نشد
          </h3>

          <p className="mt-2 max-w-md text-xs leading-6 text-(--muted)">
            فیلترهای انتخاب‌شده نتیجه‌ای نداشتند. فیلترها را تغییر بده یا دوباره
            جستجو کن.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div dir="rtl" className="flex min-h-full w-full flex-1 flex-col gap-3">
      {items.map((item, index) => (
        <div
          key={item.id}
          className="contents-card-enter shrink-0"
          style={{ animationDelay: `${Math.min(index, 5) * 55}ms` }}
        >
          <ContentsCard
            title={item.title}
            description={item.description}
            type={item.type}
            subject={item.subject}
            base={item.base}
            author={item.author}
            updatedAt={item.updatedAt}
            views={item.views}
            rating={item.rating}
            reviews={item.reviews}
            price={item.price}
            originalPrice={item.originalPrice}
            discount={item.discount}
            pages={item.pages}
            format={item.format}
            href={item.href}
          />
        </div>
      ))}
    </div>
  );
}
