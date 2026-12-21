"use client";

type Tone = "blue" | "amber" | "green" | "rose" | "violet";

type FilterOption<T extends string> = {
  value: T;
  label: string;
  tone?: Tone;
};

type DashboardFilterTabsProps<T extends string> = {
  label: string;
  value: T;
  options: readonly FilterOption<T>[];
  onChange: (value: T) => void;
};

const selectedTone: Record<Tone, string> = {
  blue: "bg-sky-50 text-sky-700 ring-sky-200",
  amber: "bg-amber-50 text-amber-700 ring-amber-200",
  green: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  rose: "bg-rose-50 text-rose-700 ring-rose-200",
  violet: "bg-violet-50 text-violet-700 ring-violet-200",
};

const dotTone: Record<Tone, string> = {
  blue: "bg-sky-500",
  amber: "bg-amber-500",
  green: "bg-emerald-500",
  rose: "bg-rose-500",
  violet: "bg-violet-500",
};

export default function DashboardFilterTabs<T extends string>({
  label,
  value,
  options,
  onChange,
}: DashboardFilterTabsProps<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex w-full min-w-0 items-center gap-1 rounded-2xl border border-slate-200 bg-slate-100/70 p-1 sm:w-auto"
    >
      {options.map((option) => {
        const selected = value === option.value;
        const tone = option.tone ?? "blue";

        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.value)}
            className={`flex min-h-10 min-w-0 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-2 text-xs font-semibold whitespace-nowrap transition-[background-color,color,box-shadow] duration-200 sm:flex-none sm:px-3 sm:text-sm ${
              selected
                ? `shadow-sm ring-1 ${selectedTone[tone]}`
                : "text-slate-500 hover:bg-white/70 hover:text-slate-700"
            } focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary)`}
          >
            <span aria-hidden="true" className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotTone[tone]}`} />
            <span className="truncate">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
