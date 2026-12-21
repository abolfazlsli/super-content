'use client'
import { Button, Empty, Skeleton, Tag, message } from "antd";
import { useEffect, useRef, useState } from "react";
import { formatDate } from "../../../../../src/services/contents";
import DashboardFilterTabs from "../../../components/widgets/DashboardFilterTabs";
import ContentsPagination from "../../../../../src/components/contents-page/ContentsPagination";
import {
    getRoleRequests,
    reviewRoleRequest,
    RoleRequest,
} from "../../../../../src/services/users";

const ROLE_LABEL: Record<string, string> = {
    students: "دانش‌آموز",
    managers: "معلم",
    admin: "مدیر",
};

const REQUEST_STATUS: Record<RoleRequest["status"], { label: string; color: string }> = {
    pendding: { label: "در انتظار", color: "orange" },
    accepted: { label: "تایید شده", color: "green" },
    rejected: { label: "رد شده", color: "red" },
};

export default function Page() {
    const fetchId = useRef(0);
    const [status, setStatus] = useState<RoleRequest["status"]>("pendding");
    const [items, setItems] = useState<RoleRequest[]>([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [loading, setLoading] = useState(true);

    const handleGetData = async () => {
        const currentFetch = ++fetchId.current;
        setLoading(true);
        const res = await getRoleRequests(
            { offset: (page - 1) * pageSize, size: pageSize },
            status
        );
        if (currentFetch !== fetchId.current) return;
        if (res.sucsess) {
            setItems(res.data.data.result);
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

    const handleReview = async (id: string, accept: boolean) => {
        const res = await reviewRoleRequest(id, accept);
        if (res.sucsess) {
            message.success(accept ? "درخواست تایید شد" : "درخواست رد شد");
            handleGetData();
        } else {
            message.error("انجام نشد");
        }
    };

    return (
        <section className="w-full rounded-3xl bg-white p-4 sm:p-5">
            <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="text-xl font-bold text-slate-800 sm:text-2xl">درخواست‌های تغییر نقش</h1>
                </div>
                <DashboardFilterTabs
                    label="وضعیت درخواست‌ها"
                    value={status}
                    onChange={(value) => {
                        setStatus(value);
                        setPage(1);
                    }}
                    options={[
                        { value: "pendding", label: "در انتظار", tone: "amber" },
                        { value: "accepted", label: "تایید شده", tone: "green" },
                        { value: "rejected", label: "رد شده", tone: "rose" },
                    ]}
                />
            </header>

            {loading ? (
                <Skeleton active />
            ) : !items.length ? (
                <Empty description="درخواستی وجود ندارد" className="dashboard-empty-state" />
            ) : (
                <div className="flex flex-col gap-3">
                    {items.map((item) => (
                        <div
                            key={item.id}
                            className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4 max-md:flex-col max-md:items-stretch"
                        >
                            <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="font-bold text-slate-800">{item.user.name}</span>
                                    <span className="text-xs text-slate-400">{item.user.phone}</span>
                                    <Tag color={REQUEST_STATUS[item.status].color} className="m-0!">
                                        {REQUEST_STATUS[item.status].label}
                                    </Tag>
                                </div>
                                <p className="mt-1 text-xs text-slate-500">
                                    درخواست نقش {ROLE_LABEL[item.role ?? ""] ?? item.role} · {formatDate(item.create_at)}
                                </p>
                                {item.message && (
                                    <p className="mt-1 text-xs text-slate-600">{item.message}</p>
                                )}
                            </div>

                            {item.status === "pendding" && (
                                <div className="flex shrink-0 gap-2 max-md:w-full max-md:justify-end">
                                    <Button type="primary" onClick={() => handleReview(item.id, true)}>
                                        تایید
                                    </Button>
                                    <Button danger onClick={() => handleReview(item.id, false)}>
                                        رد
                                    </Button>
                                </div>
                            )}
                        </div>
                    ))}

                    <ContentsPagination
                        current={page}
                        pageSize={pageSize}
                        total={total}
                        onChange={setPage}
                        onPageSizeChange={handlePageSizeChange}
                    />
                </div>
            )}
        </section>
    );
}
