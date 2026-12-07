import type { Metadata } from "next";
import { getCollection, getPage } from "@/lib/content";
import { SplitHero } from "@/components/page-parts";
import { Reveal } from "@/components/motion";
import { EventCard } from "@/components/cards";
import { Img, SectionLabel } from "@/components/ui";
import { Calendar, MapPin } from "@/components/icons";

export const metadata: Metadata = { title: "Event" };

export default async function EventPage() {
  const [page, events] = await Promise.all([getPage("event"), getCollection("events")]);
  const { hero, convocation: c } = page;
  return (
    <>
      <SplitHero image={hero.image} title={hero.title} text={hero.text} button={hero.button} imageWidth={420} />
      <section className="section-x pt-[60px] pb-[120px] max-md:pt-[40px] max-md:pb-[80px]">
        <Reveal delay={0.4} className="container-x grid grid-cols-3 gap-x-[50px] gap-y-[60px] max-lg:grid-cols-2 max-lg:gap-x-[20px] max-md:grid-cols-1">
          {events.map((e) => (
            <EventCard key={e.slug} e={e} />
          ))}
        </Reveal>
      </section>
      <section className="hairline overflow-hidden py-[120px] max-md:py-[80px]" style={{ ["--hl" as string]: "#ff6c48" }}>
        <div className="flex flex-col gap-[80px] max-md:gap-[48px]">
          <Reveal delay={0.2} className="section-x mx-auto flex w-[810px] max-w-full flex-col items-center gap-[20px] text-center">
            <SectionLabel>{c.label}</SectionLabel>
            <h3 className="t-h2 text-brand">{c.title}</h3>
          </Reveal>
          <Reveal delay={0.4} className="flex flex-col gap-[30px]">
            <div className="overflow-hidden">
              <div className="marquee" style={{ ["--speed" as string]: "40s" }}>
                {[0, 1].map((dup) => (
                  <div key={dup} className="flex shrink-0 gap-[60px] pr-[60px] max-md:gap-[20px] max-md:pr-[20px]" aria-hidden={dup === 1}>
                    {c.images.map((src) => (
                      <div key={src} className="relative h-[500px] w-[800px] shrink-0 overflow-hidden rounded-[10px] max-md:h-[240px] max-md:w-[360px]">
                        <Img src={src} alt="" className="absolute inset-0 h-full w-full object-cover" />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div className="section-x flex flex-wrap items-center justify-center gap-[14px] text-[14px] leading-[14px] text-gray uppercase">
              <span className="flex items-center gap-[6px]">
                <Calendar className="size-[14px] text-accent" />
                {c.date}
              </span>
              <span className="block size-[6px] rounded-full bg-accent" />
              <span className="flex items-center gap-[6px]">
                <MapPin className="size-[14px] text-accent" />
                {c.place}
              </span>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
