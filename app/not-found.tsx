"use client";

import {
  ArrowLeftOutlined,
  HomeOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { Button } from "antd";
import Link from "next/link";

const copy = {
  eyebrow: "\u0635\u0641\u062d\u0647 \u067e\u06cc\u062f\u0627 \u0646\u0634\u062f",
  title: "\u0627\u06cc\u0646 \u0635\u0641\u062d\u0647 \u062f\u06cc\u06af\u0631 \u062f\u0631 \u062f\u0633\u062a\u0631\u0633 \u0646\u06cc\u0633\u062a",
  description:
    "\u0628\u0647 \u0646\u0638\u0631 \u0645\u06cc\u200c\u0631\u0633\u062f \u0622\u062f\u0631\u0633\u06cc \u06a9\u0647 \u062f\u0646\u0628\u0627\u0644 \u0622\u0646 \u0647\u0633\u062a\u06cc \u0627\u0634\u062a\u0628\u0627\u0647 \u0627\u0633\u062a \u06cc\u0627 \u0627\u06cc\u0646 \u0635\u0641\u062d\u0647 \u062d\u0630\u0641 \u0634\u062f\u0647 \u0627\u0633\u062a. \u0627\u0632 \u0645\u0633\u06cc\u0631\u0647\u0627\u06cc \u0632\u06cc\u0631 \u0627\u062f\u0627\u0645\u0647 \u0628\u062f\u0647.",
  home: "\u0628\u0627\u0632\u06af\u0634\u062a \u0628\u0647 \u062e\u0627\u0646\u0647",
  contents: "\u0645\u0634\u0627\u0647\u062f\u0647 \u0645\u062d\u062a\u0648\u0627\u0647\u0627",
  guide: "\u0645\u0633\u06cc\u0631 \u062f\u0631\u0633\u062a \u0631\u0627 \u067e\u06cc\u062f\u0627 \u06a9\u0646",
} as const;

export default function NotFound() {
  return (
    <main
      dir="rtl"
      className="relative isolate flex min-h-[calc(100svh-72px)] items-center overflow-hidden bg-[#f7f8f8] px-4 py-8 sm:px-6 lg:py-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-80 [background-image:linear-gradient(rgba(12,137,254,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(12,137,254,0.035)_1px,transparent_1px)] [background-size:42px_42px] [mask-image:linear-gradient(to_bottom,black,transparent_78%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 -top-40 size-[30rem] rounded-full bg-[#0C89FE]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -left-40 size-[34rem] rounded-full bg-[#4A3BD0]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[18%] top-[12%] size-2 rounded-full bg-[#38D9F5] shadow-[0_0_0_7px_rgba(56,217,245,0.12)]"
      />

      <div className="relative mx-auto flex w-full max-w-[1080px] items-center justify-center">
        <section className="relative w-full overflow-hidden rounded-[2rem] border border-white/80 bg-white/78 px-5 py-10 text-center shadow-[0_24px_80px_rgba(45,60,110,0.09)] backdrop-blur-xl sm:px-10 sm:py-14 md:px-16 md:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-l from-transparent via-[#0C89FE]/45 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 top-12 size-32 rotate-12 rounded-[2rem] border border-[#0C89FE]/10 bg-[#0C89FE]/[0.025]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 bottom-10 size-28 rounded-full border border-[#4A3BD0]/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[clamp(11rem,30vw,24rem)] font-black leading-none tracking-[-0.12em] text-slate-950/[0.018]"
          >
            404
          </div>

          <div className="relative z-10 mx-auto flex max-w-[700px] flex-col items-center">
            <div className="relative mb-7 flex size-28 items-center justify-center sm:size-32">
              <div
                aria-hidden="true"
                className="absolute inset-1 rounded-[2.25rem] bg-gradient-to-br from-[#0C89FE] to-[#4A3BD0] opacity-15 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-[2.25rem] border border-[#0C89FE]/15 bg-white/70"
              />
              <div className="relative flex size-[5.25rem] items-center justify-center rounded-[1.65rem] bg-gradient-to-br from-[#0C89FE] to-[#4A3BD0] text-[1.65rem] font-black tracking-[-0.08em] text-white shadow-[0_14px_30px_rgba(12,137,254,0.24)] sm:size-[5.75rem]">
                404
              </div>
              <span className="absolute -right-1 top-1 flex size-8 items-center justify-center rounded-full border-4 border-white bg-[#38D9F5] text-white shadow-[0_8px_18px_rgba(56,217,245,0.3)]">
                <SearchOutlined className="text-[12px]" />
              </span>
            </div>

            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#0C89FE]/10 bg-[#0C89FE]/[0.06] px-3 py-1 text-xs font-bold text-(--primary)">
              <span className="size-1.5 rounded-full bg-(--accent)" />
              {copy.eyebrow}
            </span>

            <h1 className="max-w-[620px] text-[clamp(1.7rem,4vw,3rem)] font-black leading-[1.45] tracking-tight text-(--text)">
              {copy.title}
            </h1>

            <p className="mx-auto mt-4 max-w-[560px] text-sm leading-8 text-(--muted) sm:text-base">
              {copy.description}
            </p>

            <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/" className="w-full sm:w-auto">
                <Button
                  type="primary"
                  size="large"
                  icon={<HomeOutlined />}
                  className="h-12! w-full! cursor-pointer rounded-2xl! px-8! font-bold! shadow-[0_10px_24px_rgba(12,137,254,0.2)]! transition-all! hover:-translate-y-0.5! sm:w-auto!"
                >
                  {copy.home}
                </Button>
              </Link>

              <Link href="/contents" className="w-full sm:w-auto">
                <Button
                  size="large"
                  icon={<ArrowLeftOutlined />}
                  className="h-12! w-full! cursor-pointer rounded-2xl! border-slate-200! bg-white/70! px-8! font-bold! text-(--text)! transition-all! hover:-translate-y-0.5! hover:border-(--primary)! hover:text-(--primary)! sm:w-auto!"
                >
                  {copy.contents}
                </Button>
              </Link>
            </div>

            <div className="mt-10 flex w-full max-w-[520px] items-center gap-3">
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-(--border)" />
              <span className="flex shrink-0 items-center gap-2 text-[11px] font-medium text-(--muted)">
                <span className="size-1.5 rounded-full bg-(--accent)" />
                {copy.guide}
              </span>
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-(--border)" />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
