import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fill, getCollection, getItem, getPage, getSite, getSlugs } from "@/lib/content";
import { Reveal } from "@/components/motion";
import { SocialIcons } from "@/components/cards";
import { Img } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getSlugs("team")).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await getItem("team", (await params).slug);
  return { title: item?.name ?? "Team" };
}

export default async function TeamDetail({ params }: Props) {
  const { slug } = await params;
  const [m, d, page, site] = await Promise.all([getItem("team", slug), getCollection("teamDetailDefaults"), getPage("team"), getSite()]);
  if (!m) notFound();
  const v = { name: m.name };
  const rows = [
    { k: d.labels.responsibility, val: d.responsibility },
    { k: d.labels.experience, val: d.experienceYears },
    { k: d.labels.email, val: d.email, accent: true },
  ];
  return (
    <section className="section-x pt-[200px] pb-[120px] max-lg:pt-[160px] max-lg:pb-[100px] max-md:pt-[130px] max-md:pb-[80px]">
      <div className="container-x flex flex-col gap-[120px] max-lg:gap-[80px] max-md:gap-[50px]">
        <Reveal delay={0.2} className="mx-auto flex w-[900px] max-w-full flex-col items-center gap-[20px] text-center">
          <h1 className="t-h1 w-full text-brand">{page.detail.title}</h1>
          <p className="t-body max-w-[705px]">{page.detail.text}</p>
        </Reveal>
        <div className="flex justify-between max-lg:flex-col max-lg:gap-[50px]">
          <Reveal delay={0.2} className="sticky top-[50px] aspect-square w-[550px] shrink-0 self-start overflow-hidden rounded-[10px] max-lg:relative max-lg:top-0 max-lg:w-full max-lg:max-w-[550px]">
            <Img src={m.image} alt={m.name} eager className="absolute inset-0 h-full w-full object-cover" />
          </Reveal>
          <Reveal delay={0.4} className="flex w-[700px] max-w-full flex-col gap-[40px] pl-[50px] max-lg:w-full max-lg:pl-0">
            <div className="flex flex-col gap-[10px]">
              <h2 className="t-h2 text-brand">{m.name}</h2>
              <p className="t-body">{fill(d.bio, v)}</p>
            </div>
            <div className="flex flex-col gap-[12px]">
              {rows.map((r) => (
                <div key={r.k} className="flex gap-[10px] text-[14px] leading-[14px] capitalize">
                  <span className="font-semibold text-brand">{r.k}</span>
                  <span className={r.accent ? "text-accent" : "text-gray"}>{r.val}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-col">
              <h4 className="t-h4 text-brand capitalize">{d.experienceTitle}</h4>
              <p className="t-body pt-[27.2px]">{fill(d.experience, v)}</p>
              <h4 className="t-h4 pt-[38.4px] text-brand capitalize">{d.followTitle}</h4>
              <p className="t-body pt-[27.2px]">{fill(d.follow, v)}</p>
            </div>
            <SocialIcons socials={site.socials} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
