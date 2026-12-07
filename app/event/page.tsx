import type { Metadata } from "next";
import { getCollection, getPage } from "@/lib/content";
import { SplitHero } from "@/components/page-parts";
import { Marquee, Reveal } from "@/components/motion";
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
      <section className="section-x half-pt sec-pb">
        <div className="container-x grid grid-cols-3 gap-x-[50px] gap-y-[60px] max-lg:grid-cols-2 max-lg:gap-[40px] max-md:grid-cols-1 max-md:gap-[32px]">
          {events.map((e) => (
            <Reveal key={e.slug} delay={0.4}>
              <EventCard e={e} />
            </Reveal>
          ))}
        </div>
      </section>
      <section className="hairline overflow-hidden sec-py max-lg:!py-[60px]" style={{ ["--hl" as string]: "#ff6c48" }}>
        <div className="flex flex-col sec-gap">
          <Reveal delay={0.2} className="section-x mx-auto flex w-[810px] max-w-full flex-col items-center gap-[20px] text-center max-lg:w-full max-md:gap-[16px] max-md:!px-[30px]">
            <SectionLabel>{c.label}</SectionLabel>
            <h3 className="t-h2 text-brand">{c.title}</h3>
          </Reveal>
          <Reveal delay={0.4} className="flex flex-col gap-[30px] max-lg:gap-[24px] max-md:gap-[20px]">
            <div className="overflow-hidden">
              <Marquee speed={60}>
                {[0, 1].map((dup) => (
                  <div key={dup} className="flex shrink-0 gap-[60px] pr-[60px] max-lg:gap-[50px] max-lg:pr-[50px] max-md:gap-[24px] max-md:pr-[24px]" aria-hidden={dup === 1}>
                    {c.images.map((src) => (
                      <div key={src} className="relative h-[500px] w-[800px] shrink-0 overflow-hidden rounded-[10px] max-lg:h-[375px] max-lg:w-[600px] max-md:h-[219px] max-md:w-[350px]">
                        <Img src={src} alt="" className="absolute inset-0 h-full w-full object-cover" />
                      </div>
                    ))}
                  </div>
                ))}
              </Marquee>
            </div>
            <div className="section-x flex flex-wrap items-center justify-center gap-[14px] text-[14px] leading-[14px] text-gray uppercase max-md:flex-col max-md:gap-[10px] max-md:!px-[30px]">
              <span className="flex items-center gap-[6px]">
                <Calendar className="size-[14px] text-accent" />
                {c.date}
              </span>
              <span className="block size-[6px] rounded-full bg-accent max-md:hidden" />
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
