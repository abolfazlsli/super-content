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
    "dashboard-summary-card group relative flex min-h-40 min-w-0 flex-col justify-between overflow-hidden rounded-3xl p-4 text-slate-900 shadow-sm ring-1 ring-black/5 transition duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary) max-md:h-full max-md:min-h-0 max-md:p-3";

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
        <div className={cardClassName} style={{ backgroundColor: background }}>
            <span aria-hidden className="pointer-events-none absolute -left-12 -top-14 h-44 w-44 rounded-full border border-white/50 bg-white/15" />
            <span aria-hidden className="pointer-events-none absolute -bottom-16 right-16 h-36 w-36 rounded-full border border-white/40" />

            <span className="relative flex items-start justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/75 shadow-sm" style={{ color: accent }}>
                    <Icon size={21} strokeWidth={1.8} />
                </span>
                <ArrowUpLeft size={18} className="opacity-55 transition-transform group-hover:-translate-x-1 group-hover:-translate-y-1" />
            </span>

            <span className="relative flex flex-col items-start gap-2 xl:flex-row xl:items-end xl:justify-between">
                <span className="min-w-0">
                    <span className="block text-base font-bold leading-7">{title}</span>
                    <span className="mt-1 block text-xs text-slate-700/80">{detail}</span>
                </span>
                <span className="shrink-0 rounded-full bg-white/65 px-3 py-1 text-sm font-bold tabular-nums max-md:self-end" style={{ color: accent }}>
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
