import type { Metadata } from "next";
import { webName } from "../data/webname";

export const metadata: Metadata = {
  title: `به‌زودی | ${webName}`,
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
