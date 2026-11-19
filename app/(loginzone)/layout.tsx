import type { Metadata } from "next";
import { webName } from "../data/webname";
import ZoneProviders from "../zone-providers";
import LoginZoneShell from "../../src/components/layout/LoginZoneShell";

export const metadata: Metadata = {
  title: `ورود و ثبت‌نام | ${webName}`,
  robots: {
    index: false,
    follow: false,
  },
  alternates: { canonical: "/login" },
};

export default function LoginZoneLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ZoneProviders zone="landing">
      <LoginZoneShell>{children}</LoginZoneShell>
    </ZoneProviders>
  );
}
