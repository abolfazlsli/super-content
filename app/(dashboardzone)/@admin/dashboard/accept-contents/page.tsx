'use client'
import { Button, Modal, message } from "antd";
import { Check, Eye, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Title } from "../../../../../src/components/widgets/title";
import { ContentItem, mapEntry } from "../../../../../src/services/contents";
import { getEntriesByStatus, setEntryStatus } from "../../../../../src/services/users";
import { safeHttpUrl } from "../../../../../src/utils/url";
import { EntriesList } from "../../../components/layouts/entries-list/EntriesList";
import DashboardFilterTabs from "../../../components/widgets/DashboardFilterTabs";

type Status = "pendding" | "active" | "disactive";
type Item = ContentItem & { status: Status };

export default function Page() {
    const [status, setStatus] = useState<Status>("pendding");
    const [items, setItems] = useState<Item[]>([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [loading, setLoading] = useState(true);
    const [preview, setPreview] = useState<Item | null>(null);
    const fetchId = useRef(0);

    const handleGetData = async () => {
        const currentFetch = ++fetchId.current;
        setLoading(true);
        const res = await getEntriesByStatus(
            { offset: (page - 1) * pageSize, size: pageSize },
            status
        );
        if (currentFetch !== fetchId.current) return;
        if (res.sucsess) {
            setItems(
                res.data.data.result.map((entry) => ({
                    ...mapEntry(entry),
                    status: entry.status,
                }))
            );
            setTotal(res.data.data.total);
        } else {
            setItems([]);
            setTotal(0);
        }
        setLoading(false);
    };

    useEffect(() => {
        void handleGetData();
        return () => { fetchId.current += 1; };
    }, [page, pageSize, status]);

    const handlePageSizeChange = (nextPageSize: number) => {
        setPageSize(nextPageSize);
        setPage(1);
    };

    const handleSetStatus = async (id: string, next: "active" | "disactive") => {
        const res = await setEntryStatus(id, next);
        if (res.sucsess) {
            message.success(next === "active" ? "محتوا تایید شد" : "محتوا رد شد");
            setPreview(null);
            void handleGetData();
        } else {
            message.error("تغییر وضعیت انجام نشد");
        }
    };

    return (
        <div className="w-full rounded-3xl bg-white p-5">
            <div className="mb-5 flex items-center justify-between gap-3 max-md:flex-col max-md:items-start">
                <Title text="تایید محتوا" />
                <DashboardFilterTabs
                    label="وضعیت محتواها"
                    value={status}
                    onChange={(value) => {
                        setStatus(value);
                        setPage(1);
                    }}
                    options={[
                        { value: "pendding", label: "در انتظار", tone: "amber" },
                        { value: "active", label: "تایید شده", tone: "green" },
                        { value: "disactive", label: "رد شده", tone: "rose" },
                    ]}
                />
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
                cardClassName="border-slate-300/90"
                emptyText="محتوایی در این وضعیت وجود ندارد"
                renderActions={(item) => (
                    <>
                        <Button icon={<Eye size={16} />} onClick={() => setPreview(item as Item)}>
                            مشاهده
                        </Button>
                        {item.status !== "active" && (
                            <Button
                                type="primary"
                                icon={<Check size={16} />}
                                onClick={() => handleSetStatus(item.id, "active")}
                            >
                                تایید
                            </Button>
                        )}
                        {item.status !== "disactive" && (
                            <Button
                                danger
                                icon={<X size={16} />}
                                onClick={() => handleSetStatus(item.id, "disactive")}
                            >
                                رد
                            </Button>
                        )}
                    </>
                )}
            />

            <Modal
                open={!!preview}
                onCancel={() => setPreview(null)}
                title={preview?.title}
                footer={null}
            >
                {preview && (
                    <div className="flex flex-col gap-3 text-sm">
                        {safeHttpUrl(preview.bannerUrl) && (
                            <img src={safeHttpUrl(preview.bannerUrl)} alt={preview.title} loading="lazy" decoding="async" className="max-h-60 w-full rounded-2xl object-cover" />
                        )}
                        {preview.description && <p className="text-slate-600">{preview.description}</p>}
                        <div className="flex flex-col gap-1.5">
                            {preview.details.map((detail) => (
                                <div key={detail.label} className="flex justify-between gap-3 border-b border-slate-50 pb-1.5">
                                    <span className="text-slate-400">{detail.label}</span>
                                    <span className="font-bold text-slate-700">{detail.value}</span>
                                </div>
                            ))}
                        </div>
                        {preview.files.map((file) => {
                            const url = safeHttpUrl(file.url);
                            if (!url) return null;

                            return (
                                <a key={file.id} href={url} target="_blank" rel="noopener noreferrer" className="text-(--primary) font-bold">
                                    {file.fieldName}: {file.name}
                                </a>
                            );
                        })}
                    </div>
                )}
            </Modal>
        </div>
    )
}
