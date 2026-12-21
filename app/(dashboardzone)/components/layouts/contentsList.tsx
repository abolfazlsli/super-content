'use client'
import { ChevronLeft, ShoppingBag, X } from "lucide-react";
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
            onClick={() => {
                if (content.href && content.href !== "#") router.push(content.href);
            }}
        />
    );

    return (
        <div
            dir="rtl"
            className="
                w-full
                rounded-3xl
                bg-white
                p-5
            "
        >

            {/* Header */}
            <div className="mb-5 flex flex-row items-center justify-between gap-3">

                <div className="flex min-w-0 items-center gap-3">

                    <div className="
                        flex h-10 w-10
                        items-center justify-center
                        rounded-xl
                        bg-sky-50
                        text-sky-500
                    ">
                        <ShoppingBag size={19} />
                    </div>

                    <div className="min-w-0">
                        <Title text={title} />
                    </div>

                </div>

                {contents.length > 0 && (
                <div className="flex shrink-0 justify-end" dir="ltr">
                    <Button
                        className="
                            flex!
                            items-center!
                            gap-1!
                            rounded-xl!
                            px-3 py-2!
                            text-[10px]!
                            font-bold!
                            text-sky-600!
                            transition-colors!
                            hover:bg-sky-50!
                        "
                        onClick={() => setAllSee((pre : boolean) => !pre)}
                    >
                        <span dir="rtl">{expanded ? "بستن" : "مشاهده همه"}</span>
                        {expanded ? <X size={13} /> : <ChevronLeft size={13} />}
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
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {contents.map(renderContentCard)}
                    </div>
                )
            )}

        </div>
    );
}
