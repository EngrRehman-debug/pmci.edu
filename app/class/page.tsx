import type { Metadata } from "next";
import { getCollection, getPage } from "@/lib/content";
import { TitleImagesHero } from "@/components/page-parts";
import { Reveal } from "@/components/motion";
import { ArrowButton, Img } from "@/components/ui";

export const metadata: Metadata = { title: "Class" };

export default async function ClassPage() {
  const [page, classes] = await Promise.all([getPage("class"), getCollection("classes")]);
  return (
    <>
      <TitleImagesHero title={page.title} images={page.images} small />
      <section className="section-x pb-[120px] max-md:pb-[80px]">
        <div className="container-x grid grid-cols-4 gap-[20px] max-lg:grid-cols-2 max-md:grid-cols-1">
          {classes.map((c, i) => (
            <Reveal key={c.slug} delay={0.2 + (i % 4) * 0.2} className="hairline card-shadow flex flex-col items-center gap-[100px] rounded-[10px] bg-white p-[30px] max-md:gap-[60px]">
              <Img src={c.icon} alt="" className="size-[80px]" />
              <div className="flex w-full flex-col items-center gap-[30px]">
                <h5 className="t-h5 text-center text-brand capitalize">{c.title}</h5>
                <ArrowButton href={`/class/${c.slug}`} label="Read More" full />
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
