import type { Metadata } from "next";
import Link from "next/link";
import { getCollection, getPage } from "@/lib/content";
import { Chip, TitleImagesHero } from "@/components/page-parts";
import { Reveal } from "@/components/motion";

export const metadata: Metadata = { title: "Career" };

export default async function CareerPage() {
  const [page, careers] = await Promise.all([getPage("career"), getCollection("careers")]);
  return (
    <>
      <TitleImagesHero title={page.title} images={page.images} gap={40} />
      <section className="section-x pb-[120px] max-md:pb-[80px]">
        <div className="container-x grid grid-cols-2 gap-[20px] max-lg:grid-cols-1">
          {careers.map((c, i) => (
            <Reveal key={c.slug} delay={0.2 + (i % 2) * 0.2}>
              <Link href={`/career/${c.slug}`} className="hairline card-shadow group flex h-full flex-col gap-[50px] rounded-[10px] bg-white p-[30px] max-md:p-[24px]">
                <div className="flex flex-col gap-[16px]">
                  <h4 className="t-h4 text-brand capitalize transition-colors duration-300 group-hover:text-accent">{c.title}</h4>
                  <p className="t-body">{c.text}</p>
                </div>
                <div className="flex flex-wrap gap-[10px]">
                  <Chip>{c.type}</Chip>
                  <Chip>{c.experience}</Chip>
                  <Chip>{c.salary}</Chip>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
