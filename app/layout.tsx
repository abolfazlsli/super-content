import type { Metadata, Viewport } from "next";
// import { Vazirmatn } from "next/font/google";

import "./globals.css";
import { UserAuthProvider } from "../src/providers/userAuth";
import { webName } from "./data/webname";
import NextTopLoader from "nextjs-toploader";
import {
  getConfiguredApiOrigin,
  getConfiguredSiteUrl,
} from "../src/utils/url";

const siteDescription = `${webName} بهترین منبع برای دروس`;
const siteUrl = getConfiguredSiteUrl();
const apiOrigin = getConfiguredApiOrigin();
const structuredData = siteUrl
  ? {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          name: webName,
          url: siteUrl,
        },
        {
          "@type": "WebSite",
          name: webName,
          url: siteUrl,
          inLanguage: "fa-IR",
          potentialAction: {
            "@type": "SearchAction",
            target: `${siteUrl}/contents?q={search_term_string}`,
            "query-input": "required name=search_term_string",
          },
        },
      ],
    }
  : null;

// const vazirmatn = Vazirmatn({
//   subsets: ["arabic"],
//   display: "swap",
//   variable: "--font-vazir",
//   weight: ["400", "500", "600", "700"],
// });

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: webName,
    template: `%s | ${webName}`,
  },
  description: siteDescription,
  applicationName: webName,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: webName,
    title: webName,
    description: siteDescription,
    ...(siteUrl ? { url: siteUrl } : {}),
  },
  twitter: {
    card: "summary",
    title: webName,
    description: siteDescription,
  },
  icons: {
    icon: "/icon.png",
  },
  ...(siteUrl ? { alternates: { canonical: "/" } } : {}),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f7f8f8",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href="/fonts/Vazirmatn-Regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        {apiOrigin ? (
          <>
            <link rel="preconnect" href={apiOrigin} crossOrigin="anonymous" />
            <link rel="dns-prefetch" href={apiOrigin} />
          </>
        ) : null}
      </head>
      <body>
        {structuredData ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
          />
        ) : null}
        <NextTopLoader />
        <UserAuthProvider>{children}</UserAuthProvider>
      </body>
    </html>
  );
}
