import type { Metadata } from "next";
import { getCollection, getPage } from "@/lib/content";
import { Reveal } from "@/components/motion";
import { BlogCard } from "@/components/cards";
import { SectionLabel } from "@/components/ui";

export const metadata: Metadata = { title: "Blog" };

export default async function BlogPage() {
  const [page, posts] = await Promise.all([getPage("blog"), getCollection("blog")]);
  return (
    <>
      <section className="section-x pt-[200px] pb-[80px] max-lg:pt-[160px] max-md:pt-[130px] max-md:pb-[50px]">
        <Reveal delay={0.2} className="container-x flex justify-between gap-[40px] max-lg:flex-col max-lg:gap-[20px]">
          <SectionLabel className="pt-[14px]">{page.label}</SectionLabel>
          <div className="flex w-[770px] max-w-full flex-col gap-[20px] pl-[40px] max-lg:pl-0">
            <h1 className="t-h1-sm whitespace-pre-line text-brand capitalize max-md:whitespace-normal">{page.title}</h1>
            <p className="t-body max-w-[600px]">{page.text}</p>
          </div>
        </Reveal>
      </section>
      <section className="section-x pb-[120px] max-md:pb-[80px]">
        <div className="container-x grid grid-cols-3 gap-x-[20px] gap-y-[60px] max-lg:grid-cols-2 max-md:grid-cols-1">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={0.2 + (i % 3) * 0.2}>
              <BlogCard p={p} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
