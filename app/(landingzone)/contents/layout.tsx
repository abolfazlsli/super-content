import type { Metadata } from "next";
import { webName } from "../../data/webname";

export const metadata: Metadata = {
  title: "محتوای آموزشی",
  description: `جست‌وجو و مرور محتوای آموزشی در ${webName}.`,
  alternates: { canonical: "/contents" },
  openGraph: {
    type: "website",
    url: "/contents",
    title: "محتوای آموزشی",
    description: `جست‌وجو و مرور محتوای آموزشی در ${webName}.`,
  },
};

export default function ContentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
