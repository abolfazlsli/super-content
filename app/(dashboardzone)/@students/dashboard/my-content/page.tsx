'use client'
import { Button } from "antd";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Title } from "../../../../../src/components/widgets/title";
import { ContentItem, mapEntry } from "../../../../../src/services/contents";
import { getPurchasedEntries } from "../../../../../src/services/users";
import { EntriesList } from "../../../components/layouts/entries-list/EntriesList";

export default function page() {
    const [items, setItems] = useState<ContentItem[]>([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let ignore = false;

        const handleGetData = async () => {
            setLoading(true);
            const res = await getPurchasedEntries({
                offset: (page - 1) * pageSize,
                size: pageSize,
            });
            if (ignore) return;
            if (res.sucsess) {
                setItems(res.data.data.result.map(mapEntry));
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

    return (
        <div className="w-full rounded-3xl bg-white p-5">
            <div className="mb-5 flex items-center justify-between">
                <Title text="محتواهای من" />
                <Link href="/contents">
                    <Button type="primary">مشاهده محتواها</Button>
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
                mobileFeatured
                emptyText="هنوز محتوایی خریداری نکرده‌اید"
            />
        </div>
    )
}
