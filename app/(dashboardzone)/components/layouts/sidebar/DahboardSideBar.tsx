"use client";

import { X } from "lucide-react";
import { Avatar, Badge, Dropdown } from "antd";
import type { MenuProps } from "antd";
import { userStor } from "../../../../../src/store/user-store/userStore";
import { MenuItems } from "../../../../data/menuItem";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CircleUserRound, UserRound } from "lucide-react";
import { Logout } from "../../../../../src/components/widgets/logout";
import { usePathname } from "next/navigation";

export const DashboardSideBar = ({
  mobileOpen,
  onMobileOpenChange,
}: {
  mobileOpen: boolean;
  onMobileOpenChange: (open: boolean) => void;
}) => {
  const { userInfo } = userStor();
  const pathname = usePathname();
  const avatarButtonRef = useRef<HTMLButtonElement>(null);
  const avatarNameRef = useRef<HTMLSpanElement>(null);
  const [avatarWidth, setAvatarWidth] = useState<number>();
  const [avatarNameSize, setAvatarNameSize] = useState(14);

  useEffect(() => {
    const button = avatarButtonRef.current;
    if (!button) return;

    const observer = new ResizeObserver(() => setAvatarWidth(button.getBoundingClientRect().width));
    observer.observe(button);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const name = avatarNameRef.current;
    if (!name) return;

    const fitName = () => {
      if (!name.clientWidth) return;

      let size = 14;
      name.style.fontSize = `${size}px`;
      while (size > 10 && name.scrollWidth > name.clientWidth) {
        size -= 0.5;
        name.style.fontSize = `${size}px`;
      }
      setAvatarNameSize(size);
    };

    fitName();
    const observer = new ResizeObserver(fitName);
    observer.observe(name);
    return () => observer.disconnect();
  }, [userInfo?.name]);

  const filteredItems = MenuItems.filter(
    (item) => userInfo && item.roles.includes(userInfo.role),
  );

  const closeMobileMenu = () => onMobileOpenChange(false);
  const isItemActive = (link: string) =>
    pathname === link ||
    (link === "/dashboard/instance-list" && pathname.startsWith("/dashboard/instance-form/"));

  const profileMenu: MenuProps["items"] = [
    {
      key: "profile",
      icon: <UserRound size={16} />,
      label: <Link href="/dashboard/profile">Ù¾Ø±ÙˆÙØ§ÛŒÙ„</Link>,
    },
    {
      key: "logout",
      label: <Logout />,
    },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      <button
        type="button"
        aria-label="بستن منو"
        tabIndex={mobileOpen ? 0 : -1}
        onClick={closeMobileMenu}
        className={`
                    min-[1200px]:hidden fixed inset-0 z-[60]
                    bg-slate-950/25 backdrop-blur-[3px]
                    transition-[opacity,backdrop-filter,visibility] duration-500
                    ease-[cubic-bezier(0.22,1,0.36,1)]
                    ${
                      mobileOpen
                        ? "opacity-100 visible"
                        : "opacity-0 invisible pointer-events-none"
                    }
                `}
      />

      {/* Sidebar Wrapper */}
      <div
        dir="rtl"
        className={`
                    dashboard-scope
                    fixed right-0 top-0 bottom-0 z-[100]
                    hidden min-[1200px]:flex
                    h-auto min-h-0 items-stretch justify-center p-2
                    shrink-0
                    transition-[width] duration-300 ease-in-out
                    w-[clamp(210px,17vw,240px)]
                `}
      >
        <aside
          className={`
                        relative h-full min-h-0 w-full
                        bg-white rounded-3xl shadow-cu
                        ring-1 ring-gray-200
                        flex flex-col
                        overflow-hidden
                        transition-all duration-300 ease-in-out
                        p-2
                    `}
        >
          <div className="mt-5 flex h-12 min-h-12 w-full shrink-0 items-center">
            {userInfo ? (
              <Dropdown
                trigger={["click"]}
                disabled
                placement="bottomRight"
                overlayStyle={{ width: avatarWidth, minWidth: 0 }}
                menu={{
                  items: profileMenu,
                  className: "w-full! min-w-0! px-0!",
                }}
                popupRender={(menu) => (
                  <div className="w-full overflow-hidden rounded-xl bg-white shadow-lg ring-1 ring-slate-200">
                    {menu}
                  </div>
                )}
              >
                <button
                  ref={avatarButtonRef}
                  type="button"
                  aria-label={`Ù…Ù†ÙˆÛŒ Ú©Ø§Ø±Ø¨Ø±ÛŒ ${userInfo.name}`}
                  className="flex h-12 w-full shrink-0 cursor-default items-center gap-3 rounded-xl px-3 text-right text-gray-600"
                >
                  <Avatar
                    size={40}
                    icon={<CircleUserRound size={20} />}
                    className="shrink-0! rounded-lg! bg-gray-50! text-(--primary)!"
                  />
                  <span
                    ref={avatarNameRef}
                    style={{ fontSize: `${avatarNameSize}px` }}
                    className="min-w-0 flex-1 truncate text-right font-medium leading-5"
                  >
                    {userInfo.name}
                  </span>
                </button>
              </Dropdown>
            ) : (
              <div className="h-10 w-32 animate-pulse rounded-full bg-slate-100" />
            )}
          </div>

          {/* Menu */}
          <nav className="mt-8 min-h-0 w-full flex flex-1 flex-col gap-1.5 overflow-y-auto overflow-x-hidden">
            {!userInfo
              ? Array.from({ length: 6 }).map((_, index) => (
                  <div key={index} className="flex h-12 w-full items-center gap-3 rounded-xl px-3">
                    <span className="size-9 animate-pulse rounded-lg bg-slate-100" />
                    <span className="h-3 w-24 animate-pulse rounded-full bg-slate-100" />
                  </div>
                ))
              : filteredItems.map((item) => {
              const Icon = item.icon;
              const isActive = isItemActive(item.link);

              return (
                <Link
                  key={item.link}
                  href={item.link}
                  title={item.label}
                  aria-current={isActive ? "page" : undefined}
                  className={`
                                        group relative
                                        w-full h-12 shrink-0
                                        rounded-xl
                                        flex items-center
                                        transition-all duration-200
                                        px-3 gap-3
                                        ${
                                          isActive
                                            ? "bg-(--primary)/10 text-(--primary)"
                                            : "text-gray-600 hover:bg-gray-50 hover:text-(--primary)"
                                        }
                                    `}
                >
                  <div
                    className={`
                                            w-9 h-9 shrink-0 rounded-lg
                                            flex items-center justify-center
                                            transition-all duration-200
                                            ${
                                              isActive
                                                ? "bg-(--primary) text-white"
                                                : "bg-gray-50 text-gray-500 group-hover:bg-(--primary)/10 group-hover:text-(--primary)"
                                            }
                                        `}
                  >
                    <Icon className="text-lg" />
                  </div>

                  <span
                    className={`
                                            text-sm font-medium whitespace-nowrap
                                            overflow-hidden
                                            transition-all duration-200
                                            max-w-[180px] opacity-100
                                        `}
                  >
                    {item.label}
                  </span>

                  {(item.count ?? 0) > 0 && (
                    <span
                      className={`
                                                transition-all duration-200
                                                opacity-100
                                            `}
                    >
                      <Badge count={item.count} />
                    </span>
                  )}
                </Link>
              );
              })}
            {userInfo && <Logout sidebar />}
          </nav>
        </aside>
      </div>

      {/* Mobile Sidebar */}
      <aside
        dir="rtl"
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
        className={`
        min-[1200px]:hidden fixed inset-y-0 right-0 z-[130]
                    w-[min(70vw,300px)]
                    bg-white shadow-2xl
                    flex flex-col p-4
                    rounded-l-3xl
                    will-change-transform
                    transition-[transform,box-shadow,border-radius] duration-500
                    ease-[cubic-bezier(0.22,1,0.36,1)]
                    ${mobileOpen ? "translate-x-0" : "translate-x-full"}
                `}
      >
        <button
          type="button"
          onClick={closeMobileMenu}
          aria-label="بستن سایدبار"
          className="absolute left-4 top-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-500 active:scale-95"
        >
          <X size={19} />
        </button>

        {/* Mobile Header */}
        <div className="mb-5 flex items-center justify-between pr-1 pt-1">
          <span className="text-base font-bold text-gray-800">پنل کاربری</span>
        </div>

        {/* Mobile Menu */}
        <nav className="w-full mt-5 flex flex-col gap-2 overflow-y-auto">
          {!userInfo
            ? Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="flex min-h-12 w-full items-center gap-3 rounded-xl px-3">
                  <span className="size-9 animate-pulse rounded-lg bg-slate-100" />
                  <span className="h-3 w-28 animate-pulse rounded-full bg-slate-100" />
                </div>
              ))
            : filteredItems.map((item) => {
            const Icon = item.icon;
            const isActive = isItemActive(item.link);

            return (
              <Link
                key={item.link}
                href={item.link}
                onClick={closeMobileMenu}
                aria-current={isActive ? "page" : undefined}
                className={`
                                    relative w-full min-h-12 px-3 pl-10 rounded-xl
                                    flex items-center gap-3
                                    transition-all duration-200
                                    ${
                                      isActive
                                        ? "bg-(--primary)/10 text-(--primary)"
                                        : "text-gray-600 hover:bg-gray-50"
                                    }
                                `}
              >
                <div
                  className={`
                                        w-9 h-9 shrink-0 rounded-lg
                                        flex items-center justify-center
                                        ${
                                          isActive
                                            ? "bg-(--primary) text-white"
                                            : "bg-gray-50 text-gray-500"
                                        }
                                    `}
                >
                  <Icon className="text-lg" />
                </div>

                <span className="min-w-0 flex-1 break-words text-sm font-medium leading-5">{item.label}</span>

                {(item.count ?? 0) > 0 && (
                  <span className="absolute left-3 top-1/2 flex -translate-y-1/2 items-center">
                    <Badge count={item.count} />
                  </span>
                )}
              </Link>
            );
            })}
          {userInfo && <Logout sidebar />}
        </nav>
      </aside>
    </>
  );
};
