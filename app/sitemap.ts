import type { MetadataRoute } from "next";
import { getCollection, getContentPages } from "@/lib/content";
import { abs } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [pages, programs, faculty, news] = await Promise.all([getContentPages(), getCollection("programs"), getCollection("faculty"), getCollection("news")]);
  const top = ["/", "/about", "/programs", "/admissions", "/hospital", "/academics/faculty", "/news", "/careers", "/contact", "/faqs"];
  const paths = new Set<string>([
    ...top,
    ...pages.map((p) => `/${p.path}`),
    ...programs.map((p) => p.href),
    ...faculty.map((p) => `/academics/faculty/${p.slug}`),
    ...news.map((p) => `/news/${p.slug}`),
  ]);
  return [...paths].map((p) => {
    const depth = p === "/" ? 0 : p.split("/").length - 1;
    return { url: abs(p), changeFrequency: depth <= 1 ? "weekly" : "monthly", priority: p === "/" ? 1 : depth === 1 ? 0.8 : depth === 2 ? 0.6 : 0.5 };
  });
}
