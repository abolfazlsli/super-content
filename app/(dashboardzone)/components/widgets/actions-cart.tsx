import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";

type ActionCartProps = {
  actionText: string;
  icon: React.ReactNode;
  link: string | null;
};

export const ActionCart = ({ actionText, icon, link }: ActionCartProps) => {
  const content = (
    <>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-(--primary) [&_svg]:h-5 [&_svg]:w-5">
        {icon}
      </span>
      <span className="min-w-0 flex-1 text-sm font-medium leading-6">{actionText}</span>
      {link ? (
        <ArrowUpLeft aria-hidden="true" size={16} className="shrink-0 text-slate-400 transition group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-(--primary)" />
      ) : (
        <span className="shrink-0 text-[11px] text-slate-400">به‌زودی</span>
      )}
    </>
  );

  const baseClass = "flex min-h-20 min-w-0 items-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 text-slate-700 shadow-sm";

  return link ? (
    <Link
      href={link}
      className={`group ${baseClass} transition duration-200 hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary)`}
    >
      {content}
    </Link>
  ) : (
    <div className={`${baseClass} opacity-60`} aria-disabled="true">
      {content}
    </div>
  );
};
