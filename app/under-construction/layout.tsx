import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "به‌زودی",
  robots: {
    index: false,
    follow: false,
  },
  alternates: { canonical: "/under-construction" },
};

export default function UnderConstructionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
