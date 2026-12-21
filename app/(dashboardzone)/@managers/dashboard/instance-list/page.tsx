"use client";

import {
    BookOutlined,
    FileTextOutlined,
} from "@ant-design/icons";
import { Empty, Skeleton } from "antd";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getInstancese } from "../../../../../src/services/fields";
import ContentsPagination from "../../../../../src/components/contents-page/ContentsPagination";

const copy = {
    eyebrow: "\u0645\u062d\u062a\u0648\u0627\u06cc \u0622\u0645\u0648\u0632\u0634\u06cc",
    title: "\u062f\u0633\u062a\u0647\u200c\u0628\u0646\u062f\u06cc \u0645\u062d\u062a\u0648\u0627",
    description: "\u0646\u0648\u0639 \u0645\u062d\u062a\u0648\u0627\u06cc\u06cc \u06a9\u0647 \u0645\u06cc\u200c\u062e\u0648\u0627\u0647\u06cc\u062f \u0645\u062f\u06cc\u0631\u06cc\u062a \u06a9\u0646\u06cc\u062f \u0631\u0627 \u0627\u0646\u062a\u062e\u0627\u0628 \u06a9\u0646\u06cc\u062f.",
    total: "\u062a\u0639\u062f\u0627\u062f \u062f\u0633\u062a\u0647\u200c\u0628\u0646\u062f\u06cc",
    empty: "\u062f\u0633\u062a\u0647\u200c\u0628\u0646\u062f\u06cc\u200c\u0627\u06cc \u0648\u062c\u0648\u062f \u0646\u062f\u0627\u0631\u062f",
    caption: "\u0645\u0634\u0627\u0647\u062f\u0647 \u0648 \u0645\u062f\u06cc\u0631\u06cc\u062a \u0645\u062d\u062a\u0648\u0627",
};

const persianDigits = "\u06f0\u06f1\u06f2\u06f3\u06f4\u06f5\u06f6\u06f7\u06f8\u06f9";
const formatCount = (value: number) =>
    String(value).replace(/\d/g, (digit) => persianDigits[Number(digit)]);

type InstanceListItem = {
    id: string;
    name: string;
    caption?: string | null;
};

export default function Page() {
    const [pageData, setPageData] = useState<InstanceListItem[]>([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [loading, setLoading] = useState(true);
    const fetchId = useRef(0);

    const handleGetPageData = async () => {
        const currentFetch = ++fetchId.current;
        setLoading(true);
        try {
            const res = await getInstancese({
                offset: (page - 1) * pageSize,
                size: pageSize,
            });

            if (currentFetch !== fetchId.current) return;

            if (res.sucsess) {
                setPageData(res.data.data.result);
                setTotal(res.data.data.total);
            } else {
                setPageData([]);
                setTotal(0);
            }
        } finally {
            if (currentFetch === fetchId.current) setLoading(false);
        }
    };

    useEffect(() => {
        void handleGetPageData();
        return () => { fetchId.current += 1; };
    }, [page, pageSize]);

    const handlePageSizeChange = (nextPageSize: number) => {
        setPageSize(nextPageSize);
        setPage(1);
    };

    return (
        <div dir="rtl" className="min-h-full w-full min-w-0">
            <header className="mb-5 px-3 pt-3 sm:mb-7 sm:px-5 sm:pt-5">
                <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0">
                        <div className="mb-2 flex items-center gap-2 sm:mb-3 sm:gap-3">
                            <span className="size-1.5 shrink-0 rounded-full bg-(--primary) sm:size-2" />
                            <span className="truncate text-xs font-bold text-(--primary) sm:text-sm">
                                {copy.eyebrow}
                            </span>
                        </div>

                        <h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
                            {copy.title}
                        </h1>

                        <p className="mt-1.5 max-w-xl text-xs leading-6 text-slate-500 sm:mt-2 sm:text-sm">
                            {copy.description}
                        </p>
                    </div>

                    {!loading && pageData.length > 0 && (
                        <div className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-2xl border border-slate-200/80 bg-white px-4 py-2.5 shadow-[0_8px_24px_rgba(15,23,42,0.05)] sm:flex sm:px-5 sm:py-3">
                            <span className="text-[11px] font-semibold text-slate-400">
                                {copy.total}
                            </span>
                            <strong className="text-lg font-black text-slate-800 sm:text-xl">
                                {formatCount(total)}
                            </strong>
                        </div>
                    )}
                </div>
            </header>

            {loading ? (
                <div className="grid grid-cols-1 gap-2.5 px-3 sm:grid-cols-2 sm:gap-4 sm:px-5 lg:grid-cols-3 xl:grid-cols-4">
                    {Array.from({ length: 8 }).map((_, index) => (
                        <div
                            key={index}
                            className="rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-[0_8px_24px_rgba(15,23,42,0.04)] sm:rounded-[1.25rem] sm:p-4"
                        >
                            <Skeleton active title={{ width: "42%" }} paragraph={{ rows: 1, width: "75%" }} />
                        </div>
                    ))}
                </div>
            ) : pageData.length === 0 ? (
                <div className="mx-3 flex min-h-64 items-center justify-center rounded-3xl border border-dashed border-slate-200 bg-white sm:mx-5 sm:min-h-80">
                    <Empty description={copy.empty} className="dashboard-empty-state" />
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-2.5 px-3 sm:grid-cols-2 sm:gap-4 sm:px-5 lg:grid-cols-3 xl:grid-cols-4">
                    {pageData.map((item) => {
                        const isFile = item.name.includes("\u062c\u0632\u0648\u0647");

                        return (
                            <Link
                                key={item.id}
                                href={`/dashboard/instance-form/${item.id}`}
                                className="group relative block min-w-0 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.045)] transition-[background-color,transform,box-shadow,border-color] duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50/70 hover:shadow-[0_16px_34px_rgba(15,23,42,0.1)] sm:rounded-[1.25rem]"
                            >
                                <div className="relative flex min-w-0 items-center gap-3 p-3 sm:justify-center sm:gap-3.5 sm:p-4">
                                    <div
                                        className={`flex size-10 shrink-0 items-center justify-center rounded-[0.85rem] ring-1 transition-all duration-300 group-hover:scale-105 sm:size-12 sm:rounded-2xl ${
                                            isFile
                                                ? "bg-amber-50 text-amber-600 ring-amber-100"
                                                : "bg-sky-50 text-(--primary) ring-sky-100"
                                        }`}
                                    >
                                        {isFile ? (
                                            <FileTextOutlined className="text-lg sm:text-xl" />
                                        ) : (
                                            <BookOutlined className="text-lg sm:text-xl" />
                                        )}
                                    </div>

                                    <div className="min-w-0 flex-1 sm:w-auto sm:max-w-[70%] sm:flex-none">
                                        <h2 className="truncate text-sm font-black tracking-tight text-slate-800 transition-colors duration-300 group-hover:text-(--primary) sm:text-[15px]">
                                            {item.name}
                                        </h2>
                                        <p className="mt-1 truncate text-[10px] font-medium text-slate-400 sm:text-xs">
                                            {item.caption || copy.caption}
                                        </p>
                                    </div>

                                </div>

                            </Link>
                        );
                    })}
                </div>
            )}

            {!loading && (
                <div className="px-3 pt-4 sm:px-5">
                    <ContentsPagination
                        current={page}
                        pageSize={pageSize}
                        total={total}
                        onChange={setPage}
                        onPageSizeChange={handlePageSizeChange}
                    />
                </div>
            )}
        </div>
    );
}
