import {
  CalendarOutlined,
  EyeFilled,
  StarFilled,
  UserOutlined,
} from "@ant-design/icons";
import { FileText } from "lucide-react";
import Link from "next/link";
import { getContentVisual } from "../content/ContentCardCover";

interface ContentsCardProps {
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
  price?: number | string;
  originalPrice?: number | string;
  discount?: number;
  pages?: number;
  format?: string;
  href?: string;
}

const numberFormatter = new Intl.NumberFormat("fa-IR");
const ratingFormatter = new Intl.NumberFormat("fa-IR", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

const formatNumber = (value: number) => numberFormatter.format(value);
const formatRating = (value: number) => ratingFormatter.format(value);

const formatPrice = (value: number) => `${formatNumber(value)} تومان`;

const toValidNumber = (value?: number | string): number | undefined => {
  if (value === undefined || value === null || value === "") {
    return undefined;
  }

  const parsed = Number(value);

  return Number.isFinite(parsed) ? parsed : undefined;
};

export default function ContentsCard({
  title,
  description,
  type,
  subject,
  base,
  author,
  updatedAt,
  views = 0,
  rating,
  reviews,
  price,
  originalPrice,
  discount,
  pages,
  format,
  href = "#",
}: ContentsCardProps) {
  const visual = getContentVisual(type);

  // Normalize API values
  const currentPrice = toValidNumber(price);
  const previousPrice = toValidNumber(originalPrice);

  const hasPrice = currentPrice !== undefined;

  const hasRating =
    typeof rating === "number" &&
    Number.isFinite(rating) &&
    typeof reviews === "number";

  const hasDiscount =
    hasPrice &&
    previousPrice !== undefined &&
    previousPrice > currentPrice &&
    typeof discount === "number" &&
    Number.isFinite(discount) &&
    discount > 0;

  // Shared badges
  const badges = (
    <>
      <span
        className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2 py-1 text-[9px] font-bold sm:px-2.5 sm:text-[10px] ${visual.badgeBackground} ${visual.badgeColor}`}
      >
        <span className="text-[11px] sm:text-[13px]">{visual.icon}</span>
        <span>{type}</span>
      </span>

      {subject && (
        <span className="max-w-[30%] truncate rounded-lg bg-slate-50 px-2 py-1 text-[9px] font-medium text-slate-500 transition-colors group-hover:bg-slate-100 sm:max-w-[32%] sm:px-2.5 sm:text-[10px]">
          {subject}
        </span>
      )}

      {base && (
        <span className="max-w-[30%] truncate rounded-lg bg-slate-50 px-2 py-1 text-[9px] font-medium text-slate-500 transition-colors group-hover:bg-slate-100 sm:max-w-[32%] sm:px-2.5 sm:text-[10px]">
          {base}
        </span>
      )}

      {hasRating && (
        <span className="mr-auto inline-flex shrink-0 items-center gap-1 rounded-lg bg-amber-50 px-2 py-1 text-[9px] font-bold leading-none text-amber-600 sm:px-2.5 sm:text-[10px]">
          <StarFilled className="!m-0 !inline-block !text-[9px] !leading-none" />
          <span>{formatRating(rating)}</span>
        </span>
      )}
    </>
  );

  // Card information
  const metadata = (
    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-1.5 text-[9px] font-medium text-(--muted) sm:gap-x-4 sm:gap-y-2 sm:text-[10px]">
      {author && (
        <span className="flex min-w-0 items-center gap-1.5">
          <UserOutlined />
          <span className="max-w-[100px] truncate sm:max-w-[120px]">
            {author}
          </span>
        </span>
      )}

      {updatedAt && (
        <span className="hidden items-center gap-1.5 sm:flex">
          <CalendarOutlined />
          <span>{updatedAt}</span>
        </span>
      )}

      <span className="flex items-center gap-1.5">
        <EyeFilled />
        <span>{formatNumber(views)} بازدید</span>
      </span>

      {hasRating && reviews > 0 && (
        <span className="hidden items-center gap-1.5 sm:flex">
          <StarFilled />
          <span>{formatNumber(reviews)} نظر</span>
        </span>
      )}

      {pages !== undefined && pages > 0 && (
        <span className="hidden items-center gap-1.5 md:flex">
          <FileText size={14} />
          <span>{formatNumber(pages)} صفحه</span>
        </span>
      )}

      {format && (
        <span className="hidden rounded-md bg-slate-50 px-1.5 py-0.5 font-bold text-slate-500 md:inline-flex">
          {format}
        </span>
      )}
    </div>
  );

  // Price section
  const priceSection = hasPrice ? (
    <div className="flex shrink-0 flex-col items-end gap-0.5 text-left">
      {hasDiscount && (
        <div className="flex flex-wrap items-center justify-end gap-1.5">
          <span className="rounded-md bg-[#E8F8EF] px-1.5 py-0.5 text-[8px] font-black text-[#159447] sm:text-[9px]">
            {formatNumber(discount)}٪ تخفیف
          </span>

          <span className="text-[8px] font-medium text-slate-400 line-through sm:text-[9px]">
            {formatPrice(previousPrice)}
          </span>
        </div>
      )}

      <span className="whitespace-nowrap text-[11px] font-black text-(--primary) sm:text-xs">
        {formatPrice(currentPrice)}
      </span>
    </div>
  ) : null;

  const mobilePriceSection = hasPrice ? (
    <div className="max-md:block md:hidden">{priceSection}</div>
  ) : null;

  return (
    <Link
      href={href}
      dir="rtl"
      className={`group relative block min-w-0 overflow-hidden rounded-[1.35rem] border border-slate-200/80 bg-linear-to-l from-white via-white to-slate-50/70 p-3 shadow-[0_8px_24px_rgba(15,23,42,0.045)] transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_16px_34px_rgba(15,23,42,0.09)] sm:rounded-2xl sm:p-4 md:p-5 ${visual.border}`}
    >
      <div className="relative -mr-1 flex min-w-0 flex-col gap-2 sm:-mr-2 sm:flex-row sm:gap-4">
        {/* Mobile: badges only */}
        <div className="flex min-w-0 flex-wrap items-center gap-1 overflow-hidden rounded-xl bg-slate-50/80 px-2 py-1.5 sm:hidden">
          {badges}
        </div>

        {/* Desktop: separate icon */}
        <div
          className={`hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg shadow-sm ring-1 ring-white/80 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 sm:flex sm:h-16 sm:w-16 sm:rounded-[1.25rem] sm:text-xl ${visual.badgeBackground} ${visual.badgeColor}`}
        >
          {visual.icon}
        </div>

        {/* Main content: full width on mobile */}
        <div className="min-w-0 flex-1 max-md:mr-1">
          {/* Desktop badges */}
          <div className="mb-1.5 hidden flex-wrap items-center gap-1.5 sm:mb-2 sm:flex sm:gap-2">
            {badges}
          </div>

          {/* Title */}
          <div className="flex min-w-0 items-start justify-between gap-2">
            <h3 className="min-w-0 flex-1 line-clamp-2 text-[12px] font-black leading-5 text-(--text) transition-colors group-hover:text-(--primary) sm:text-sm sm:leading-7 md:text-[15px]">
              {title}
            </h3>
            {mobilePriceSection}
          </div>

          {/* Description */}
          {description && (
            <p className="mt-1 line-clamp-1 text-[9px] leading-4 text-(--muted) sm:mt-1.5 sm:line-clamp-2 sm:text-xs sm:leading-6">
              {description}
            </p>
          )}

          {/* Footer */}
          <div className="mt-2 border-t border-slate-100 pt-2 sm:mt-4 sm:pt-3">
            <div className="flex min-w-0 flex-wrap items-end justify-between gap-x-3 gap-y-2">
              {metadata}
              <div className="max-md:hidden">{priceSection}</div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
