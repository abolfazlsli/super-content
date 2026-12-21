"use client";

import { BookMarked, Heart, Library } from "lucide-react";
import PurchasedContents, { DashboardContent } from "../../components/layouts/contentsList";
import { BuyFromProfiles } from "../../components/layouts/profiles";
import { DashboardSummaryCard } from "../../components/widgets/DashboardSummaryCard";
import { useEffect, useMemo, useState } from "react";
import { getSavedEntries } from "../../../../src/services/users";
import { mapEntry } from "../../../../src/services/contents";
import { getSiteStats, SiteStats } from "../../../../src/services/taxonomy";

const formatCount = (value?: number | null) =>
    value === undefined || value === null ? "-" : new Intl.NumberFormat("fa-IR").format(value);

export default function Page() {
    const [isOwnerHover, setOwnerHover] = useState<number | null>(null);
    const [frezed, setFrezed] = useState(false);
    const [seeAll, setSeeAll] = useState(false);
    const [savedCount, setSavedCount] = useState<number | null>(null);
    const [stats, setStats] = useState<SiteStats | null>(null);
    const [saved, setSaved] = useState<ReturnType<typeof mapEntry>[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let ignore = false;

        getSavedEntries({ offset: 0, size: 30 }).then((res) => {
            if (ignore) return;
            if (res.sucsess) {
                setSavedCount(res.data.data.total);
                setSaved(res.data.data.result.map(mapEntry));
            }
            setLoading(false);
        });

        getSiteStats()
            .then((nextStats) => {
                if (!ignore) setStats(nextStats);
            })
            .catch(() => {
                if (!ignore) setStats(null);
            });

        return () => {
            ignore = true;
        };
    }, []);

    const contentProviders = useMemo(() => {
        const names = Array.from(new Set(saved.map((item) => item.author || "\u0628\u062f\u0648\u0646 \u0646\u0627\u0645")));
        return names.map((name, index) => ({ id: index + 1, name }));
    }, [saved]);

    const contents: DashboardContent[] = useMemo(
        () =>
            saved.map((item) => ({
                id: item.id,
                title: item.title,
                description: item.description,
                category: item.type,
                entryType: item.entryType,
                isOwner: false,
                instructor: item.author,
                duration: item.updatedAt,
                owner_id: contentProviders.find((provider) => provider.name === (item.author || "\u0628\u062f\u0648\u0646 \u0646\u0627\u0645"))?.id ?? 0,
                href: item.href,
            })),
        [saved, contentProviders],
    );

    return (
        <>
            <div className="dashboard-summary-grid grid w-full grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                <DashboardSummaryCard
                    href="/dashboard/favorites"
                    title={"\u0645\u062d\u062a\u0648\u0627\u0647\u0627\u06cc \u0630\u062e\u06cc\u0631\u0647 \u0634\u062f\u0647"}
                    detail={"\u0645\u062d\u062a\u0648\u0627\u0647\u0627\u06cc \u0645\u0648\u0631\u062f \u0639\u0644\u0627\u0642\u0647 \u0634\u0645\u0627"}
                    value={formatCount(savedCount)}
                    icon={BookMarked}
                    background="#f8eac9"
                    accent="#946316"
                />
                <DashboardSummaryCard
                    href="/contents"
                    title={"\u0645\u062d\u062a\u0648\u0627\u0647\u0627\u06cc \u0622\u0645\u0648\u0632\u0634\u06cc"}
                    detail={"\u062c\u0633\u062a\u062c\u0648 \u062f\u0631 \u0645\u06cc\u0627\u0646 \u0645\u062d\u062a\u0648\u0627\u0647\u0627\u06cc \u0631\u0648\u0632"}
                    value={formatCount(stats?.contents)}
                    icon={Library}
                    background="#d0f0fe"
                    accent="#0875a5"
                />
                <DashboardSummaryCard
                    href="/dashboard/favorites"
                    title={"\u0639\u0644\u0627\u0642\u0647\u200c\u0645\u0646\u062f\u06cc\u200c\u0647\u0627"}
                    detail={"\u0645\u062d\u062a\u0648\u0627\u0647\u0627\u06cc \u0645\u0648\u0631\u062f \u0639\u0644\u0627\u0642\u0647 \u0634\u0645\u0627"}
                    value={formatCount(savedCount)}
                    icon={Heart}
                    background="#efe9ff"
                    accent="#8b5cf6"
                />
            </div>

            <div className={`${seeAll ? "fixed inset-3 z-[90] bg-white p-2 shadow-2xl" : "mt-4 w-full"} flex min-w-0 flex-col items-stretch gap-2 rounded-3xl md:flex-row`}>
                {contentProviders.length > 0 && (
                    <div className={`${seeAll ? "md:h-full" : "md:h-[60vh]"} max-h-32 w-full shrink-0 overflow-y-auto rounded-3xl bg-white cu-scroll md:max-h-none md:w-1/5`}>
                        {contentProviders.map((item) => (
                            <BuyFromProfiles
                                frized={frezed}
                                setFrized={setFrezed}
                                curentOwnerId={isOwnerHover}
                                ownerHover={setOwnerHover}
                                id={item.id}
                                name={item.name}
                                key={item.id}
                            />
                        ))}
                    </div>
                )}
                <div className={`${seeAll ? "min-h-0" : "h-[60vh]"} min-w-0 flex-1 overflow-y-auto rounded-3xl bg-white cu-scroll`}>
                    <PurchasedContents
                        setAllSee={setSeeAll}
                        expanded={seeAll}
                        isOwnerHover={isOwnerHover}
                        contents={contents}
                        loading={loading}
                        title={"\u0645\u062d\u062a\u0648\u0627\u0647\u0627\u06cc \u0630\u062e\u06cc\u0631\u0647 \u0634\u062f\u0647"}
                        subtitle={"\u062f\u0633\u062a\u0631\u0633\u06cc \u0633\u0631\u06cc\u0639 \u0628\u0647 \u0645\u062d\u062a\u0648\u0627\u0647\u0627\u06cc\u06cc \u06a9\u0647 \u0630\u062e\u06cc\u0631\u0647 \u06a9\u0631\u062f\u0647\u200c\u0627\u06cc\u062f"}
                        emptyText={"\u0647\u0646\u0648\u0632 \u0645\u062d\u062a\u0648\u0627\u06cc\u06cc \u0630\u062e\u06cc\u0631\u0647 \u0646\u06a9\u0631\u062f\u0647\u200c\u0627\u06cc\u062f"}
                    />
                </div>
            </div>
        </>
    );
}
