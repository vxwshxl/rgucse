import type { MetadataRoute } from "next";
import { subjects } from "@/data/subjects";
import { abs } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-03");
  return [
    { url: abs("/"), lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...subjects
      .filter((s) => s.ready)
      .flatMap((s) => [
        { url: abs(`/${s.id}`), lastModified: now, changeFrequency: "weekly" as const, priority: 0.9 },
        ...["one-hour", "bank", "answers", "papers", "revise"].map((p) => ({ url: abs(`/${s.id}/${p}`), lastModified: now, changeFrequency: "weekly" as const, priority: 0.8 })),
        ...s.topics.map((t) => ({ url: abs(`/${s.id}/topic/${t.id}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
      ]),
  ];
}
