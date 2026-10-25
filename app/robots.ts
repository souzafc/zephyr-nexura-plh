import type { MetadataRoute } from "next";
import { ALLOWED_CRAWLERS } from "@/lib/crawler-guard";
import { siteUrl } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", disallow: "/" },
      ...ALLOWED_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: "/",
      })),
      // Firecrawl applies "*" and FirecrawlAgent together. Space33Bot is only
      // the user agent sent when the product fetches a page.
      { userAgent: "FirecrawlAgent", allow: "/" },
    ],
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}
