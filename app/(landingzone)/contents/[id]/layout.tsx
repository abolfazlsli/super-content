import type { Metadata } from "next";
import { webName } from "../../../data/webname";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const canonical = `/contents/${encodeURIComponent(id)}`;

  return {
    title: "جزئیات محتوا",
    description: `جزئیات، مشخصات و فایل‌های محتوای آموزشی در ${webName}.`,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "article",
      url: canonical,
      title: "جزئیات محتوا",
      description: `جزئیات، مشخصات و فایل‌های محتوای آموزشی در ${webName}.`,
    },
    twitter: {
      card: "summary",
      title: "جزئیات محتوا",
      description: `جزئیات، مشخصات و فایل‌های محتوای آموزشی در ${webName}.`,
    },
  };
}

export default function ContentDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
