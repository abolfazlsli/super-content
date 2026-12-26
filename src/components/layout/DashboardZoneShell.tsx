"use client";

import { message } from "antd";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { UserAuthProvider } from "../../providers/userAuth";
import { userStor } from "../../store/user-store/userStore";
import { DashboardHeader } from "./DashboardHeader";
import { DashboardLoadingState } from "./DashboardLoadingState";
import { DashboardSideBar } from "../../../app/(dashboardzone)/components/layouts/sidebar/DahboardSideBar";

export default function DashboardZoneShell({
  managers,
  students,
  admin,
}: {
  managers: React.ReactNode;
  students: React.ReactNode;
  admin: React.ReactNode;
}) {
  const router = useRouter();
  const { userInfo, isLoggingOut } = userStor();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="dashboard-scope flex h-dvh flex-col overflow-hidden overscroll-none">
      <DashboardHeader
        userInfo={userInfo}
        mobileSidebarOpen={mobileSidebarOpen}
        onMobileSidebarToggle={() => setMobileSidebarOpen((open) => !open)}
      />

      <UserAuthProvider
        failAction={() => {
          message.warning("ابتدا وارد شوید ");
          router.push("/login");
        }}
        showMessage
      >
        <div
          dir="rtl"
          className="flex min-h-0 w-full flex-1 flex-col pt-0 pb-[var(--bottom-nav-height)] overscroll-none md:pt-1 md:pb-0 min-[1200px]:pt-3"
        >
          <main
            className="mx-auto flex min-h-0 min-w-0 flex-1 w-full overflow-y-auto overflow-x-hidden overscroll-y-contain rounded-3xl bg-white p-2 shadow-cu ring-1 ring-gray-200 cu-scroll [contain:layout_paint] [touch-action:pan-y] [scrollbar-gutter:stable] max-md:rounded-none max-md:p-0 max-md:shadow-none max-md:ring-0 md:max-[1199px]:rounded-none md:max-[1199px]:p-0 md:max-[1199px]:shadow-none md:max-[1199px]:ring-0 min-[1200px]:w-[calc(100vw-clamp(420px,34vw,480px)-1rem)] min-[1200px]:max-w-none"
          >
            {userInfo?.role === "managers" ? (
              managers
            ) : userInfo?.role === "students" ? (
              students
            ) : userInfo?.role === "admin" ? (
              admin
            ) : (
              <DashboardLoadingState isLoggingOut={isLoggingOut} />
            )}
          </main>
        </div>

        <DashboardSideBar
          mobileOpen={mobileSidebarOpen}
          onMobileOpenChange={setMobileSidebarOpen}
        />
      </UserAuthProvider>
    </div>
  );
}
