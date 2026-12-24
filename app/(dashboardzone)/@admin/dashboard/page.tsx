'use client'
import { FileClock, Plus, UserRoundCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { ActionCart } from "../../components/widgets/actions-cart";
import { ActionsCarts } from "../../components/data/actions-carts";
import { DashboardSummaryCard } from "../../components/widgets/DashboardSummaryCard";
import { getEntriesByStatus, getRoleRequests } from "../../../../src/services/users";

export default function Page() {
    const [roleRequests, setRoleRequests] = useState<number | null>(null)
    const [newContents, setNewContents] = useState<number | null>(null)

    useEffect(() => {
        let ignore = false

        getRoleRequests({ offset: 0, size: 1 }, "pendding").then((res) => {
            if (!ignore && res.sucsess) setRoleRequests(res.data.data.total)
        })
        getEntriesByStatus({ offset: 0, size: 1 }, "pendding").then((res) => {
            if (!ignore && res.sucsess) setNewContents(res.data.data.total)
        })

        return () => {
            ignore = true
        }
    }, [])

    const formatCount = (value: number | null) =>
        value === null ? "-" : new Intl.NumberFormat("fa-IR").format(value)

    return (
        <div className="dashboard-page flex min-h-full w-full flex-col md:h-full md:min-h-0 md:overflow-hidden">
            <section aria-label="خلاصه داشبورد" className="dashboard-summary-grid grid w-full grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3 md:flex-none max-md:flex-1 max-md:min-h-0">
                {[
                    {
                        href: "/dashboard/instance-list",
                        title: "افزودن محتوا",
                        detail: "محتوای تازه بسازید",
                        value: "شروع",
                        icon: Plus,
                        background: "#d0f0fe",
                        accent: "#0875a5",
                    },
                    {
                        href: "/dashboard/accept-roles",
                        title: "کاربران در انتظار نقش",
                        detail: "درخواست‌های دسترسی",
                        value: formatCount(roleRequests),
                        icon: UserRoundCheck,
                        background: "#d1ecdd",
                        accent: "#26764d",
                    },
                    {
                        href: "/dashboard/accept-contents",
                        title: "محتواهای در انتظار تایید",
                        detail: "محتواهای نیازمند بررسی",
                        value: formatCount(newContents),
                        icon: FileClock,
                        background: "#f8eac9",
                        accent: "#946316",
                    },
                ].map((card) => (
                    <DashboardSummaryCard key={card.href} {...card} />
                ))}
            </section>
            <section aria-labelledby="admin-actions-title" className="w-full pb-5 pt-4">
                <h2 id="admin-actions-title" className="mb-3 px-1 text-base font-bold text-slate-800">مدیریت سریع</h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
                    {ActionsCarts.filter((item) => item.link !== null).map((item) => (
                        <ActionCart actionText={item.label} icon={<item.icon />} link={item.link} key={item.label} />
                    ))}
                </div>
            </section>
        </div>
    )
}
