import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCollection, getItem, getPage, getSite, getSlugs } from "@/lib/content";
import { Rich } from "@/components/page-parts";
import { Reveal } from "@/components/motion";
import { BlogCard, Meta, SocialIcons } from "@/components/cards";
import { Checkbox } from "@/components/forms";
import { ArrowButton, Img, SectionLabel } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getSlugs("blog")).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await getItem("blog", (await params).slug);
  return { title: item?.title ?? "Blog" };
}

const input = "hairline w-full rounded-[10px] bg-white px-[20px] py-[16px] text-[16px] text-brand";

export default async function BlogDetail({ params }: Props) {
  const { slug } = await params;
  const [post, d, page, all, site] = await Promise.all([
    getItem("blog", slug),
    getCollection("blogDetailDefaults"),
    getPage("blog"),
    getCollection("blog"),
    getSite(),
  ]);
  if (!post) notFound();
  const related = all.filter((p) => p.slug !== slug).slice(0, 3);
  return (
    <>
      <section className="section-x pt-[200px] pb-[80px] max-lg:pt-[160px] max-md:pt-[130px] max-md:pb-[50px]">
        <Reveal delay={0.2} className="container-x flex flex-col items-center gap-[20px] text-center">
          <h1 className="max-w-[1000px] text-[90px] leading-[108px] font-semibold tracking-[-1.8px] text-brand max-lg:text-[64px] max-lg:leading-[72px] max-md:text-[40px] max-md:leading-[46px] max-md:tracking-[-0.8px]">
            {page.detail.title}
          </h1>
          <p className="t-body max-w-[600px]">{page.detail.text}</p>
        </Reveal>
      </section>
      <section className="section-x pb-[120px] max-md:pb-[80px]">
        <div className="container-x flex flex-col gap-[60px]">
          <Reveal delay={0.2} className="relative h-[701px] overflow-hidden rounded-[10px] max-lg:h-[480px] max-md:h-[280px]">
            <Img src={post.image} alt={post.title} eager className="absolute inset-0 h-full w-full object-cover" />
          </Reveal>
          <Reveal delay={0.2} className="mx-auto flex w-full max-w-[900px] flex-col gap-[40px]">
            <div className="flex flex-col gap-[20px]">
              <Meta author={post.author} date={post.date} />
              <h3 className="t-h3 text-brand capitalize">{post.title}</h3>
            </div>
            <Rich html={d.introHtml} />
            <div className="hairline card-shadow flex flex-col gap-[30px] rounded-[10px] bg-white p-[40px] max-md:p-[24px]">
              <Img src={d.quoteIcon} alt="" className="size-[50px]" />
              <p className="t-h5 text-brand">{d.quote}</p>
              <div className="flex flex-col gap-[8px]">
                <span className="t-link18 text-brand">{d.quoteAuthor}</span>
                <span className="text-[14px] leading-[14px] text-gray">{d.quoteRole}</span>
              </div>
            </div>
            <Rich html={d.keyPointsHtml} />
          </Reveal>
          <div className="grid grid-cols-2 gap-[20px] max-md:grid-cols-1">
            {d.gallery.slice(0, 2).map((src, i) => (
              <Reveal key={src} delay={0.2 + i * 0.2} className="relative h-[560px] overflow-hidden rounded-[10px] max-md:h-[300px]">
                <Img src={src} alt="" className="absolute inset-0 h-full w-full object-cover" />
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2} className="mx-auto w-full max-w-[900px]">
            <Rich html={d.howHtml} />
          </Reveal>
          <Reveal delay={0.2} className="relative h-[599px] overflow-hidden rounded-[10px] max-lg:h-[420px] max-md:h-[260px]">
            <Img src={d.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
          </Reveal>
          <Reveal delay={0.2} className="mx-auto flex w-full max-w-[900px] flex-col gap-[60px]">
            <div className="flex items-center justify-between gap-[20px] border-y border-line py-[30px] max-md:flex-col max-md:items-start">
              <div className="flex flex-wrap items-center gap-[10px]">
                <span className="text-[14px] leading-[14px] font-semibold text-brand">Tags:</span>
                {d.tags.map((t) => (
                  <span key={t} className="rounded-[6px] bg-soft px-[12px] py-[8px] text-[14px] leading-[14px] text-brand">
                    {t}
                  </span>
                ))}
              </div>
              <SocialIcons socials={site.socials} />
            </div>
            <form action="#" className="flex flex-col gap-[30px]">
              <h4 className="t-h4 text-brand">{page.detail.commentTitle}</h4>
              <div className="flex gap-[20px] max-md:flex-col">
                <input name="name" placeholder="Name" className={input} style={{ ["--hl" as string]: "#e2e2e2" }} />
                <input name="email" type="email" placeholder="Email" className={input} style={{ ["--hl" as string]: "#e2e2e2" }} />
              </div>
              <textarea name="comment" placeholder="Comment" className={`${input} h-[180px] resize-none`} />
              <Checkbox label="Save my name, email, and website in this browser for the next time I comment" />
              <div>
                <ArrowButton label="Make your comment" variant="dark" type="submit" />
              </div>
            </form>
          </Reveal>
        </div>
      </section>
      <section className="bg-soft section-x py-[120px] max-md:py-[80px]">
        <div className="container-x flex flex-col gap-[80px] max-md:gap-[48px]">
          <Reveal delay={0.2} className="mx-auto flex w-[600px] max-w-full flex-col items-center gap-[20px] text-center">
            <SectionLabel>{page.detail.relatedLabel}</SectionLabel>
            <h2 className="t-h2 text-brand">{page.detail.relatedTitle}</h2>
          </Reveal>
          <div className="grid grid-cols-3 gap-[20px] max-lg:grid-cols-2 max-md:grid-cols-1">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={0.4 + i * 0.2}>
                <BlogCard p={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
