import ContentCard from "../../../../src/components/content/ContentCard";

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
  onClick?: () => void;
}

export default function PurchasedContentCard({
  id,
  title,
  description,
  category,
  owner_id,
  entryType,
  isOwner = false,
  isHoverOwner,
  onClick,
}: PurchasedContentCardProps) {
  const isActiveOwner = owner_id === isHoverOwner;
  const hasOwnerHover = isHoverOwner !== null;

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
  );
}
