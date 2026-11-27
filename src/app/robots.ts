import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  // Non-production environments (dev, staging) must never be indexed.
  const production = process.env.SARANAM_ENV === "production";
  return production
    ? {
        rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/search"] }],
        sitemap: absoluteUrl("/sitemap.xml"),
      }
    : { rules: [{ userAgent: "*", disallow: "/" }] };
}
