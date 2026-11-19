"use client";

import { message } from "antd";
import { useRouter } from "next/navigation";
import { UserAuthProvider } from "../../providers/userAuth";
import { userStor } from "../../store/user-store/userStore";
import { DashboardHeader } from "../../../app/(dashboardzone)/components/layouts/header/header";
import { DahboardSideBar } from "../../../app/(dashboardzone)/components/layouts/sidebar/sideBar";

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

  return (
    <>
      {userInfo && <DashboardHeader {...userInfo} />}
      <UserAuthProvider
        failAction={() => {
          message.warning("ابتدا وارد شوید ");
          router.push("/login");
        }}
        showMessage
      >
        <div className="flex w-full items-center justify-start dashboard-scope">
          <DahboardSideBar />
          <div className="h-[84vh] w-[80%] overflow-y-scroll cu-scroll max-md:w-full! max-md:p-5">
            {userInfo?.role === "managers"
              ? managers
              : userInfo?.role === "students"
                ? students
                : userInfo?.role === "admin"
                  ? admin
                  : null}
          </div>
        </div>
      </UserAuthProvider>
    </>
  );
}
