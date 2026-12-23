import type { Metadata } from "next";
import ZoneProviders from "../zone-providers";
import BottomNav from "../../src/components/layout/BottomNav";
import DashboardZoneShell from "../../src/components/layout/DashboardZoneShell";

export const metadata: Metadata = {
  title: "داشبورد",
  robots: {
    index: false,
    follow: false,
  },
  alternates: { canonical: "/dashboard" },
};

export default function DashboardZoneLayout({
  managers,
  students,
  admin,
}: {
  managers: React.ReactNode;
  students: React.ReactNode;
  admin: React.ReactNode;
}) {
  return (
    <ZoneProviders zone="dashboard">
      <DashboardZoneShell
        managers={managers}
        students={students}
        admin={admin}
      />
      <BottomNav />
    </ZoneProviders>
  );
}
