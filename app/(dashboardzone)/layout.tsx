import type { Metadata } from "next";
import { webName } from "../data/webname";
import ZoneProviders from "../zone-providers";
import DashboardZoneShell from "../../src/components/layout/DashboardZoneShell";

export const metadata: Metadata = {
  title: `داشبورد | ${webName}`,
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
    </ZoneProviders>
  );
}
