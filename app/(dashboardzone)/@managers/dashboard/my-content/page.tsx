'use client'
import { Button, Dropdown, Modal, message } from "antd";
import { MoreVertical, Pencil, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Title } from "../../../../../src/components/widgets/title";
import { ContentEntry, mapEntry } from "../../../../../src/services/contents";
import type { ContentItem } from "../../../../../src/services/contents";
import { getMyEntries } from "../../../../../src/services/fields";
import { EntriesList } from "../../../components/layouts/entries-list/EntriesList";
import {
    applyMockContentState,
    markMockContentDeleted,
    saveMockContentSource,
} from "../../../../../src/services/mock-content-edits";

type ListedContentItem = ContentItem & { status?: string };

export default function page() {
    const [items, setItems] = useState<ListedContentItem[]>([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [loading, setLoading] = useState(true);
    const [deleteTarget, setDeleteTarget] = useState<ListedContentItem | null>(null);
    const router = useRouter();

    useEffect(() => {
        let ignore = false;

        const handleGetData = async () => {
            setLoading(true);
            const res = await getMyEntries({
                offset: (page - 1) * pageSize,
                size: pageSize,
            });
            if (ignore) return;
            if (res.sucsess) {
                setItems(applyMockContentState(res.data.data.result.map(toItem)));
                setTotal(res.data.data.total);
            }
            setLoading(false);
        };
        void handleGetData();

        return () => {
            ignore = true;
        };
    }, [page, pageSize]);

    const handlePageSizeChange = (nextPageSize: number) => {
        setPageSize(nextPageSize);
        setPage(1);
    };

    const handleEdit = (item: ListedContentItem) => {
        saveMockContentSource(item);
        router.push(`/dashboard/my-content/${item.id}/edit`);
    };

    const handleDelete = () => {
        if (!deleteTarget) return;

        markMockContentDeleted(deleteTarget.id);
        setItems((current) => current.filter((item) => item.id !== deleteTarget.id));
        setTotal((current) => Math.max(0, current - 1));
        setDeleteTarget(null);
        message.success("\u0645\u062d\u062a\u0648\u0627 \u0628\u0647 \u0635\u0648\u0631\u062a \u0645\u0648\u0642\u062a \u062d\u0630\u0641 \u0634\u062f");
    };

    return (
        <div className="w-full rounded-3xl bg-white p-5">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <Title text="محتواهای من" />
                <Link href="/dashboard/instance-list" className="w-full sm:w-auto">
                    <Button type="primary" icon={<Plus size={16} />} className="w-full! sm:w-auto!">
                        افزودن محتوا
                    </Button>
                </Link>
            </div>

            <EntriesList
                items={items}
                loading={loading}
                total={total}
                page={page}
                pageSize={pageSize}
                onPageChange={setPage}
                onPageSizeChange={handlePageSizeChange}
                showStatus
                mobileFeatured
                showAuthor={false}
                cardClassName="border-slate-300/80 hover:border-(--primary)/35 hover:shadow-[0_12px_30px_rgba(12,137,254,0.12)]"
                renderActions={(item) => (
                    <Dropdown
                        trigger={["click"]}
                        placement="bottomLeft"
                        menu={{
                            items: [
                                {
                                    key: "edit",
                                    icon: <Pencil size={15} />,
                                    label: "\u0648\u06cc\u0631\u0627\u06cc\u0634 \u0645\u062d\u062a\u0648\u0627",
                                    onClick: () => handleEdit(item),
                                },
                                {
                                    key: "delete",
                                    danger: true,
                                    icon: <Trash2 size={15} />,
                                    label: "\u062d\u0630\u0641 \u0645\u062d\u062a\u0648\u0627",
                                    onClick: () => setDeleteTarget(item),
                                },
                            ],
                        }}
                    >
                        <button
                            type="button"
                            aria-label="\u0645\u0646\u0648\u06cc \u0645\u062d\u062a\u0648\u0627"
                            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:border-(--primary)/30 hover:bg-(--primary-light) hover:text-(--primary)"
                        >
                            <MoreVertical size={18} />
                        </button>
                    </Dropdown>
                )}
                emptyText="هنوز محتوایی ثبت نکرده‌اید"
            />

            <Modal
                open={!!deleteTarget}
                centered
                title="\u062d\u0630\u0641 \u0645\u062d\u062a\u0648\u0627"
                okText="\u062d\u0630\u0641 \u06a9\u0646"
                cancelText="\u0627\u0646\u0635\u0631\u0627\u0641"
                okButtonProps={{ danger: true }}
                onOk={handleDelete}
                onCancel={() => setDeleteTarget(null)}
            >
                <p className="text-sm leading-7 text-slate-600">
                    {"\u0622\u06cc\u0627 \u0627\u0632 \u062d\u0630\u0641 \u0645\u0648\u0642\u062a \u0645\u062d\u062a\u0648\u0627\u06cc \u00ab"}{deleteTarget?.title}{"\u00bb \u0627\u0637\u0645\u06cc\u0646\u0627\u0646 \u062f\u0627\u0631\u06cc\u062f\u061f"}
                </p>
                <p className="mt-2 text-xs text-amber-600">
                    {"\u0627\u06cc\u0646 \u062d\u0630\u0641 \u0641\u0639\u0644\u0627\u064b \u0641\u0642\u0637 \u062f\u0631 \u0647\u0645\u06cc\u0646 \u062f\u0633\u062a\u06af\u0627\u0647 \u0630\u062e\u06cc\u0631\u0647 \u0645\u06cc\u200c\u0634\u0648\u062f."}
                </p>
            </Modal>
        </div>
    )
}

function toItem(entry: ContentEntry) {
    const item = mapEntry(entry);
    return {
        ...item,
        status: entry.status,
        href: entry.status === "active" ? item.href : "#",
    };
}
