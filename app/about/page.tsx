import type { Metadata } from "next";
import Link from "next/link";
import { getPage, getSite } from "@/lib/content";
import { Counter, Marquee, Reveal, RotatingWord, ZoomIn } from "@/components/motion";
import { ArrowButton, Img, SectionLabel, cx } from "@/components/ui";
import { Mail, MapPin, Phone } from "@/components/icons";
import { Breadcrumbs, crumbsFor } from "@/components/sections";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, meta } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const [about, site] = await Promise.all([getPage("about"), getSite()]);
  return meta({ title: about.hero.title, description: `${about.story.text[0]} ${site.about}`, path: "/about", image: about.unique.image.src });
}

export default async function AboutPage() {
  const [{ hero, tabs, story, unique, leadership, gallery, cta }, site] = await Promise.all([getPage("about"), getSite()]);
  const crumbs = crumbsFor("about", hero.title);
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      {/* Hero */}
      <section className="hero-band relative overflow-hidden section-x hero-pt pb-[64px] max-md:pb-[44px]">
        <div className="relative mx-auto flex w-[860px] max-w-full flex-col items-center sec-gap">
          <Reveal delay={0.2} className="flex w-full flex-col items-center gap-[40px] text-center max-lg:gap-[28px] max-md:gap-[24px]">
            <Breadcrumbs items={crumbs} center light />
            <div className="flex w-full flex-col items-center gap-[16px]">
              <p className="text-[20px] leading-[1.2] font-semibold text-white max-md:text-[16px]" aria-hidden>
                <RotatingWord words={hero.rotatingWords} className="text-white/[0.18]" activeClassName="text-gold-light" />
              </p>
              <h1 className="t-h1-sm text-white">{hero.title}</h1>
              <p className="t-body max-w-[600px] !text-slate-300">{hero.text}</p>
            </div>
            <nav aria-label="About sections" className="flex flex-wrap justify-center gap-[10px]">
              {tabs.map((t, i) => (
                <Link
                  key={t.href}
                  href={t.href}
                  className={cx(
                    "t-spring6 rounded-[10px] px-[16px] py-[12px] text-[13px] leading-[14px] font-bold uppercase transition-colors",
                    i === 0 ? "bg-gold text-brand" : "bg-white/10 text-white hover:bg-white/20",
                  )}
                  aria-current={i === 0 ? "page" : undefined}
                >
                  {t.label}
                </Link>
              ))}
            </nav>
          </Reveal>
        </div>
      </section>

      {/* Story: photo left, story right, two key facts and the campus address */}
      <section id="story" className="relative overflow-hidden bg-cream section-x">
        <div className="container-x grid grid-cols-[minmax(0,460px)_1fr] items-center gap-[72px] sec-py max-xl:gap-[48px] max-lg:grid-cols-1 max-lg:gap-[36px]">
          <Reveal delay={0.1} className="flex flex-col gap-[14px] max-lg:mx-auto max-lg:w-full max-lg:max-w-[520px]">
            <figure className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-white shadow-[0_30px_60px_-28px_rgba(12,35,64,0.55)]">
              <ZoomIn className="absolute inset-0">
                <Img src={story.image.src} alt={story.image.alt} sizes="(max-width: 1024px) 100vw, 460px" className="absolute inset-0 h-full w-full object-cover object-top" />
              </ZoomIn>
              <div className="absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-deep/90 via-deep/40 to-transparent" aria-hidden />
              <figcaption className="absolute inset-x-[20px] bottom-[20px] border-l-[3px] border-gold pl-[14px] text-[14px] leading-[20px] font-medium text-white">{story.caption}</figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.25} className="flex flex-col gap-[22px] max-md:gap-[18px]">
            <SectionLabel>{story.label}</SectionLabel>
            <h2 className="t-h2 text-brand">{story.title}</h2>
            <div className="flex flex-col gap-[14px]">
              {story.text.map((p, i) => (
                <p key={i} className="t-body">
                  {p}
                </p>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-[14px] max-md:grid-cols-1">
              {[story.leftStat, story.rightStat].map((t) => (
                <div key={t} className="flex items-center gap-[12px] rounded-[14px] border border-line bg-white px-[18px] py-[16px]">
                  <span className="block h-[34px] w-[3px] shrink-0 rounded-full bg-gold" aria-hidden />
                  <span className="font-serif text-[17px] leading-[23px] font-bold text-brand">{t}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-[18px] pt-[4px]">
              <ArrowButton href={story.button.href} label={story.button.label} variant="dark" />
              <p className="flex items-start gap-[8px] text-[14px] leading-[20px] text-gray">
                <MapPin className="mt-[2px] size-[15px] shrink-0 text-accent" />
                <span>
                  <span className="font-bold text-brand">{story.campus[0]}</span>
                  {story.campus.slice(1).map((c) => (
                    <span key={c}> · {c}</span>
                  ))}
                </span>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What makes us unique */}
      <section className="section-x sec-pt half-pb">
        <div className="container-x flex flex-col sec-gap">
          <Reveal delay={0.2} className="flex flex-col gap-[20px] max-md:gap-[16px]">
            <SectionLabel>{unique.label}</SectionLabel>
            <h2 className="t-h2 text-brand">{unique.title}</h2>
          </Reveal>
          <div className="relative">
            <Reveal delay={0.4} y={0} className="relative h-[701px] overflow-hidden rounded-[18px] max-lg:aspect-[940/507] max-lg:h-auto">
              <Img src={unique.image.src} alt={unique.image.alt} sizes="100vw" className="absolute inset-0 h-full w-full object-cover" />
            </Reveal>
            <div className="absolute inset-x-[30px] bottom-[30px] flex rounded-[18px] bg-white p-[30px] max-lg:inset-x-[20px] max-lg:bottom-[20px] max-lg:flex-wrap max-lg:gap-[24px] max-lg:p-[20px] max-md:static max-md:mt-[10px] max-md:flex-col max-md:gap-[20px]">
              {unique.items.map((it, i) => (
                <Reveal
                  key={it.title}
                  delay={0.6 + i * 0.1}
                  className={cx("flex flex-1 flex-col gap-[14px] max-lg:flex-none max-lg:basis-[calc(50%-12px)] max-md:basis-auto", i > 0 && "border-l border-line pl-[40px] max-lg:border-0 max-lg:pl-0")}
                >
                  <h3 className="text-[20px] leading-[24px] font-semibold text-brand">{it.title}</h3>
                  <p className="t-body">{it.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section-x half-py">
        <div className="container-x flex flex-col sec-gap">
          <Reveal delay={0.2} className="mx-auto flex w-[640px] max-w-full flex-col items-center gap-[20px] text-center max-md:gap-[16px]">
            <SectionLabel>{leadership.label}</SectionLabel>
            <h2 className="t-h2 text-brand">{leadership.title}</h2>
          </Reveal>
          <div className="grid grid-cols-3 gap-[20px] max-lg:grid-cols-2 max-md:grid-cols-1">
            <Reveal delay={0.4} x={-80} y={0} className="flex flex-col gap-[20px]">
              {leadership.stats.slice(0, 2).map((s, i) => (
                <Stat key={s.label} s={s} dark={i === 1} />
              ))}
            </Reveal>
            <Reveal delay={0.6} y={80} className="hairline card-shadow flex flex-col justify-between gap-[40px] rounded-[18px] bg-white p-[30px] max-md:gap-[32px] max-md:p-[20px]">
              <div className="flex flex-col gap-[20px] max-md:gap-[16px]">
                <div className="flex items-center gap-[12px]">
                  <Img src={leadership.image.src} alt={leadership.image.alt} sizes="50px" className="size-[50px] rounded-full object-cover object-top" />
                  <div className="flex flex-col gap-[8px]">
                    <h3 className="text-[20px] leading-[20px] font-semibold text-brand">{leadership.name}</h3>
                    <p className="text-[14px] leading-[18px] text-accent uppercase">{leadership.role}</p>
                  </div>
                </div>
                <blockquote className="t-body">&ldquo;{leadership.quote}&rdquo;</blockquote>
              </div>
              <div>
                <ArrowButton href={leadership.href} label="Message From The Chairman" variant="outline" />
              </div>
            </Reveal>
            <Reveal delay={0.8} x={80} y={0} className="flex flex-col gap-[20px] max-lg:col-span-2 max-lg:grid max-lg:grid-cols-2 max-md:col-span-1 max-md:flex">
              {leadership.stats.slice(2).map((s, i) => (
                <Stat key={s.label} s={s} dark={i === 0} />
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Gallery marquee */}
      <Reveal as="section" delay={0.2} className="overflow-hidden half-py">
        <h2 className="sr-only">Campus Gallery</h2>
        <Marquee speed={65}>
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 gap-[50px] pr-[50px] max-md:gap-[40px] max-md:pr-[40px]" aria-hidden={dup === 1}>
              {gallery.map((g) => (
                <figure key={g.image} className="flex w-[800px] shrink-0 flex-col items-center gap-[30px] max-lg:w-[500px] max-md:w-[350px]">
                  <div className="relative h-[500px] w-full overflow-hidden rounded-[18px] max-lg:h-[313px] max-md:h-[219px]">
                    <Img src={g.image} alt={g.title} sizes="(max-width: 767px) 350px, 800px" className="absolute inset-0 h-full w-full object-cover" />
                  </div>
                  <figcaption className="t-h3 text-center text-brand">{g.title}</figcaption>
                </figure>
              ))}
            </div>
          ))}
        </Marquee>
      </Reveal>

      {/* CTA */}
      <section className="section-x half-pt sec-pb">
        <div className="container-x flex gap-[20px] max-lg:flex-col max-lg:gap-[50px] max-md:gap-[20px]">
          <Reveal delay={0.2} className="flex w-[400px] shrink-0 flex-col justify-between gap-[80px] rounded-[18px] bg-brand p-[30px] max-lg:w-full max-lg:gap-[40px] max-md:p-[20px]">
            <h2 className="t-h5 text-white">{cta.hoursTitle}</h2>
            <ul className="flex flex-col gap-[12px]">
              {site.contact.hours.map((h) => (
                <li key={h} className="text-[16px] leading-[24px] text-white/80">
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.4} className="hairline card-shadow relative flex flex-1 justify-between rounded-[18px] bg-white p-[30px] max-md:flex-col max-md:gap-[40px] max-md:px-[20px] max-md:pt-[20px] max-md:pb-0">
            <div className="flex min-h-[346px] w-[400px] max-w-full flex-col justify-between gap-[60px] max-lg:min-h-0 max-lg:justify-start max-lg:gap-[80px] max-md:gap-[32px]">
              <div className="flex flex-col gap-[16px]">
                <a href={`tel:${site.contact.phoneIntl.replace(/-/g, "")}`} className="flex items-center gap-[8px] t-link18 text-brand transition-colors duration-300 hover:text-accent">
                  <Phone className="size-[18px] text-accent" />
                  {site.contact.phone}
                </a>
                <a href={`mailto:${site.contact.email}`} className="flex items-center gap-[8px] t-link18 text-brand transition-colors duration-300 hover:text-accent">
                  <Mail className="size-[18px] text-accent" />
                  {site.contact.email}
                </a>
              </div>
              <div className="flex flex-col gap-[24px] max-md:gap-[20px]">
                <h2 className="t-h3 text-brand">{cta.title}</h2>
                <div>
                  <ArrowButton href={cta.button.href} label={cta.button.label} variant="outline" />
                </div>
              </div>
            </div>
            <div className="absolute right-[30px] bottom-[30px] h-[365px] w-[307px] overflow-hidden rounded-[18px] max-lg:h-[300px] max-lg:w-[250px] max-md:relative max-md:right-auto max-md:bottom-auto max-md:mb-[20px] max-md:h-[300px] max-md:w-full">
              <Img src={cta.image.src} alt={cta.image.alt} className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function Stat({ s, dark }: { s: { value: number; suffix: string; label: string }; dark?: boolean }) {
  return (
    <div
      className={cx("hairline relative flex h-[253px] flex-col justify-end rounded-[18px] p-[30px] max-md:h-[213px] max-md:p-[20px]", dark ? "bg-brand" : "card-shadow bg-white")}
      style={dark ? { ["--hl" as string]: "#0c2340" } : undefined}
    >
      <Counter value={s.value} suffix={s.suffix} className={cx("text-[48px] leading-normal font-semibold", dark ? "text-white" : "text-brand")} suffixClassName="text-accent" />
      <p className={cx("text-[16px] leading-[16px] font-medium", dark ? "text-white" : "text-brand")}>{s.label}</p>
    </div>
  );
}
