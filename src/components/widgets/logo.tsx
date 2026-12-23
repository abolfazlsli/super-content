import Image from "next/image";

import LogoPic from "../../../public/images/logo/logo.webp";

interface LogoProps {
  light?: boolean;
  priority?: boolean;
  compact?: boolean;
}

export const Logo = ({ light = false, priority = false, compact = false }: LogoProps) => {
  return (
    <div className={`logo flex min-w-0 cursor-pointer items-center gap-2 sm:gap-2.5 md:gap-3 ${compact ? "shrink-0 max-md:gap-[clamp(0.375rem,1.8vw,0.625rem)]" : ""}`}>
      <Image
        src={LogoPic}
        alt=""
        aria-hidden="true"
        priority={priority}
        className={`h-auto w-9 shrink-0 object-contain sm:w-10 md:w-11 lg:w-16 ${compact ? "max-md:w-[clamp(2rem,8vw,2.5rem)]" : ""}`}
      />
      <span
        className={`${compact ? "max-md:text-[clamp(0.75rem,3vw,0.875rem)] whitespace-nowrap" : "truncate"} text-sm font-bold sm:text-[15px] md:text-base lg:text-xl ${
          light ? "!text-white" : "text-[var(--text)]"
        }`}
      >
        بعثت محتوا
      </span>
    </div>
  );
};
