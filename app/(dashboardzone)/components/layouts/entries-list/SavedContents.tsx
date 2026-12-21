'use client'

import { Button, message } from "antd";
import { HeartOff } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Title } from "../../../../../src/components/widgets/title";
import { ContentItem, mapEntry } from "../../../../../src/services/contents";
import { getSavedEntries, toggleSaveEntry } from "../../../../../src/services/users";
import { EntriesList } from "./EntriesList";

export const SavedContents = () => {
    const [items, setItems] = useState<ContentItem[]>([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [loading, setLoading] = useState(true);
    const fetchId = useRef(0);

    const handleGetData = async () => {
        const currentFetch = ++fetchId.current;
        setLoading(true);
        const res = await getSavedEntries({
            offset: (page - 1) * pageSize,
            size: pageSize,
        });
        if (currentFetch !== fetchId.current) return;
        if (res.sucsess) {
            setItems(res.data.data.result.map(mapEntry));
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
    }, [page, pageSize]);

    const handlePageSizeChange = (nextPageSize: number) => {
        setPageSize(nextPageSize);
        setPage(1);
    };

    const handleRemove = async (id: string) => {
        const res = await toggleSaveEntry(id);
        if (res.sucsess) {
            message.success("از علاقه‌مندی‌ها حذف شد");
            void handleGetData();
        }
    };

    return (
        <div className="w-full rounded-3xl bg-white p-5">
            <div className="mb-5">
                <Title text="علاقه‌مندی‌ها" />
            </div>

            <EntriesList
                items={items}
                loading={loading}
                total={total}
                page={page}
                pageSize={pageSize}
                onPageChange={setPage}
                onPageSizeChange={handlePageSizeChange}
                emptyText="هنوز محتوایی به علاقه‌مندی‌ها اضافه نکرده‌اید"
                renderActions={(item) => (
                    <Button
                        danger
                        type="text"
                        icon={<HeartOff size={16} />}
                        onClick={() => handleRemove(item.id)}
                    >
                        حذف
                    </Button>
                )}
            />
        </div>
    );
};
