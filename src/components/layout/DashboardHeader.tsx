"use client";

import { BellOutlined, DashboardOutlined } from "@ant-design/icons";
import { Avatar, Button } from "antd";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CircleUserRound, PanelRightOpen, UserRound } from "lucide-react";
import { Logo } from "../widgets/logo";
import { Logout } from "../widgets/logout";
import type { UserInfo } from "../../store/user-store/type";
import { useDashboardNotificationIndicator } from "./useDashboardNotificationIndicator";

export function DashboardHeader({
  userInfo,
  mobileSidebarOpen,
  onMobileSidebarToggle,
}: {
  userInfo: UserInfo | null;
  mobileSidebarOpen: boolean;
  onMobileSidebarToggle: () => void;
}) {
  const avatarMenuRef = useRef<HTMLDivElement>(null);
  const [avatarMenuOpen, setAvatarMenuOpen] = useState(false);
  const hasUnreadNotifications = useDashboardNotificationIndicator(userInfo?.role);

  useEffect(() => {
    if (!avatarMenuOpen) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (
        avatarMenuRef.current &&
        !avatarMenuRef.current.contains(event.target as Node)
      ) {
        setAvatarMenuOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setAvatarMenuOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [avatarMenuOpen]);

  if (!userInfo) {
    return (
      <div className="dashboard-scope" aria-busy="true">
        <div className="fixed left-0 right-0 top-0 z-[99]">
          <div className="absolute inset-0 rounded-b-[30%] backdrop-blur-2xl" />
          <div className="absolute inset-0 bottom-0 bg-linear-to-b from-white via-white/70 via-60% to-transparent" />
          <div className="relative z-10 flex min-h-[3.75rem] w-full items-center justify-center px-3 pt-2 sm:px-4 md:justify-center md:px-0 md:pt-5">
            <header className="relative w-full rounded-3xl bg-white/96 shadow-cu min-[1200px]:w-[calc(100vw-clamp(420px,34vw,480px)-1rem)]">
            <div className="flex min-h-[4.5rem] w-full min-w-0 items-center justify-between gap-3 px-4 sm:px-5 md:px-6 max-md:min-h-[clamp(3.5rem,10vw,4rem)] max-md:gap-[clamp(0.25rem,1.5vw,0.5rem)] max-md:px-[clamp(0.5rem,2.4vw,0.75rem)]">
                <div className="flex items-center gap-2">
                  <span className="size-9 animate-pulse rounded-xl bg-slate-100" />
                  <span className="h-3 w-24 animate-pulse rounded-full bg-slate-100 sm:w-32" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="size-9 animate-pulse rounded-full bg-slate-100" />
                  <span className="h-9 w-24 animate-pulse rounded-full bg-slate-100 sm:w-32 min-[1200px]:hidden" />
                </div>
              </div>
            </header>
          </div>
        </div>
        <div className="h-20 w-full md:h-24" />
      </div>
    );
  }

  return (
    <div className="dashboard-scope">
      <div className="fixed left-0 right-0 top-0 z-[99]">
        <div className="absolute inset-0 rounded-b-[30%] backdrop-blur-2xl" />
        <div className="absolute inset-0 bottom-0 bg-linear-to-b from-white via-white/70 via-60% to-transparent" />
        <div className="relative z-10 flex min-h-[3.75rem] w-full items-center justify-center px-3 pt-2 sm:px-4 md:justify-center md:px-0 md:pt-5">
          <header className="relative w-full rounded-3xl bg-white/96 shadow-cu min-[1200px]:w-[calc(100vw-clamp(420px,34vw,480px)-1rem)]">
            <div className="flex min-h-[4.5rem] w-full min-w-0 items-center justify-between gap-3 px-4 sm:px-5 md:px-6 max-md:min-h-[clamp(3.5rem,10vw,4rem)] max-md:gap-[clamp(0.25rem,1.5vw,0.5rem)] max-md:px-[clamp(0.5rem,2.4vw,0.75rem)]">
              <div className="flex shrink-0 items-center gap-2 max-md:gap-[clamp(0.25rem,1.5vw,0.5rem)]">
                <button
                  type="button"
                  onClick={onMobileSidebarToggle}
                  aria-label={mobileSidebarOpen ? "بستن سایدبار" : "باز کردن سایدبار"}
                  aria-expanded={mobileSidebarOpen}
                  className={`group relative flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-2xl border text-(--primary) transition-[transform,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-white hover:shadow-md active:scale-95 max-md:h-[clamp(1.75rem,8vw,2.5rem)] max-md:w-[clamp(1.75rem,8vw,2.5rem)] max-md:rounded-[clamp(0.75rem,3vw,1rem)] min-[1200px]:hidden ${
                    mobileSidebarOpen
                      ? "border-(--primary)/35 bg-(--primary)/12 shadow-[0_0_0_4px_rgba(12,137,254,0.12),0_8px_20px_rgba(12,137,254,0.2)]"
                      : "border-sky-100 bg-sky-50 shadow-sm animate-[sidebar-pulse_2.4s_ease-in-out_infinite]"
                  }`}
                >
                  <PanelRightOpen
                    size={17}
                    strokeWidth={2.2}
                    className={`size-[clamp(0.95rem,4.2vw,1.2rem)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-0.5 ${
                      mobileSidebarOpen ? "rotate-180" : "rotate-0"
                    }`}
                  />
                </button>
                <Link href="/" prefetch={false} aria-label="بعثت محتوا" className="flex min-w-0 items-center">
                  <Logo priority compact />
                </Link>
              </div>

              <div className="flex shrink-0 items-center gap-2 max-md:gap-[clamp(0.25rem,1.5vw,0.5rem)]">
                <Link href="/dashboard/notifications" aria-label="اعلان‌ها">
                  <Button
                    type="text"
                    shape="circle"
                    aria-label="اعلان‌ها"
                    icon={
                      <span className="relative flex items-center justify-center">
                        <BellOutlined style={{ fontSize: "clamp(16px, 4.5vw, 20px)" }} />
                        {hasUnreadNotifications && (
                          <span
                            aria-label="اعلان جدید"
                            className="absolute -right-1 -top-1 size-2.5 animate-pulse rounded-full border-2 border-white bg-rose-500"
                          />
                        )}
                      </span>
                    }
                    className="flex! h-10! w-10! items-center! justify-center! p-0! text-slate-600! hover:bg-slate-100! max-md:h-[clamp(1.75rem,8vw,2.5rem)]! max-md:w-[clamp(1.75rem,8vw,2.5rem)]!"
                  />
                </Link>
                <div
                  ref={avatarMenuRef}
                  className="relative inline-flex min-[1200px]:hidden"
                >
                  <button
                    type="button"
                    onClick={() => setAvatarMenuOpen((open) => !open)}
                    aria-expanded={avatarMenuOpen}
                    aria-haspopup="menu"
                    aria-label={`منوی کاربری ${userInfo.name}`}
                    className={`flex h-10 max-w-[180px] shrink-0 cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-white pl-3 pr-1.5 text-slate-700 shadow-sm transition-[transform,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98] max-md:h-[clamp(1.75rem,8vw,2.5rem)] max-md:w-[clamp(6.5rem,32vw,9.5rem)] max-md:max-w-[min(42vw,9.5rem)] max-md:gap-[clamp(0.25rem,1.5vw,0.5rem)] max-md:px-[clamp(0.25rem,2.4vw,0.75rem)] ${
                      avatarMenuOpen
                        ? "border-(--primary)/30 bg-(--primary)/5 shadow-[0_8px_24px_rgba(12,137,254,0.12)]"
                        : ""
                    }`}
                  >
                    <Avatar icon={<CircleUserRound size={19} />}                     className="shrink-0! bg-white! text-(--primary)! max-md:h-[clamp(1.5rem,7vw,2rem)]! max-md:w-[clamp(1.5rem,7vw,2rem)]!" />
                    <span
                      title={userInfo.name}
                      className="min-w-0 max-w-[clamp(3.25rem,18vw,6.5rem)] truncate text-xs font-medium max-md:text-[clamp(0.625rem,2.8vw,0.75rem)]"
                    >
                      {userInfo.name}
                    </span>
                  </button>

                  <div
                    role="menu"
                    aria-hidden={!avatarMenuOpen}
                    className={`absolute left-0 top-[calc(100%+0.75rem)] z-[140] grid w-full origin-top-left overflow-visible rounded-2xl border border-slate-200/80 bg-white px-1 py-1.5 shadow-[0_18px_50px_rgba(15,23,42,0.16)] transition-[grid-template-rows,opacity,transform,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      avatarMenuOpen
                        ? "visible grid-rows-[1fr] scale-100 opacity-100 translate-y-0"
                        : "invisible grid-rows-[0fr] scale-[0.94] opacity-0 -translate-y-3"
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <div className="grid gap-1">
                        <Link
                          href="/dashboard"
                          role="menuitem"
                          onClick={() => setAvatarMenuOpen(false)}
                          className="flex h-11 w-full items-center gap-3 rounded-xl px-2 text-sm font-medium text-slate-700 transition-[background-color,color,transform] duration-300 hover:bg-(--primary)/8 hover:text-(--primary) active:scale-[0.98]"
                        >
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-(--primary)/10 text-(--primary)">
                            <DashboardOutlined />
                          </span>
                          داشبورد
                        </Link>

                        <Link
                          href="/dashboard/profile"
                          role="menuitem"
                          onClick={() => setAvatarMenuOpen(false)}
                          className="flex h-11 w-full items-center gap-3 rounded-xl px-2 text-sm font-medium text-slate-700 transition-[background-color,color,transform] duration-300 hover:bg-slate-100 hover:text-slate-900 active:scale-[0.98]"
                        >
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                            <UserRound size={17} />
                          </span>
                          پروفایل
                        </Link>

                        <div onClick={() => setAvatarMenuOpen(false)}>
                          <Logout sidebar />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </header>
        </div>
      </div>
      <div className="h-20 w-full md:h-24" />
    </div>
  );
}
