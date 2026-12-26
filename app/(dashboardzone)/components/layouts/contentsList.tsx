'use client'
import { ChevronRight, ShoppingBag, X } from "lucide-react";
import { useRouter } from "next/navigation";
import type { Dispatch, SetStateAction } from "react";
import { Title } from "../../../../src/components/widgets/title";
import ResponsiveCarousel from "../../../../src/components/common/ResponsiveCarousel";
import PurchasedContentCard from "./contentsCarts";
import { Button, Empty, Skeleton } from "antd";

export type DashboardContent = {
    id: string;
    title: string;
    description?: string;
    category: string;
    instructor?: string;
    owner_id: number;
    entryType?: "free" | "free_users" | "paid";
    isOwner?: boolean;
    duration?: string;
    href: string;
};

type PurchasedContentsProps = {
    isOwnerHover: number | null;
    setAllSee: Dispatch<SetStateAction<boolean>>;
    expanded: boolean;
    contents: DashboardContent[];
    loading?: boolean;
    title?: string;
    subtitle?: string;
    emptyText?: string;
    useCarousel?: boolean;
};

export default function PurchasedContents({
    isOwnerHover,
    setAllSee,
    expanded,
    contents,
    loading = false,
    title = "محتوا های من",
    subtitle: _subtitle,
    emptyText = "محتوایی وجود ندارد",
    useCarousel = false,
}: PurchasedContentsProps) {
    const router = useRouter();

    const renderContentCard = (content: DashboardContent) => (
        <PurchasedContentCard
            isHoverOwner={isOwnerHover}
            key={content.id}
            {...content}
            compactMobile={expanded}
            onClick={() => {
                if (content.href && content.href !== "#") router.push(content.href);
            }}
        />
    );

    return (
        <div
            dir="rtl"
            className={`flex w-full flex-col rounded-3xl bg-white ${expanded
                ? "h-full min-h-0 flex-col p-3 md:p-5"
                : "p-5"
                }`}
        >

            {/* Header */}
            <div className="mb-5 flex shrink-0 flex-row items-center justify-between gap-3 max-md:gap-1.5">

                <div className="flex min-w-0 flex-1 items-center gap-3 max-md:gap-2">

                    <div className="
                        flex h-10 w-10
                        items-center justify-center
                        rounded-xl
                        bg-sky-50
                        text-sky-500
                        max-md:h-8
                        max-md:w-8
                        max-md:rounded-lg
                    ">
                        <ShoppingBag size={19} className="max-md:h-4 max-md:w-4" />
                    </div>

                    <div className="contents-list-title min-w-0 flex-1">
                        <Title text={title} />
                    </div>

                </div>

                {contents.length > 0 && (
                <div className="contents-list-action flex shrink-0 justify-end" dir="ltr">
                    <Button
                        aria-label={expanded ? "بستن" : "مشاهده همه"}
                        title={expanded ? "بستن" : "مشاهده همه"}
                        className={`flex! items-center! justify-center! whitespace-nowrap! rounded-xl! text-sky-600! transition-colors! hover:bg-sky-50! ${expanded
                            ? "size-9! p-0!"
                            : "gap-1! px-3! py-2! text-[10px]! font-bold! max-md:h-8! max-md:gap-0.5! max-md:px-2! max-md:py-1.5! max-md:text-[9px]!"
                            }`}
                        onClick={() => setAllSee((pre : boolean) => !pre)}
                    >
                        {expanded ? (
                            <X size={17} strokeWidth={2} />
                        ) : (
                            <span dir="ltr" className="inline-flex shrink-0 flex-row items-center gap-1 whitespace-nowrap [direction:ltr]">
                                <span dir="rtl">همه</span>
                                <ChevronRight size={13} />
                            </span>
                        )}
                    </Button>
                </div>
                )}

            </div>

            {loading ? (
                <Skeleton active paragraph={{ rows: 6 }} />
            ) : !contents.length ? (
                <Empty description={emptyText} className="dashboard-empty-state py-10" />
            ) : (
                useCarousel && !expanded ? (
                    <ResponsiveCarousel
                        items={contents}
                        getItemKey={(content) => content.id}
                        renderItem={renderContentCard}
                    />
                ) : (
                    <div className={`${expanded ? "min-h-0 flex-1 overflow-y-auto pb-2" : ""}`}>
                        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
                            {contents.map(renderContentCard)}
                        </div>
                    </div>
                )
            )}

        </div>
    );
}
