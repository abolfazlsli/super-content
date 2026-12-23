"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface CarouselNavigationProps {
  onPrevious: () => void;
  onNext: () => void;
  previousLabel: string;
  nextLabel: string;
}

export default function CarouselNavigation({
  onPrevious,
  onNext,
  previousLabel,
  nextLabel,
}: CarouselNavigationProps) {
  return (
    <>
      <button
        type="button"
        aria-label={previousLabel}
        className="absolute right-[-18px] top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-md transition hover:border-slate-300 hover:text-(--primary)"
        onClick={onPrevious}
      >
        <ChevronRight size={18} />
      </button>

      <button
        type="button"
        aria-label={nextLabel}
        className="absolute left-[-18px] top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-md transition hover:border-slate-300 hover:text-(--primary)"
        onClick={onNext}
      >
        <ChevronLeft size={18} />
      </button>
    </>
  );
}
