import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContentPage, getContentPages } from "@/lib/content";
import { breadcrumbJsonLd, courseJsonLd, faqJsonLd, hospitalJsonLd, meta, personJsonLd } from "@/lib/seo";
import { ContentPageView, crumbsFor } from "@/components/sections";
import { JsonLd } from "@/components/JsonLd";

type Props = { params: Promise<{ slug: string[] }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  // Pages with their own route under app/ are left out here
  const own = new Set(["about/mission-vision"]);
  return (await getContentPages()).filter((p) => !own.has(p.path)).map((p) => ({ slug: p.path.split("/") }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await getContentPage((await params).slug.join("/"));
  if (!page) return {};
  return meta({ title: page.title, description: page.description, path: `/${page.path}`, image: page.images?.[0]?.src ?? page.person?.image, type: page.person ? "profile" : "website" });
}

export default async function ContentRoute({ params }: Props) {
  const page = await getContentPage((await params).slug.join("/"));
  if (!page) notFound();
  const crumbs = crumbsFor(page.path, page.title);
  const ld: unknown[] = [breadcrumbJsonLd(crumbs)];
  const faqs = page.sections.flatMap((s) => (s.type === "accordion" && s.faq ? s.items : []));
  if (faqs.length) ld.push(faqJsonLd(faqs));
  if (page.schema === "Hospital") ld.push(hospitalJsonLd({ name: page.title, description: page.description, path: `/${page.path}`, image: page.images?.[0]?.src }));
  if (page.course) ld.push(courseJsonLd({ ...page.course, path: `/${page.path}` }));
  if (page.person) ld.push(personJsonLd({ ...page.person, path: `/${page.path}`, description: page.description }));
  return (
    <>
      <JsonLd data={ld} />
      <ContentPageView page={page} crumbs={crumbs} />
    </>
  );
}
