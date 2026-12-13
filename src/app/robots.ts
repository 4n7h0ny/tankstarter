import { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Keep crawlers on real pages. Search Console showed about two thirds of
      // Googlebot's requests going to Next.js prefetch data (?_rsc=) and shared
      // builder links (?g=...), which all canonicalize to pages we already list.
      disallow: ["/*?_rsc=", "/*&_rsc=", "/*?g="],
    },
    sitemap: `${SITE.domain}/sitemap.xml`,
  };
}
