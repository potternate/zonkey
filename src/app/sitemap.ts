import type { MetadataRoute } from "next";
import { toIsoDate } from "@/lib/game/daily";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const todayUtc = new Date(`${toIsoDate(new Date())}T00:00:00Z`);

  return [
    {
      url: "https://zonkey.io",
      lastModified: todayUtc,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: "https://zonkey.io/daily",
      lastModified: todayUtc,
      changeFrequency: "daily",
      priority: 0.8,
    },
  ];
}
