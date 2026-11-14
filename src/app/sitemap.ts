import { MetadataRoute } from "next";
import { SPECIES } from "@/data/species";
import { TANKS } from "@/data/tanks";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${SITE.domain}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority,
  });

  return [
    page("", 1),
    page("/tanks", 0.8),
    page("/fish", 0.8),
    page("/calculators", 0.6),
    page("/calculators/tank-volume", 0.6),
    page("/calculators/heater-size", 0.7),
    page("/calculators/water-change", 0.6),
    page("/how-it-works", 0.4),
    ...TANKS.map((t) => page(`/tanks/${t.slug}`, 0.9)),
    ...SPECIES.map((s) => page(`/fish/${s.slug}`, 0.8)),
  ];
}
