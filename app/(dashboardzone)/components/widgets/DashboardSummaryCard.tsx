"use client";

import { ArrowUpLeft } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

interface DashboardSummaryCardProps {
    href?: string;
    title: string;
    detail: string;
    value: string;
    icon: LucideIcon;
    background: string;
    accent: string;
}

const cardClassName =
    "dashboard-summary-card group relative flex min-h-40 min-w-0 flex-col justify-between gap-3 overflow-hidden rounded-3xl border border-white/55 p-4 text-slate-900 shadow-[0_10px_28px_rgba(15,23,42,0.07)] ring-1 ring-white/45 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(15,23,42,0.11)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary) max-md:gap-4 max-md:p-3";
export function DashboardSummaryCard({
    href,
    title,
    detail,
    value,
    icon: Icon,
    background,
    accent,
}: DashboardSummaryCardProps) {
    const card = (
        <div
            className={cardClassName}
            style={{
                backgroundColor: background,
                backgroundImage: "linear-gradient(135deg, rgba(255,255,255,0.34), rgba(255,255,255,0.08) 58%, rgba(255,255,255,0.18))",
            }}
        >
            <span aria-hidden className="pointer-events-none absolute -left-12 -top-14 h-44 w-44 rounded-full border border-white/50 bg-white/15" />
            <span aria-hidden className="pointer-events-none absolute -bottom-16 right-16 h-36 w-36 rounded-full border border-white/40" />

            <span className="relative flex items-start justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/70 bg-white/60 shadow-sm backdrop-blur-md max-md:h-9 max-md:w-9" style={{ color: accent }}>
                    <Icon size={21} strokeWidth={1.8} />
                </span>
                <ArrowUpLeft size={18} className="opacity-55 transition-transform group-hover:-translate-x-1 group-hover:-translate-y-1" />
            </span>

            <span className="relative flex flex-col items-start gap-2 max-md:gap-2.5 xl:flex-row xl:items-end xl:justify-between">
                <span className="min-w-0">
                    <span className="block text-base font-bold leading-7 max-md:text-[13px] max-md:leading-5">{title}</span>
                    <span className="mt-1 block text-xs text-slate-700/80 max-md:text-[10px] max-md:leading-4">{detail}</span>
                </span>
                <span className="shrink-0 rounded-full border border-white/60 bg-white/55 px-3 py-1 text-sm font-bold tabular-nums shadow-sm backdrop-blur-md max-md:self-end max-md:px-2.5 max-md:py-0.5 max-md:text-xs" style={{ color: accent }}>
                    {value}
                </span>
            </span>
        </div>
    );

    return href ? (
        <Link href={href} className="block h-full w-full">
            {card}
        </Link>
    ) : (
        <div className="block h-full w-full">{card}</div>
    );
}
