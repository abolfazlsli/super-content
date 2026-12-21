'use client'

import { Empty, Skeleton, Tag } from "antd";
import Link from "next/link";
import { FileText } from "lucide-react";
import { ContentItem } from "../../../../../src/services/contents";
import { safeHttpUrl } from "../../../../../src/utils/url";
import ContentsPagination from "../../../../../src/components/contents-page/ContentsPagination";

export const STATUS_META: Record<string, { label: string; color: string }> = {
    active: { label: "تایید شده", color: "green" },
    pendding: { label: "در انتظار تایید", color: "orange" },
    disactive: { label: "رد شده", color: "red" },
};

const ENTRY_TYPE_LABEL: Record<string, string> = {
    free: "رایگان",
    free_users: "رایگان برای کاربران",
    paid: "پولی",
};

const formatPrice = (value: number) =>
    `${new Intl.NumberFormat("fa-IR").format(value)} تومان`;

type EntriesListProps = {
    items: (ContentItem & { status?: string })[];
    loading: boolean;
    total: number;
    page: number;
    pageSize: number;
    onPageChange: (page: number) => void;
    onPageSizeChange: (pageSize: number) => void;
    emptyText: string;
    showStatus?: boolean;
    linkable?: boolean;
    mobileFeatured?: boolean;
    showAuthor?: boolean;
    cardClassName?: string;
    renderActions?: (item: ContentItem & { status?: string }) => React.ReactNode;
};

export const EntriesList = ({
    items,
    loading,
    total,
    page,
    pageSize,
    onPageChange,
    onPageSizeChange,
    emptyText,
    showStatus = false,
    linkable = true,
    mobileFeatured = false,
    showAuthor = true,
    cardClassName = "",
    renderActions,
}: EntriesListProps) => {
    if (loading) {
        return <Skeleton active paragraph={{ rows: 6 }} />;
    }

    if (!items.length) {
        return <Empty description={emptyText} className="dashboard-empty-state py-10" />;
    }

    return (
        <div dir="rtl" className="flex w-full flex-col gap-3">
            {items.map((item) => {
                const bannerUrl = safeHttpUrl(item.bannerUrl);
                const entryTypeText = item.entryType === "paid"
                    ? formatPrice(item.price)
                    : ENTRY_TYPE_LABEL[item.entryType];
                const entryMeta = (
                    <>
                        <Tag color="blue" className="m-0! max-md:max-w-full max-md:truncate max-md:rounded-lg! max-md:px-2! max-md:py-0.5! max-md:text-[10px]!">{item.type}</Tag>
                        {item.categories.map((category) => (
                            <Tag key={category.id} className="m-0! max-md:max-w-full max-md:truncate max-md:rounded-lg! max-md:px-2! max-md:py-0.5! max-md:text-[10px]!">{category.name}</Tag>
                        ))}
                        {showStatus && item.status && (
                            <Tag color={STATUS_META[item.status]?.color} className="m-0! max-md:max-w-full max-md:truncate max-md:rounded-lg! max-md:px-2! max-md:py-0.5! max-md:text-[10px]!">
                                {STATUS_META[item.status]?.label ?? item.status}
                            </Tag>
                        )}
                    </>
                );
                const freeEntryBadge = item.entryType !== "paid" ? (
                    <span className="inline-flex shrink-0 items-center rounded-xl bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-600">
                        {entryTypeText}
                    </span>
                ) : null;
                const body = (
                    <div className={`relative flex min-w-0 flex-1 items-center gap-4 ${mobileFeatured ? "max-md:items-start max-md:gap-3" : ""}`}>
                        {bannerUrl ? (
                            <img
                                src={bannerUrl}
                                alt={item.title}
                                loading="lazy"
                                decoding="async"
                                className={`h-14 w-14 shrink-0 rounded-2xl object-cover ${mobileFeatured ? "max-md:h-16 max-md:w-16 max-md:rounded-[1.25rem] max-md:ring-4 max-md:ring-white" : ""}`}
                            />
                        ) : (
                            <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-(--primary-light) text-(--primary) ${mobileFeatured ? "max-md:h-16 max-md:w-16 max-md:rounded-[1.25rem] max-md:ring-4 max-md:ring-white" : ""}`}>
                                <FileText size={22} />
                            </div>
                        )}

                        <div className="min-w-0 flex-1">
                            <div className="mb-1 flex w-full flex-wrap items-center gap-1.5 max-md:hidden max-md:gap-1">
                                {entryMeta}
                                {freeEntryBadge}
                            </div>

                            <div className="flex min-w-0 items-center gap-2">
                                <h3 className={`min-w-0 flex-1 truncate text-sm font-bold text-slate-800 ${mobileFeatured ? "max-md:line-clamp-2 max-md:whitespace-normal max-md:leading-5" : ""}`}>
                                    {item.title}
                                </h3>
                                {mobileFeatured && <span className="shrink-0 md:hidden">{freeEntryBadge}</span>}
                            </div>

                            <p className={`mt-1 truncate text-xs text-slate-400 ${mobileFeatured ? "max-md:mt-1.5" : ""}`}>
                                {(showAuthor ? [item.author, item.updatedAt] : [item.updatedAt]).filter(Boolean).join(" · ")}
                            </p>
                        </div>

                        <div className={`shrink-0 text-left text-xs font-bold text-(--primary) ${mobileFeatured ? "max-md:hidden" : ""}`}>
                            {item.entryType === "paid" ? entryTypeText : null}
                        </div>
                    </div>
                );

                return (
                    <div
                        key={item.id}
                        className={`flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3 transition-shadow hover:shadow-cu max-md:flex-col max-md:items-stretch ${mobileFeatured ? "max-md:relative max-md:overflow-hidden max-md:rounded-[1.35rem] max-md:border-slate-200/80 max-md:bg-gradient-to-br max-md:from-white max-md:to-slate-50 max-md:p-3.5 max-md:shadow-[0_8px_24px_rgba(15,23,42,0.06)]" : ""} ${cardClassName}`}
                    >
                        {mobileFeatured && (
                            <div className={`hidden w-full items-center justify-center gap-1.5 rounded-xl bg-slate-50/80 px-2 py-1.5 max-md:gap-1 max-md:pl-12 ${1 + item.categories.length + (showStatus && item.status ? 1 : 0) > 4 ? "max-md:grid max-md:grid-flow-col max-md:grid-rows-2 max-md:auto-cols-fr max-md:justify-items-center" : "max-md:flex max-md:flex-wrap"}`}>
                                {entryMeta}
                            </div>
                        )}
                        {linkable ? (
                            <Link href={item.href} className="flex min-w-0 flex-1">
                                {body}
                            </Link>
                        ) : (
                            body
                        )}

                        {renderActions && (
                            <div className={mobileFeatured
                                ? "flex shrink-0 items-center gap-2 max-md:absolute max-md:left-3.5 max-md:top-3.5 max-md:z-20"
                                : "flex shrink-0 items-center gap-2 max-md:justify-end"}>
                                {renderActions(item)}
                            </div>
                        )}
                    </div>
                );
            })}

            <div className="pt-2">
                <ContentsPagination
                    current={page}
                    pageSize={pageSize}
                    total={total}
                    onChange={(nextPage) => onPageChange(nextPage)}
                    onPageSizeChange={onPageSizeChange}
                />
            </div>
        </div>
    );
};
