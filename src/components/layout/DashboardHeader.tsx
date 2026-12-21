"use client";

import { BellOutlined } from "@ant-design/icons";
import { Avatar, Button, Dropdown } from "antd";
import type { MenuProps } from "antd";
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
  const avatarButtonRef = useRef<HTMLButtonElement>(null);
  const [avatarWidth, setAvatarWidth] = useState<number>();
  const hasUnreadNotifications = useDashboardNotificationIndicator(userInfo?.role);

  const syncAvatarWidth = () => {
    const button = avatarButtonRef.current;
    if (button) setAvatarWidth(button.getBoundingClientRect().width);
  };

  useEffect(() => {
    const button = avatarButtonRef.current;
    if (!button) return;

    syncAvatarWidth();
    const observer = new ResizeObserver(syncAvatarWidth);
    observer.observe(button);
    return () => observer.disconnect();
  }, []);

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
                  <span className="h-9 w-24 animate-pulse rounded-full bg-slate-100 sm:w-32" />
                </div>
              </div>
            </header>
          </div>
        </div>
        <div className="h-20 w-full md:h-24" />
      </div>
    );
  }

  const profileMenu: MenuProps["items"] = [
    {
      key: "profile",
      icon: <UserRound size={16} />,
      label: <Link href="/dashboard/profile">پروفایل</Link>,
    },
    {
      key: "logout",
      label: <Logout />,
    },
  ];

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
                  className={`group relative flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-2xl border text-(--primary) transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-md active:scale-95 max-md:h-[clamp(1.75rem,8vw,2.5rem)] max-md:w-[clamp(1.75rem,8vw,2.5rem)] max-md:rounded-[clamp(0.75rem,3vw,1rem)] min-[1200px]:hidden ${
                    mobileSidebarOpen
                      ? "border-(--primary)/35 bg-(--primary)/12 shadow-[0_0_0_4px_rgba(12,137,254,0.12),0_8px_20px_rgba(12,137,254,0.2)]"
                      : "border-sky-100 bg-sky-50 shadow-sm animate-[sidebar-pulse_2.4s_ease-in-out_infinite]"
                  }`}
                >
                  <PanelRightOpen size={17} strokeWidth={2.2} className="size-[clamp(0.95rem,4.2vw,1.2rem)] transition-transform duration-300 group-hover:-translate-x-0.5" />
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
                <Dropdown
                  trigger={["click"]}
                  placement="bottomRight"
                  overlayStyle={{ width: avatarWidth, minWidth: 0 }}
                  menu={{
                    items: profileMenu,
                    className: "w-full! min-w-0! px-0!",
                  }}
                  popupRender={(menu) => (
                    <div
                      style={{ width: avatarWidth ? `${avatarWidth}px` : undefined }}
                      className="overflow-hidden rounded-xl bg-white shadow-lg ring-1 ring-slate-200"
                    >
                      {menu}
                    </div>
                  )}
                >
                  <button
                    ref={avatarButtonRef}
                    type="button"
                    onPointerDown={syncAvatarWidth}
                    aria-label={`منوی کاربری ${userInfo.name}`}
                    className="hidden max-[1199px]:flex min-[1200px]:hidden h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-white pl-3 pr-1.5 text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 max-md:h-[clamp(1.75rem,8vw,2.5rem)] max-md:gap-[clamp(0.25rem,1.5vw,0.5rem)] max-md:px-[clamp(0.25rem,2.4vw,0.75rem)]"
                  >
                    <Avatar icon={<CircleUserRound size={19} />} className="bg-white! text-(--primary)! max-md:h-[clamp(1.5rem,7vw,2rem)]! max-md:w-[clamp(1.5rem,7vw,2rem)]!" />
                    <span className="whitespace-nowrap text-xs font-medium max-md:text-[clamp(0.625rem,2.8vw,0.75rem)]">{userInfo.name}</span>
                  </button>
                </Dropdown>
              </div>
            </div>
          </header>
        </div>
      </div>
      <div className="h-20 w-full md:h-24" />
    </div>
  );
}
