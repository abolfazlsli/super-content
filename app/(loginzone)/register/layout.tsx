import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ثبت‌نام",
  robots: { index: false, follow: false },
  alternates: { canonical: "/register" },
};

export default function RegisterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
