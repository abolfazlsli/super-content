"use client";

import { BookCheck, BookMarked, Clock3, FileText } from "lucide-react";
import PurchasedContents, { DashboardContent } from "../../components/layouts/contentsList";
import { DashboardSummaryCard } from "../../components/widgets/DashboardSummaryCard";
import { useEffect, useState } from "react";
import { ContentEntry, mapEntry } from "../../../../src/services/contents";
import { EntriesSummary, getMyEntries, getMyEntriesSummary } from "../../../../src/services/fields";
import { STATUS_META } from "../../components/layouts/entries-list/EntriesList";

const formatCount = (value?: number) =>
    value === undefined ? "-" : new Intl.NumberFormat("fa-IR").format(value);

export default function Page() {
    const [seeAll, setSeeAll] = useState(false);
    const [summary, setSummary] = useState<EntriesSummary | null>(null);
    const [contents, setContents] = useState<DashboardContent[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let ignore = false;

        getMyEntriesSummary().then((res) => {
            if (ignore) return;
            if (res.sucsess) setSummary(res.data.data.result);
        });

        getMyEntries({ offset: 0, size: 12 }).then((res) => {
            if (ignore) return;
            if (res.sucsess) {
                setContents(
                    (res.data.data.result as ContentEntry[]).map((entry) => {
                        const item = mapEntry(entry);
                        return {
                            id: item.id,
                            title: item.title,
                            description: item.description,
                            category: item.type,
                            entryType: item.entryType,
                            isOwner: true,
                            instructor: STATUS_META[entry.status]?.label ?? entry.status,
                            duration: item.updatedAt,
                            owner_id: 0,
                            href: entry.status === "active" ? item.href : "/dashboard/my-content",
                        };
                    }),
                );
            }
            setLoading(false);
        });

        return () => {
            ignore = true;
        };
    }, []);

    return (
        <div className={`dashboard-page flex w-full flex-col ${seeAll
            ? "h-full min-h-0 overflow-hidden"
            : "min-h-full md:h-full md:min-h-0 md:overflow-hidden"
            }`}>
            {!seeAll && <div className="dashboard-summary-grid grid w-full grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4 md:flex-none max-md:flex-1 max-md:min-h-0">
                <DashboardSummaryCard
                    href="/dashboard/my-content"
                    title={"\u0645\u062d\u062a\u0648\u0627\u0647\u0627\u06cc \u0645\u0646"}
                    detail={"\u0645\u062c\u0645\u0648\u0639 \u0645\u062d\u062a\u0648\u0627\u06cc \u062b\u0628\u062a\u200c\u0634\u062f\u0647"}
                    value={formatCount(summary?.total)}
                    icon={FileText}
                    background="#d0f0fe"
                    accent="#0875a5"
                />
                <DashboardSummaryCard
                    title={"\u062f\u0631 \u0627\u0646\u062a\u0638\u0627\u0631 \u062a\u0627\u06cc\u06cc\u062f"}
                    detail={"\u0645\u062d\u062a\u0648\u0627\u06cc \u062f\u0631 \u062d\u0627\u0644 \u0628\u0631\u0631\u0633\u06cc"}
                    value={formatCount(summary?.pendding)}
                    icon={Clock3}
                    background="#f8eac9"
                    accent="#946316"
                />
                <DashboardSummaryCard
                    title={"\u0645\u062d\u062a\u0648\u0627\u0647\u0627\u06cc \u062a\u0627\u06cc\u06cc\u062f \u0634\u062f\u0647"}
                    detail={"\u0645\u062d\u062a\u0648\u0627\u06cc \u0641\u0639\u0627\u0644 \u0648 \u0645\u0646\u062a\u0634\u0631\u0634\u062f\u0647"}
                    value={formatCount(summary?.active)}
                    icon={BookCheck}
                    background="#d1ecdd"
                    accent="#26764d"
                />
                <DashboardSummaryCard
                    title={"\u0630\u062e\u06cc\u0631\u0647 \u0634\u062f\u0647 \u062a\u0648\u0633\u0637 \u06a9\u0627\u0631\u0628\u0631\u0627\u0646"}
                    detail={"\u0645\u062d\u062a\u0648\u0627\u06cc \u0645\u0648\u0631\u062f \u0639\u0644\u0627\u0642\u0647 \u06a9\u0627\u0631\u0628\u0631\u0627\u0646"}
                    value={formatCount(summary?.saves)}
                    icon={BookMarked}
                    background="#efe9ff"
                    accent="#8b5cf6"
                />
            </div>}

            <div className={`${seeAll ? "min-h-0 flex-1" : "mt-4 w-full"} flex min-w-0 items-stretch rounded-3xl`}>
                <div className={`${seeAll ? "h-full min-h-0" : "h-[60vh]"} w-full min-w-0 overflow-hidden rounded-3xl bg-white cu-scroll`}>
                    <PurchasedContents
                        setAllSee={setSeeAll}
                        expanded={seeAll}
                        isOwnerHover={null}
                        contents={contents}
                        loading={loading}
                        useCarousel
                        title={"\u0622\u062e\u0631\u06cc\u0646 \u0645\u062d\u062a\u0648\u0627\u0647\u0627\u06cc \u0645\u0646"}
                        subtitle={"\u0648\u0636\u0639\u06cc\u062a \u0622\u062e\u0631\u06cc\u0646 \u0645\u062d\u062a\u0648\u0627\u0647\u0627\u06cc\u06cc \u06a9\u0647 \u062b\u0628\u062a \u06a9\u0631\u062f\u0647\u200c\u0627\u06cc\u062f"}
                        emptyText={"\u0647\u0646\u0648\u0632 \u0645\u062d\u062a\u0648\u0627\u06cc\u06cc \u062b\u0628\u062a \u0646\u06a9\u0631\u062f\u0647\u200c\u0627\u06cc\u062f"}
                    />
                </div>
            </div>
        </div>
    );
}
