"use client";

const shimmer = "animate-pulse rounded-xl bg-slate-200/70";

export function DashboardLoadingState({ isLoggingOut = false }: { isLoggingOut?: boolean }) {
  return (
    <section
      dir="rtl"
      aria-label={"\u062f\u0631 \u062d\u0627\u0644 \u0628\u0627\u0631\u06af\u0630\u0627\u0631\u06cc \u062f\u0627\u0634\u0628\u0648\u0631\u062f"}
      className="relative min-h-full w-full overflow-hidden rounded-3xl bg-linear-to-br from-white via-slate-50/80 to-sky-50/40 p-3 sm:p-5"
    >
      <div aria-hidden className="pointer-events-none absolute -left-20 -top-20 size-64 rounded-full bg-sky-200/25 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-24 -right-16 size-72 rounded-full bg-violet-200/20 blur-3xl" />

      <div className="relative mx-auto flex min-h-full max-w-6xl flex-col">
        <div className="mb-5 flex items-center justify-between gap-4 rounded-3xl border border-white/80 bg-white/75 p-4 shadow-[0_12px_30px_rgba(15,23,42,0.05)] backdrop-blur-xl sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="size-12 shrink-0 rounded-2xl bg-linear-to-br from-sky-100 to-indigo-100 shadow-inner sm:size-14" />
            <div className="min-w-0 space-y-2">
              <div className={`${shimmer} h-2.5 w-24 sm:w-32`} />
              <div className={`${shimmer} h-5 w-40 sm:w-56`} />
              <div className={`${shimmer} h-2.5 w-28 sm:w-44`} />
            </div>
          </div>
          <div className="hidden h-9 w-24 rounded-full bg-slate-100 sm:block" />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="rounded-3xl border border-white/80 bg-white/80 p-4 shadow-[0_10px_26px_rgba(15,23,42,0.045)]">
              <div className="mb-10 flex items-start justify-between">
                <div className="size-10 rounded-xl bg-slate-100" />
                <div className="size-5 rounded-full bg-slate-100" />
              </div>
              <div className="space-y-2">
                <div className={`${shimmer} h-4 w-32`} />
                <div className={`${shimmer} h-2.5 w-24`} />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex-1 rounded-3xl border border-white/80 bg-white/75 p-4 shadow-[0_10px_26px_rgba(15,23,42,0.045)] sm:p-5">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div className="space-y-2">
              <div className={`${shimmer} h-4 w-36`} />
              <div className={`${shimmer} h-2.5 w-52`} />
            </div>
            <div className="size-9 rounded-xl bg-slate-100" />
          </div>
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3">
                <div className="size-10 rounded-xl bg-slate-100" />
                <div className="min-w-0 flex-1 space-y-2">
                  <div className={`${shimmer} h-3 w-2/5`} />
                  <div className={`${shimmer} h-2.5 w-3/5`} />
                </div>
                <div className="hidden h-7 w-16 rounded-full bg-slate-100 sm:block" />
              </div>
            ))}
          </div>
        </div>

        <div className="pointer-events-none fixed left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border border-white/90 bg-white/90 px-4 py-2.5 text-xs font-bold text-slate-500 shadow-[0_12px_28px_rgba(15,23,42,0.1)] backdrop-blur-xl">
          <span
            className={`size-2 animate-ping rounded-full ${
              isLoggingOut ? "bg-rose-500" : "bg-(--primary)"
            }`}
          />
          <span>
            {isLoggingOut
              ? "\u062f\u0631 \u062d\u0627\u0644 \u062e\u0631\u0648\u062c"
              : "\u062f\u0631 \u062d\u0627\u0644 \u0622\u0645\u0627\u062f\u0647\u200c\u0633\u0627\u0632\u06cc \u062f\u0627\u0634\u0628\u0648\u0631\u062f"}
          </span>
        </div>
      </div>
    </section>
  );
}
