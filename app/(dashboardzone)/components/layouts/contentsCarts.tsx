import ContentCard from "../../../../src/components/content/ContentCard";
import { getContentVisual } from "../../../../src/components/content/ContentCardCover";

interface PurchasedContentCardProps {
  id?: string;
  title: string;
  description?: string;
  category: string;
  instructor?: string;
  progress?: number;
  duration?: string;
  lessons?: number;
  owner_id: number;
  entryType?: "free" | "free_users" | "paid";
  isOwner?: boolean;
  isHoverOwner: number | null;
  compactMobile?: boolean;
  onClick?: () => void;
}

export default function PurchasedContentCard({
  id,
  title,
  description,
  category,
  instructor,
  owner_id,
  entryType,
  isOwner = false,
  isHoverOwner,
  compactMobile = false,
  onClick,
}: PurchasedContentCardProps) {
  const isActiveOwner = owner_id === isHoverOwner;
  const hasOwnerHover = isHoverOwner !== null;
  const visual = getContentVisual(category);

  return (
    <div
      dir="rtl"
      data-owner-id={owner_id}
      className={`min-w-0 transition-opacity duration-300 ${
        isActiveOwner
          ? "opacity-100"
          : hasOwnerHover
            ? "opacity-40"
            : "opacity-100"
      }`}
    >
      {compactMobile && (
        <article
          dir="rtl"
          role={onClick ? "button" : undefined}
          tabIndex={onClick ? 0 : undefined}
          aria-label={title}
          onClick={onClick}
          onKeyDown={(event) => {
            if (onClick && (event.key === "Enter" || event.key === " ")) {
              event.preventDefault();
              onClick();
            }
          }}
          className="group overflow-hidden rounded-[18px] border border-slate-200/80 bg-white text-right shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-0.5 hover:border-(--primary)/30 hover:shadow-[0_14px_30px_rgba(15,23,42,0.1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary) md:hidden"
        >
          <div className={`relative flex h-24 items-center justify-center overflow-hidden ${visual.background}`}>
            <div className={`absolute -right-7 -top-8 h-20 w-20 rounded-full ${visual.accent}`} />
            <div className={`absolute -bottom-10 -left-7 h-24 w-24 rounded-full ${visual.accent}`} />
            <span className={`relative text-[2.4rem] ${visual.iconColor} transition-transform duration-300 group-hover:scale-110`}>
              {visual.icon}
            </span>
          </div>

          <div className="flex min-h-[7.25rem] flex-col p-2.5">
            <span className={`mb-1.5 w-fit max-w-full truncate rounded-md px-2 py-1 text-[9px] font-bold ${visual.badgeBackground} ${visual.badgeColor}`}>
              {category}
            </span>
            <h3 className="line-clamp-2 min-h-9 text-[11px] font-extrabold leading-5 text-slate-800 transition-colors group-hover:text-(--primary)">
              {title}
            </h3>
            {instructor && (
              <span className="mt-auto truncate pt-1.5 text-[9px] font-medium text-slate-400">
                {instructor}
              </span>
            )}
          </div>
        </article>
      )}

      <div className={compactMobile ? "hidden md:block" : "block"}>
      <ContentCard
        content={{
          id: id ?? owner_id,
          title,
          type: category,
          ...(description ? { author: description } : {}),
        }}
        statusLabel="خریداری شده"
        onClick={onClick}
        hideStatusLabel={isOwner || entryType !== "paid"}
        contentClassName="lg:py-5"
      />
      </div>
    </div>
  );
}
