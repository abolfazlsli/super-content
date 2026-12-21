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
  const { userInfo } = userStor();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="dashboard-scope h-dvh overflow-hidden">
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
          className="h-[calc(100dvh-6rem)] w-full min-h-0 pt-1 max-md:h-[calc(100dvh-5rem)] min-[1200px]:pt-3"
        >
          <main className="mx-auto h-full w-full min-h-0 min-w-0 overflow-y-auto rounded-3xl bg-white p-2 shadow-cu ring-1 ring-gray-200 cu-scroll min-[1200px]:h-[calc(100dvh-7.25rem)] min-[1200px]:w-[calc(100vw-clamp(420px,34vw,480px)-1rem)] min-[1200px]:max-w-none md:max-[1199px]:rounded-none md:max-[1199px]:p-0 md:max-[1199px]:shadow-none md:max-[1199px]:ring-0">
              {userInfo?.role === "managers"
                ? managers
                : userInfo?.role === "students"
                  ? students
                  : userInfo?.role === "admin"
                    ? admin
                    : <DashboardLoadingState />}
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
