import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

const paths = [
  "/",
  "/about",
  "/services",
  "/service-areas",
  "/portfolio",
  "/materials",
  "/reviews",
  "/contact",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteUrl();
  return paths.map((path) => ({
    url: `${origin}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
