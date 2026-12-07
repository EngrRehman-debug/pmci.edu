import type { Metadata } from "next";
import { Fragment } from "react";
import { getPage, getSite } from "@/lib/content";
import { Marquee, Reveal, RotatingWord } from "@/components/motion";
import { ABOUT_SQUIGGLE, ArrowButton, GuideLines, Img, SectionLabel, Squiggle, cx } from "@/components/ui";
import { ArrowRight, Mail, Phone } from "@/components/icons";

export const metadata: Metadata = { title: "About" };

type Stat = { value: number; suffix: string; label: string; icon: string; dark?: boolean };

function StatCard({ s }: { s: Stat }) {
  return (
    <div
      className={cx("hairline relative flex h-[253px] flex-col rounded-[10px] p-[30px] max-md:h-[213px] max-md:p-[20px]", s.dark ? "bg-brand" : "card-shadow bg-white")}
      style={s.dark ? { ["--hl" as string]: "#6f3533" } : undefined}
    >
      <div className="flex flex-col gap-[10px]">
        <span className={cx("ffs-normal text-[48px] leading-normal font-semibold", s.dark ? "text-white" : "text-brand")}>
          {s.value}<span className="text-accent">{s.suffix}</span>
        </span>
        <p className={cx("text-[16px] leading-[16px] font-medium", s.dark ? "text-white" : "text-brand")}>{s.label}</p>
      </div>
      <Img src={s.icon} alt="" className="absolute right-[30px] bottom-[30px] size-[60px] max-md:right-[20px] max-md:bottom-[20px]" />
    </div>
  );
}

export default async function AboutPage() {
  const [{ hero, about, research, choose, gallery, cta }, site] = await Promise.all([getPage("about"), getSite()]);
  const t = choose.testimonial;
  const [roleLead, ...roleRest] = t.role.split(" ");
  // The original breaks these lines on tablet / phone only.
  const [leftStatA, leftStatB = ""] = about.leftStat.split(/\s*\n/);
  const newsBreak = cta.newsletterText.lastIndexOf(" the skills");
  const [newsA, newsB] =
    newsBreak > 0 ? [cta.newsletterText.slice(0, newsBreak), cta.newsletterText.slice(newsBreak)] : [cta.newsletterText, ""];
  return (
    <>
      {/* Hero */}
      <section className="section-x hero-pt sec-pb">
        <div className="mx-auto flex w-[700px] max-w-full flex-col items-center sec-gap">
          <Reveal delay={0.2} className="flex w-full flex-col items-center gap-[50px] px-[15px] text-center max-lg:gap-[28px] max-md:gap-[24px] max-md:px-0">
            <div className="flex w-full max-w-[670px] flex-col items-center gap-[8px] max-lg:max-w-[600px] max-md:max-w-[670px]">
              <h1 className="text-[64px] leading-[1.2] font-semibold tracking-[-0.02em] text-brand max-lg:text-[48px] max-md:text-[36px]">
                {hero.titleStart} <RotatingWord words={hero.rotatingWords} className="text-brand/[0.14]" activeClassName="text-accent" /> {hero.titleEnd}
              </h1>
              <p className="t-body max-w-[500px]">{hero.text}</p>
            </div>
            <ArrowButton href={hero.button.href} label={hero.button.label} />
          </Reveal>
          <Reveal delay={0.4} className="flex items-start justify-center gap-[30px] max-md:w-full max-md:items-center max-md:gap-[16px] max-md:pb-[16px]">
            {hero.awards.map((a, i) => (
              <Fragment key={a.image}>
                {i > 0 && <span className="block h-[100px] w-px shrink-0 bg-line max-md:hidden" />}
                <div className="flex flex-col items-center gap-[26px] max-md:min-w-0 max-md:flex-1 max-md:gap-[16px]">
                  <Img src={a.image} alt="" style={{ width: a.w, height: a.h }} className="max-md:!h-auto max-md:max-w-full" />
                  <span className="text-[14px] leading-[14px] text-brand capitalize">{a.year}</span>
                </div>
              </Fragment>
            ))}
          </Reveal>
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative overflow-hidden bg-cream section-x">
        <div className="container-x relative flex flex-col gap-[60px] sec-py max-lg:gap-[40px] max-md:gap-[32px]">
          <GuideLines />
          <Squiggle {...ABOUT_SQUIGGLE} className="top-[98px] left-[56px] h-[796px] w-[875px] rotate-[-8deg] max-lg:hidden" />
          <Reveal delay={0.2} className="relative ml-auto flex w-[900px] max-w-full flex-col gap-[20px] max-md:gap-[16px]">
            <SectionLabel>{about.label}</SectionLabel>
            <h3 className="t-h2 text-brand">{about.title}</h3>
            <p className="t-body max-w-[750px]">{about.text}</p>
          </Reveal>
          <Reveal delay={0.4} className="relative flex items-center max-md:flex-col max-md:items-stretch max-md:gap-[24px]">
            <h3 className="t-h3 w-[220px] shrink-0 text-brand max-md:w-full">
              {leftStatA}
              {leftStatB && <br className="hidden max-md:inline" />}
              {leftStatB}
            </h3>
            <div className="ml-auto flex w-[900px] max-w-full items-center max-lg:w-auto max-lg:flex-1 max-md:ml-0 max-md:w-full max-md:flex-col max-md:items-stretch max-md:gap-[24px]">
              <div className="flex w-[500px] shrink-0 flex-col items-center gap-[50px] max-lg:w-[440px] max-lg:gap-[32px] max-md:w-full max-md:items-start max-md:gap-[20px]">
                <div className="relative h-[600px] w-full overflow-hidden rounded-[10px] max-lg:h-[528px] max-md:h-[420px]">
                  <Img src={about.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
                </div>
                <ArrowButton href={about.button.href} label={about.button.label} />
              </div>
              <h3 className="t-h3 ml-auto w-[280px] text-right text-brand max-md:w-[250px]">
                {about.rightStat
                  .replace("+", "")
                  .split(/(\d[\d,]*)/)
                  .map((part, i) =>
                    /\d/.test(part) ? (
                      <Fragment key={i}>
                        {part}
                        <span className="text-accent">+</span>
                      </Fragment>
                    ) : (
                      part
                    ),
                  )}
              </h3>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Research */}
      <section className="section-x sec-pt half-pb">
        <div className="container-x flex flex-col sec-gap">
          <Reveal delay={0.2} className="flex flex-col gap-[20px] max-md:gap-[16px]">
            <SectionLabel>{research.label}</SectionLabel>
            <h3 className="t-h2 text-brand">{research.title}</h3>
          </Reveal>
          <div className="relative">
            <Reveal delay={0.4} y={0} className="relative h-[701px] overflow-hidden rounded-[10px] max-lg:aspect-[940/507] max-lg:h-auto">
              <Img src={research.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
            </Reveal>
            <div className="absolute inset-x-[30px] bottom-[30px] flex rounded-[10px] bg-white p-[30px] max-lg:inset-x-[20px] max-lg:bottom-[20px] max-lg:flex-wrap max-lg:gap-[24px] max-lg:p-[20px] max-md:static max-md:mt-[10px] max-md:flex-col max-md:gap-[20px]">
              {research.items.map((it, i) => (
                <Fragment key={it.title}>
                  {i > 0 && (
                    <Reveal delay={0.6} className="w-px shrink-0 self-stretch bg-line max-lg:hidden">
                      <span />
                    </Reveal>
                  )}
                  <Reveal delay={i === 0 ? 0.7 : 0.8} className={cx("flex flex-1 flex-col gap-[14px] max-lg:flex-none max-lg:basis-[calc(50%-12px)] max-md:basis-auto", i > 0 && "pl-[40px] max-lg:pl-0")}>
                    <p className="text-[20px] leading-[20px] font-semibold text-brand">{it.title}</p>
                    <p className="t-body">{it.text}</p>
                  </Reveal>
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="section-x half-py">
        <div className="container-x flex flex-col sec-gap">
          <Reveal delay={0.2} className="mx-auto flex w-[550px] max-w-full flex-col items-center gap-[20px] text-center max-md:gap-[16px]">
            <SectionLabel>{choose.label}</SectionLabel>
            <h3 className="t-h2 text-brand">{choose.title}</h3>
          </Reveal>
          <div className="grid grid-cols-3 gap-[20px] max-lg:grid-cols-2 max-md:grid-cols-1">
            <Reveal delay={0.4} x={-80} y={0} className="flex flex-col gap-[20px]">
              {choose.left.map((s) => (
                <StatCard key={s.label + s.value} s={s} />
              ))}
            </Reveal>
            <Reveal delay={0.6} y={80} className="hairline card-shadow flex flex-col justify-between gap-[40px] rounded-[10px] bg-white p-[30px] max-md:justify-start max-md:gap-[32px] max-md:p-[20px]">
              <div className="flex flex-col gap-[20px] max-md:gap-[16px]">
                <div className="flex items-center gap-[12px]">
                  <Img src={t.avatar} alt={t.name} className="size-[50px] rounded-full object-cover" />
                  <div className="flex flex-col gap-[10px]">
                    <p className="text-[20px] leading-[20px] font-semibold text-brand">{t.name}</p>
                    <p className="text-[14px] leading-[14px] text-accent uppercase">
                      <span className="text-gray">{roleLead}</span> {roleRest.join(" ")}
                    </p>
                  </div>
                </div>
                <p className="t-body">{t.quote}</p>
              </div>
              <div className="flex flex-col gap-[20px]">
                <div className="flex">
                  {t.avatars.map((a, i) => (
                    <Img key={a} src={a} alt="" className={cx("size-[50px] rounded-full object-cover", i > 0 && "-ml-[15px]")} />
                  ))}
                </div>
                <div className="flex flex-col gap-[14px]">
                  <div className="flex gap-[4px]">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <svg key={i} viewBox="0 0 16 16" className="size-[16px] fill-accent" aria-hidden>
                        <path d="M8 .5l2.2 4.6 5 .7-3.6 3.5.9 5L8 11.9l-4.5 2.4.9-5L.8 5.8l5-.7z" />
                      </svg>
                    ))}
                  </div>
                  <p className="t-body">{t.ratingText}</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.8} x={80} y={0} className="flex flex-col gap-[20px] max-lg:col-span-2 max-lg:grid max-lg:grid-cols-2 max-md:col-span-1 max-md:flex">
              {choose.right.map((s) => (
                <StatCard key={s.label + s.value} s={s} />
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <Reveal as="section" delay={0.2} className="overflow-hidden half-py">
        <Marquee speed={65}>
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 gap-[50px] pr-[50px] max-md:gap-[40px] max-md:pr-[40px]" aria-hidden={dup === 1}>
              {gallery.map((g) => (
                <div key={g.image} className="flex w-[800px] shrink-0 flex-col items-center gap-[30px] max-lg:w-[500px] max-md:w-[350px]">
                  <div className="relative h-[500px] w-full overflow-hidden rounded-[10px] max-lg:h-[313px] max-md:h-[219px]">
                    <Img src={g.image} alt={g.title} className="absolute inset-0 h-full w-full object-cover" />
                  </div>
                  <h3 className="t-h3 text-brand">{g.title}</h3>
                </div>
              ))}
            </div>
          ))}
        </Marquee>
      </Reveal>

      {/* CTA */}
      <section className="section-x half-pt sec-pb">
        <div className="container-x flex gap-[20px] max-lg:flex-col max-lg:gap-[50px] max-md:gap-[20px]">
          <Reveal delay={0.2} className="flex w-[400px] shrink-0 flex-col justify-between gap-[160px] rounded-[10px] bg-brand p-[30px] max-lg:w-full max-lg:gap-[60px] max-md:gap-[40px] max-md:p-[20px]">
            <form
              action="#"
              className="hairline flex items-center gap-[20px] rounded-[10px] bg-brand-2 py-[8px] pr-[8px] pl-[20px]"
              style={{ ["--hl" as string]: "rgba(255,255,255,0.1)" }}
            >
              <label className="flex min-w-0 flex-1 items-center gap-[10px]">
                <Img src={cta.newsletterIcon} alt="" className="size-[18px]" />
                <input
                  type="email"
                  name="email"
                  placeholder={cta.newsletterPlaceholder}
                  className="min-w-0 flex-1 bg-transparent text-[14px] leading-[16.8px] text-white placeholder:!text-white"
                />
              </label>
              <button
                type="submit"
                aria-label="Subscribe"
                className="arrow-btn relative flex size-10 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-[10px] bg-white text-brand"
              >
                <ArrowRight className="arrow-a" />
                <ArrowRight className="arrow-b" />
              </button>
            </form>
            <div className="flex flex-col gap-[20px]">
              <h5 className="t-h5 text-white capitalize">{cta.newsletterTitle}</h5>
              <p className="t-body !text-white opacity-70">
                {newsA}
                {newsB && <br className="hidden max-lg:inline" />}
                {newsB}
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.4} className="hairline card-shadow relative flex flex-1 justify-between rounded-[10px] bg-white p-[30px] max-md:flex-col max-md:gap-[40px] max-md:px-[20px] max-md:pt-[20px] max-md:pb-0">
            <div className="flex min-h-[346px] w-[400px] max-w-full flex-col justify-between gap-[60px] max-lg:min-h-0 max-lg:justify-start max-lg:gap-[80px] max-md:gap-[32px]">
              <div className="flex flex-col gap-[16px]">
                <a
                  href={`tel:${site.contact.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-[8px] t-link18 text-brand transition-colors duration-300 hover:text-accent"
                >
                  <Phone className="size-[18px] text-accent" />
                  {site.contact.phone}
                </a>
                <a href={`mailto:${site.contact.email}`} className="flex items-center gap-[8px] t-link18 text-brand transition-colors duration-300 hover:text-accent">
                  <Mail className="size-[18px] text-accent" />
                  {site.contact.email}
                </a>
              </div>
              <div className="flex flex-col gap-[24px] max-md:gap-[20px]">
                <h3 className="t-h3 text-brand">{cta.title}</h3>
                <div>
                  <ArrowButton href={cta.button.href} label={cta.button.label} variant="outline" />
                </div>
              </div>
            </div>
            <div className="absolute right-[60px] bottom-0 h-[425px] w-[307px] max-lg:right-[40px] max-lg:h-[346px] max-lg:w-[250px] max-md:relative max-md:right-auto max-md:h-[429px] max-md:w-full">
              <Img src={cta.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
