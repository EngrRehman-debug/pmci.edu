/**
 * Single content source for the whole site.
 *
 * Every page/component reads data through the functions below — never by
 * importing `content/site.json` directly. To plug in a headless CMS later
 * (Sanity, Strapi, Contentful, Payload, …) only this file needs to change:
 * keep the function signatures and return the same shapes.
 */
import data from "@/content/site.json";

export type SiteContent = typeof data;
export type Site = SiteContent["site"];
export type Pages = SiteContent["pages"];
export type Collections = SiteContent["collections"];

export type Program = Collections["programs"][number];
export type ClassItem = Collections["classes"][number];
export type EventItem = Collections["events"][number];
export type TeamMember = Collections["team"][number];
export type BlogPost = Collections["blog"][number];
export type Career = Collections["careers"][number];
export type Link = { label: string; href: string };

export async function getSite(): Promise<Site> {
  return data.site;
}

export async function getPage<K extends keyof Pages>(key: K): Promise<Pages[K]> {
  return data.pages[key];
}

export async function getCollection<K extends keyof Collections>(key: K): Promise<Collections[K]> {
  return data.collections[key];
}

type Sluggable = { slug: string };

export async function getItem<K extends keyof Collections>(
  key: K,
  slug: string,
): Promise<(Collections[K] extends Array<infer T> ? T : never) | undefined> {
  const list = data.collections[key] as unknown as Sluggable[];
  return list.find((i) => i.slug === slug) as never;
}

export async function getSlugs<K extends keyof Collections>(key: K): Promise<string[]> {
  return (data.collections[key] as unknown as Sluggable[]).map((i) => i.slug);
}

/** Replace `{name}` style tokens in template strings. */
export function fill(template: string, vars: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
}
