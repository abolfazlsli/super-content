
"use client";

import {
  HomeOutlined,
  AppstoreOutlined,
  FileTextOutlined,
  UserOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { userStor } from "../../store/user-store/userStore";

const DASHBOARD_LABEL = String.fromCharCode(1583, 1575, 1588, 1576, 1608, 1585, 1583);
const LOGIN_LABEL = String.fromCharCode(1608, 1585, 1608, 1583, 32, 124, 32, 1579, 1576, 1578, 32, 1606, 1575, 1605);

export default function BottomNav() {
  const { userInfo } = userStor();
  const pathname = usePathname();

  const navigationItems = [
    {
      label: "خانه",
      href: "/",
      icon: <HomeOutlined />,
    },
    {
      label: "دسته‌بندی‌ها",
      href: "/contents",
      icon: <AppstoreOutlined />,
    },
    {
      label: "محتواهای من",
      href: userInfo?.name ? "/dashboard/my-content" : "/login",
      icon: <FileTextOutlined />,
    },
  ];

  const isActivePath = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  const profileHref = userInfo?.name ? "/dashboard" : "/login";
  const profileIsActive = isActivePath(profileHref);

  return (
    <nav
      dir="rtl"
      aria-label="ناوبری اصلی"
      className="bottomNav fixed inset-x-0 bottom-0 z-50 flex! h-[var(--bottom-nav-height)]! items-center! justify-around! border-t border-slate-200/80 bg-white/95 px-2 shadow-[0_-4px_20px_rgba(15,23,42,0.06)] backdrop-blur-xl md:hidden!"
    >
      {navigationItems.map((item) => {
        const isActive = item.href !== "#" && isActivePath(item.href);
        const className = `flex h-full min-w-0 flex-1 cursor-pointer flex-col items-center justify-center gap-1.5 border-0 bg-transparent p-0 transition-all duration-200 ${isActive
            ? "selected text-(--primary)"
            : "text-slate-500 hover:text-(--primary)"
          }`;
        const content = (
          <>
            <span className="flex h-8 items-center justify-center text-[22px]">
              {item.icon}
            </span>

            <span className="whitespace-nowrap text-[13px] font-medium leading-5">
              {item.label}
            </span>
          </>
        );

        return item.href === "#" ? (
          <button key={item.label} type="button" className={className}>
            {content}
          </button>
        ) : (
          <Link
            key={item.label}
            href={item.href}
            className={className}
            aria-current={isActive ? "page" : undefined}
          >
            {content}
          </Link>
        );
      })}

      <Link
        href={profileHref}
        className={`flex h-full min-w-0 flex-1 flex-col items-center justify-center gap-1.5 transition-all duration-200 hover:text-(--primary) ${profileIsActive ? "selected text-(--primary)" : "text-slate-500"
          }`}
        aria-current={profileIsActive ? "page" : undefined}
      >
        <span className="flex h-8 items-center justify-center text-[22px]">
          <UserOutlined />
        </span>

        <span className="hidden whitespace-nowrap text-[13px] font-medium leading-5">
          {userInfo?.name ? "پروفایل" : "ورود | ثبت نام"}
        </span>
        <span className="whitespace-nowrap text-[13px] font-medium leading-5">
          {userInfo?.name ? DASHBOARD_LABEL : LOGIN_LABEL}
        </span>
      </Link>
    </nav>
  );
}
