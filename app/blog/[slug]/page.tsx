import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCollection, getItem, getPage, getSite, getSlugs } from "@/lib/content";
import { Chip, Rich } from "@/components/page-parts";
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

const field = "hairline flex rounded-[10px]";
const text = "w-full bg-transparent text-[16px] leading-[27.2px] text-brand";

function Photo({ src, className, eager }: { src: string; className: string; eager?: boolean }) {
  return (
    <Reveal delay={0.2} className={`relative overflow-hidden rounded-[10px] ${className}`}>
      <Img src={src} alt="" eager={eager} className="absolute inset-0 h-full w-full object-cover" />
    </Reveal>
  );
}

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
  const det = page.detail;
  const related = all.slice(0, 3);
  return (
    <>
      <section className="section-x pt-[200px] pb-[60px] max-lg:pt-[160px] max-md:pt-[130px] max-md:pb-[40px]">
        <div className="container-x flex flex-col gap-[120px] max-lg:gap-[80px] max-md:gap-[50px]">
          <Reveal delay={0.2} className="mx-auto flex w-[1000px] max-w-full flex-col items-center gap-[16px] text-center">
            <h1 className="text-[90px] leading-[108px] font-semibold tracking-[-1.8px] text-brand max-lg:text-[64px] max-lg:leading-[72px] max-md:text-[40px] max-md:leading-[46px] max-md:tracking-[-0.8px]">
              {det.title}
            </h1>
            <p className="t-body w-[750px] max-w-full">{det.text}</p>
          </Reveal>

          <div className="flex flex-col gap-[60px] max-md:gap-[40px]">
            <div className="flex flex-col gap-[60px] max-md:gap-[40px]">
              <Photo src={post.image} eager className="h-[701px] max-lg:h-[480px] max-md:h-[280px]" />

              <Reveal delay={0.2} className="flex flex-col gap-[24px]">
                <Meta author={post.author} date={post.date} />
                <h3 className="t-h2 text-brand">{post.title}</h3>
                <Rich html={d.introHtml} className="!gap-0" />
              </Reveal>

              <Reveal delay={0.2} className="hairline flex flex-col gap-[60px] rounded-[10px] bg-white p-[40px] max-md:gap-[40px] max-md:p-[24px]">
                <div className="flex flex-col gap-[30px]">
                  <Img src={d.quoteIcon} alt="" className="h-[45px] w-[60px]" />
                  <h4 className="t-h4 text-brand capitalize">{d.quote}</h4>
                </div>
                <div className="flex flex-col gap-[10px]">
                  <p className="text-[20px] leading-[20px] font-semibold text-brand">{d.quoteAuthor}</p>
                  <p className="text-[14px] leading-[14px] text-brand capitalize">{d.quoteRole}</p>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <Rich html={d.keyPointsHtml} className="!gap-0" />
              </Reveal>

              <div className="grid grid-cols-2 gap-[20px] max-md:grid-cols-1">
                {d.gallery.slice(0, 2).map((src) => (
                  <Photo key={src} src={src} className="h-[560px] max-lg:h-[420px] max-md:h-[300px]" />
                ))}
              </div>

              <Reveal delay={0.2}>
                <Rich html={d.howHtml} className="!gap-0" />
              </Reveal>

              <Photo src={d.image} className="h-[599px] max-lg:h-[420px] max-md:h-[260px]" />

              <Reveal delay={0.2} className="flex items-center justify-between gap-[20px] max-md:flex-col max-md:items-start">
                <div className="flex flex-wrap items-center gap-[20px]">
                  <span className="text-[14px] leading-[14px] font-semibold text-brand capitalize">{det.tagsLabel}</span>
                  <div className="flex flex-wrap gap-[10px]">
                    {d.tags.map((t) => (
                      <Chip key={t}>{t}</Chip>
                    ))}
                  </div>
                </div>
                <SocialIcons socials={site.socials} />
              </Reveal>
            </div>

            <Reveal delay={0.2} className="flex flex-col gap-[30px] border-t border-line pt-[60px] max-md:pt-[40px]">
              <h4 className="t-h4 text-brand capitalize">{det.commentTitle}</h4>
              <form action="#" className="flex flex-col gap-[20px] bg-white">
                <div className="flex gap-[20px] max-md:flex-col">
                  <label className={`${field} flex-1 px-[20px] py-[16px]`}>
                    <input name="Name" placeholder={det.namePlaceholder} className={`${text} h-[27px]`} />
                  </label>
                  <label className={`${field} flex-1 px-[20px] py-[16px]`}>
                    <input name="Email" type="email" placeholder={det.emailPlaceholder} className={`${text} h-[27px]`} />
                  </label>
                </div>
                <label className={field}>
                  <textarea name="Message" placeholder={det.commentPlaceholder} className={`${text} h-[150px] resize-none px-[20px] py-[16px]`} />
                </label>
                <Checkbox label={det.saveLabel} />
                <div>
                  <ArrowButton label={det.commentButton} variant="submit" type="submit" />
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-x pt-[60px] pb-[120px] max-md:pt-[40px] max-md:pb-[80px]">
        <div className="container-x flex flex-col gap-[80px] max-md:gap-[48px]">
          <Reveal delay={0.2} className="mx-auto flex w-[570px] max-w-full flex-col items-center gap-[20px] text-center">
            <SectionLabel>{det.relatedLabel}</SectionLabel>
            <h2 className="t-h2 text-brand">{det.relatedTitle}</h2>
          </Reveal>
          <div className="grid grid-cols-3 items-center gap-[20px] max-lg:grid-cols-2 max-lg:items-start max-md:grid-cols-1">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={0.4 + i * 0.2}>
                <BlogCard p={p} tall={i === 1} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
