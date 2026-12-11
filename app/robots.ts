import type { MetadataRoute } from "next";
import { getConfiguredSiteUrl } from "../src/utils/url";

export default function robots(): MetadataRoute.Robots {
  const siteUrl =
    getConfiguredSiteUrl() ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined);

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/dashboard", "/login", "/register", "/under-construction"],
    },
    ...(siteUrl ? { sitemap: `${siteUrl}/sitemap.xml` } : {}),
  };
}
