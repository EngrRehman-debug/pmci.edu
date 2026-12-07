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
      <TitleImagesHero title={page.title} images={page.images} small gaps={[120, 60, 40]}>
        <div className="grid grid-cols-4 gap-[20px] max-lg:grid-cols-2 max-md:grid-cols-1">
          {classes.map((c, i) => (
            <Reveal key={c.slug} delay={0.2 + (i % 4) * 0.2} className="hairline card-shadow flex flex-col gap-[100px] rounded-[10px] bg-white p-[30px] max-lg:gap-[32px] max-lg:p-[20px]">
              <h5 className="t-h5 text-brand capitalize">{c.title}</h5>
              <div className="flex flex-col items-center gap-[70px] max-lg:gap-[32px]">
                <Img src={c.icon} alt="" className="size-[80px]" />
                <div className="w-full max-lg:hidden">
                  <ArrowButton href={`/class/${c.slug}`} label="Read More" full />
                </div>
                <div className="hidden w-full max-lg:block">
                  <ArrowButton href={`/class/${c.slug}`} label="Read More" variant="dark" full />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </TitleImagesHero>
    </>
  );
}
