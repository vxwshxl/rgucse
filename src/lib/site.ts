export const SITE = {
  name: "rguCSE",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://rgucse.vercel.app").replace(/\/$/, ""),
  title: "rguCSE · theory exam prep for 5th semester CSE",
  description:
    "Free exam prep for 5th semester CSE theory papers: important questions with definition-first, point-wise answers sized to marks, model question papers, flash recall and last-minute revision sheets.",
  keywords: [
    "principles of management important questions",
    "principles of management 5 marks answers",
    "planning process steps",
    "Fayol 14 principles of management",
    "Taylor scientific management principles",
    "recruitment and selection process",
    "barriers to communication",
    "leadership theories",
    "strategic management process",
    "B.Tech CSE 5th semester",
    "model question paper with answers",
  ],
};

export const abs = (path = "/") => `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;

/** Serialise JSON-LD safely for a <script type="application/ld+json"> tag. */
export const ld = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });

export function pageMeta(title: string, description: string, path: string) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website" as const, siteName: SITE.name },
    twitter: { card: "summary_large_image" as const, title, description },
  };
}
