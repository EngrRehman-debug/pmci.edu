import type { Metadata } from "next";
import { getCollection, getPage } from "@/lib/content";
import { TitleImagesHero } from "@/components/page-parts";
import { Reveal } from "@/components/motion";
import { Img } from "@/components/ui";
import { TextLink } from "@/components/interactive";

export const metadata: Metadata = { title: "Programs" };

export default async function ProgramsPage() {
  const [page, programs] = await Promise.all([getPage("programs"), getCollection("programs")]);
  return (
    <>
      <TitleImagesHero title={page.title} images={page.images} />
      <section className="section-x pb-[120px] max-md:pb-[80px]">
        <div className="container-x grid grid-cols-2 gap-[20px] max-lg:grid-cols-1">
          {programs.map((p, i) => (
            <Reveal key={p.slug} delay={0.2 + (i % 2) * 0.2} className="hairline card-shadow flex flex-col gap-[125px] rounded-[10px] bg-white p-[30px] max-md:gap-[60px] max-md:p-[24px]">
              <div className="flex items-start justify-between gap-[10px]">
                <div className="flex flex-col gap-[12px] pt-[8px]">
                  <div className="flex items-center gap-[10px] text-[14px] leading-[14px]">
                    <span className="text-accent">{p.count}</span>
                    <span className="block size-[6px] rounded-full bg-brand/10" />
                    <span className="text-gray">{p.duration}</span>
                  </div>
                  <h4 className="t-h4 text-brand">{p.title}</h4>
                </div>
                <Img src={p.icon} alt="" className="size-[80px] shrink-0 max-md:size-[60px]" />
              </div>
              <div className="flex flex-col gap-[40px]">
                <ul className="grid grid-cols-2 gap-x-[20px] gap-y-[20px] max-md:grid-cols-1">
                  {p.items.map((it) => (
                    <li key={it} className="flex items-center gap-[10px] text-[18px] leading-[18px] font-medium text-brand">
                      <span className="block size-[10px] shrink-0 bg-accent" />
                      {it}
                    </li>
                  ))}
                </ul>
                <TextLink href={p.link.href} label={p.link.label} dim />
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
