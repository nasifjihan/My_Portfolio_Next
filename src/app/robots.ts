import type { MetadataRoute } from "next";
import { getSiteSettings } from "@/lib/payload";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const site = await getSiteSettings();
  const base = site.url.replace(/\/+$/, "");

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
