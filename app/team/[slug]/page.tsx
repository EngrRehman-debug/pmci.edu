import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fill, getCollection, getItem, getPage, getSite, getSlugs } from "@/lib/content";
import { DetailTitle } from "@/components/page-parts";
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
    ["Responsibility", d.responsibility],
    ["Experience", d.experienceYears],
    ["Email", d.email],
  ];
  return (
    <>
      <DetailTitle className="max-w-[700px]">
        <h1 className="t-h1 text-brand capitalize">{page.detail.title}</h1>
        <p className="t-body">{page.detail.text}</p>
      </DetailTitle>
      <section className="section-x pb-[120px] max-md:pb-[80px]">
        <div className="container-x flex max-lg:flex-col max-lg:gap-[50px]">
          <Reveal delay={0.2} className="relative aspect-square w-[550px] shrink-0 overflow-hidden rounded-[10px] max-lg:w-full">
            <Img src={m.image} alt={m.name} eager className="absolute inset-0 h-full w-full object-cover" />
          </Reveal>
          <Reveal delay={0.4} className="flex w-[750px] max-w-full flex-col gap-[40px] pl-[50px] max-lg:pl-0">
            <div className="flex flex-col gap-[14px]">
              <h2 className="t-h2 text-brand capitalize">{m.name}</h2>
              <p className="t-body">{fill(d.bio, v)}</p>
            </div>
            <div className="flex flex-col">
              {rows.map(([k, val]) => (
                <div key={k} className="flex items-center justify-between gap-[20px] border-b border-line py-[16px] text-[14px] leading-[14px]">
                  <span className="font-semibold text-brand uppercase">{k}</span>
                  <span className="text-gray">{k === "Responsibility" ? m.role : val}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-[14px]">
              <h4 className="t-h4 text-brand">Experience</h4>
              <p className="t-body">{fill(d.experience, v)}</p>
            </div>
            <div className="flex flex-col gap-[20px]">
              <h4 className="t-h4 text-brand">Follow Me</h4>
              <p className="t-body">{fill(d.follow, v)}</p>
              <SocialIcons socials={site.socials} />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
