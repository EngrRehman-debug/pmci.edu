import type { Metadata } from "next";
import { getCollection, getPage, getSite } from "@/lib/content";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { ArrowButton, Img, SectionLabel, cx } from "@/components/ui";
import { mediaInfo } from "@/lib/media";
import { Counter, Marquee, Reveal, ScrollText, TextEffect, TWEEN_1S } from "@/components/motion";
import { FacilityCard, NewsCard, TeamCard } from "@/components/cards";
import { FaqList, FeatureTabs, QualitySection, SiteForm, SpinBadge } from "@/components/interactive";
import { JsonLd } from "@/components/JsonLd";
import { faqJsonLd, meta } from "@/lib/seo";

/** Positions / springs of the four sticky "Quality" tags (taken from the Framer original). */
const TAG_MOTION = [
  { variant: "light", x: 50, y: -9, rotate: -15, damping: 80, duration: 0.3 },
  { variant: "accent", x: 339, y: 206, rotate: -23, damping: 80, duration: 0.4 },
  { variant: "accent", x: 1031, y: 101, rotate: 30, damping: 60, duration: 0.4 },
  { variant: "light", x: 866, y: 394, rotate: 17, damping: 60, duration: 0.5 },
] as const;
const FACT_STYLES = ["outline", "cream", "image", "cream", "outline"] as const;

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return meta({ title: site.title, absoluteTitle: true, description: site.description, path: "/" });
}

export default async function Home() {
  const [home, site, faculty, facilities, news, faqs] = await Promise.all([
    getPage("home"),
    getSite(),
    getCollection("faculty"),
    getCollection("facilities"),
    getCollection("news"),
    getCollection("faqs"),
  ]);
  const { hero, about, ticker, featured, quality, facts, tour, brands, admission, chairman } = home;
  const inquiry = site.forms.inquiry;

  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      {/* ---------------- Hero ---------------- */}
      <section className="relative flex h-[100vh] min-h-[760px] items-end overflow-hidden section-x pt-[120px] pb-[80px] max-xl:h-auto max-xl:min-h-0 max-xl:pt-[250px] max-md:pt-[150px] max-md:pb-[60px]">
        <Img src={hero.image.src} alt={hero.image.alt} sizes="100vw" className="absolute inset-0 h-full w-full object-cover" eager />
        {/* PMCI navy wash (live hero gradient #0a1e36 → #0d284f) */}
        <div className="absolute inset-0 max-xl:hidden" style={{ background: "linear-gradient(90deg, rgba(10,30,54,0.92) 0%, rgba(13,40,79,0.7) 45%, rgba(10,30,54,0.25) 100%), linear-gradient(rgba(10,30,54,0) 50%, rgba(8,23,44,0.9) 100%)" }} />
        <div className="absolute inset-0 xl:hidden" style={{ background: "linear-gradient(rgba(10,30,54,0.55) 0%, rgba(13,40,79,0.8) 46%, #08172c 100%)" }} />
        <div className="container-x relative flex flex-col gap-[40px] max-md:gap-[24px]">
          <div className="flex items-end justify-between gap-[40px] max-md:flex-col max-md:items-center max-md:gap-[16px] max-md:text-center">
            <div className="flex w-[720px] max-w-full flex-col gap-[20px] max-md:items-center">
              <p className="text-[13px] leading-[18px] font-extrabold tracking-[1.2px] text-gold-light uppercase">{hero.eyebrow}</p>
              <TextEffect text={hero.title} className="t-h1 text-white" />
            </div>
            <Reveal once={false} transition={TWEEN_1S} className="flex w-[450px] max-w-full flex-col items-start gap-[30px] max-xl:w-[340px] max-xl:gap-[24px] max-md:w-full max-md:items-center max-md:gap-[20px]">
              <p className="t-body !text-white opacity-80">{hero.text}</p>
              <div className="flex flex-wrap gap-[12px] max-md:justify-center">
                <ArrowButton href={hero.button.href} label={hero.button.label} variant="accent" />
                <ArrowButton href={hero.secondary.href} label={hero.secondary.label} variant="primary" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- About ---------------- */}
      <section id="about" className="relative overflow-hidden section-x sec-py">
        <div className="relative mx-auto flex w-full max-w-[1360px] flex-col gap-[80px] max-xl:gap-[40px]">
          <div className="relative flex justify-end max-xl:justify-start max-md:flex-col max-md:gap-[32px]">
            <Img src={site.logos.crest} alt={site.logos.alt} sizes="240px" className="absolute top-0 left-0 size-[240px] object-contain max-xl:static max-xl:size-[150px] max-xl:shrink-0" />
            <Reveal className="flex w-[950px] max-w-full flex-col gap-[20px] pl-[50px] max-xl:w-auto max-xl:flex-1 max-xl:pl-[30px] max-md:gap-[16px] max-md:pl-0">
              <SectionLabel>{about.label}</SectionLabel>
              <div className="flex flex-col gap-[14px]">
                <ScrollText text={about.title} className="t-h2 max-w-[900px] text-brand" />
                <p className="t-body max-w-[750px]">{about.text}</p>
              </div>
              <div className="flex flex-wrap gap-[12px] pt-[10px]">
                {about.buttons.map((b, i) => (
                  <ArrowButton key={b.href} href={b.href} label={b.label} variant={i ? "outline" : "secondary"} />
                ))}
              </div>
            </Reveal>
          </div>
          <div className="relative grid grid-cols-3 items-start gap-[20px] max-xl:grid-cols-2 max-md:grid-cols-1 max-md:gap-[16px]">
            {about.cards.map((c, i) => (
              <Reveal key={c.title} delay={0.2 + i * 0.2} style={{ paddingTop: i * 30 }} className="max-xl:!pt-0">
                <div className="hairline card-shadow flex h-[343px] flex-col justify-between rounded-[18px] bg-white p-[30px] max-xl:h-auto max-xl:gap-[60px] max-xl:p-[20px]">
                  <h3 className="t-h4 w-[260px] text-brand capitalize max-xl:w-auto">{c.title}</h3>
                  <p className="t-body">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Ticker ---------------- */}
      <Reveal as="section" delay={0.2} y={30} className="h-[80px] overflow-hidden max-xl:h-[68px] max-md:h-[42px]">
        <Marquee speed={50}>
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center gap-[80px] pr-[80px] max-xl:gap-[60px] max-xl:pr-[60px] max-md:gap-[32px] max-md:pr-[32px]" aria-hidden={dup === 1}>
              {ticker.items.map((t, i) => (
                <div key={i} className="flex shrink-0 items-center gap-[80px] max-xl:gap-[60px] max-md:gap-[32px]">
                  <Img src={site.logos.crest} alt="" sizes="68px" className="size-[68px] object-contain max-xl:size-[58px] max-md:size-[40px]" />
                  <span className={cx("t-h1 whitespace-nowrap", i % 2 ? "text-accent" : "text-brand")}>{t}</span>
                </div>
              ))}
            </div>
          ))}
        </Marquee>
      </Reveal>

      {/* ---------------- Featured programs ---------------- */}
      <section className="relative overflow-hidden section-x sec-py">
        <div className="container-x relative flex flex-col gap-[80px] max-xl:gap-[50px] max-md:gap-[32px]">
          <Reveal delay={0.2} className="flex w-[700px] max-w-full flex-col gap-[20px] max-xl:w-full max-md:gap-[16px]">
            <SectionLabel>{featured.label}</SectionLabel>
            <h2 className="t-h2 text-brand">{featured.title}</h2>
            <p className="t-body">{featured.text}</p>
          </Reveal>
          <div className="flex justify-between gap-[40px] max-xl:flex-col max-md:gap-[32px]">
            <Reveal delay={0.4} className="relative h-[550px] w-[460px] shrink-0 overflow-hidden rounded-[18px] max-xl:h-[600px] max-xl:w-full max-md:h-[418px]">
              <Img src={featured.image.src} alt={featured.image.alt} className="absolute inset-0 h-full w-full object-cover" />
            </Reveal>
            <Reveal delay={0.6} className="flex w-[760px] max-w-full flex-col gap-[50px] pl-[40px] max-xl:w-full max-xl:gap-[40px] max-xl:pl-0 max-md:gap-[32px]">
              <FeatureTabs tabs={featured.tabs} />
              <div>
                <ArrowButton href={featured.button.href} label={featured.button.label} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- Quality (sticky) ---------------- */}
      <QualitySection label={quality.label} title={quality.title} tags={quality.tags.map((label, i) => ({ label, ...TAG_MOTION[i % 4] }))} />

      {/* ---------------- Facts ---------------- */}
      <section className="section-x sec-py">
        <div className="container-x flex flex-col">
          <Reveal delay={0.2} className="flex w-[900px] max-w-full flex-col gap-[20px]">
            <SectionLabel>{facts.label}</SectionLabel>
            <ScrollText text={facts.title} className="t-h2 text-brand" />
          </Reveal>
          <div className="mt-[60px] grid grid-cols-6 items-end gap-[20px] max-xl:mt-[40px] max-xl:grid-cols-2 max-md:mt-[32px] max-md:grid-cols-1 max-md:gap-[16px]">
            {facts.items.map((f, i) => {
              const style = FACT_STYLES[i % FACT_STYLES.length];
              const img = style === "image";
              const heights = ["h-[321px]", "h-[407px]", "h-[480px]", "h-[300px]", "h-[300px]"];
              return (
                <Reveal
                  key={f.label}
                  delay={0.4 + (i % 3) * 0.2}
                  threshold={0.3}
                  className={cx(i < 3 ? "col-span-2" : "col-span-3", "max-xl:col-span-1", i === 4 && "max-xl:col-span-2 max-md:col-span-1")}
                >
                  <div
                    className={cx(
                      "relative flex flex-col justify-center overflow-hidden rounded-[18px] p-[30px] max-xl:!h-[260px] max-md:!h-[220px] max-md:p-[24px]",
                      heights[i],
                      style === "outline" && "hairline",
                      style === "cream" && "bg-cream",
                    )}
                  >
                    {img && (
                      <>
                        <Img src={tour.image.src} alt="" className="absolute inset-0 h-full w-full object-cover" />
                        <div className="absolute inset-0 bg-black/40" />
                      </>
                    )}
                    <div className="relative flex flex-col items-center gap-[16px]">
                      <Counter
                        value={f.value}
                        decimals={f.decimals}
                        suffix={f.suffix}
                        className={cx("text-[100px] leading-normal font-semibold max-xl:text-[80px] max-md:text-[60px]", img ? "text-white" : "text-brand")}
                      />
                      <p className={cx("text-center text-[20px] leading-[24px]", img ? "text-white" : "text-gray")}>{f.label}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------- Virtual tour (image band in place of the original video) ---------------- */}
      <section className="relative flex h-[775px] flex-col items-center justify-end overflow-hidden section-x pt-[520px] pb-[60px] max-xl:h-auto max-xl:pt-[250px] max-md:pt-[180px]">
        <Img src={tour.image.src} alt={tour.image.alt} sizes="100vw" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(rgba(0,0,0,0) 0%, rgba(8,23,44,0.5) 60%, #08172c 100%)" }} />
        <Reveal delay={0.2} className="relative flex w-full max-w-[1232px] flex-col items-center gap-[24px] text-center">
          <SectionLabel light>{tour.label}</SectionLabel>
          <h2 className="t-h1 max-w-[1000px] text-white">{tour.title}</h2>
          <p className="max-w-[640px] text-[16px] leading-[27.2px] text-white/80">{tour.text}</p>
          <ArrowButton href={tour.button.href} label={tour.button.label} variant="primary" />
          <div className="absolute -top-[150px] right-[40px] max-xl:hidden">
            <SpinBadge icon={site.logos.crest} ring={`${site.name.toUpperCase()} • ${site.tagline.toUpperCase()} • `} />
          </div>
        </Reveal>
      </section>

      {/* ---------------- Faculty ---------------- */}
      <section className="relative overflow-hidden section-x sec-py">
        <div className="container-x relative flex flex-col sec-gap">
          <Reveal delay={0.2} className="flex items-end justify-between gap-[20px] max-md:flex-col max-md:items-start">
            <div className="flex w-[730px] max-w-full flex-col gap-[20px] max-md:gap-[16px]">
              <SectionLabel>{home.team.label}</SectionLabel>
              <h2 className="t-h2 text-brand">{home.team.title}</h2>
            </div>
            <ArrowButton href={home.team.button.href} label={home.team.button.label} />
          </Reveal>
          <div className="relative grid grid-cols-3 gap-[20px] max-xl:grid-cols-2 max-md:grid-cols-1">
            {faculty.slice(0, home.team.count).map((m) => (
              <Reveal key={m.slug} delay={0.4}>
                <TeamCard m={m} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Accreditations (brand strip) ---------------- */}
      <section className="section-x sec-pb">
        <Reveal delay={0.2} className="container-x flex flex-col items-center gap-[26px] max-md:gap-[20px]">
          <SectionLabel>{brands.label}</SectionLabel>
          <ul className="grid w-full grid-cols-5 gap-[16px] max-xl:grid-cols-3 max-md:grid-cols-2 max-md:gap-[12px]">
            {site.accreditations.map((a, i) => {
              const logo = `/media/pmci/affiliations/${a.name.toLowerCase()}.png`;
              const hasLogo = !!mediaInfo(logo);
              return (
                <Reveal
                  as="li"
                  key={a.name}
                  delay={i * 0.08}
                  y={30}
                  className={cx(
                    "group flex flex-col items-center gap-[12px] rounded-[20px] border border-line bg-white px-[16px] pt-[24px] pb-[20px] text-center transition-[transform,box-shadow,border-color] duration-500 ease-[var(--spring)] hover:-translate-y-[5px] hover:border-gold/50 hover:shadow-[0_24px_44px_-24px_rgba(12,35,64,0.35)]",
                    i === site.accreditations.length - 1 && "max-md:col-span-2",
                  )}
                >
                  <span className="flex size-[84px] items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-line transition-transform duration-700 ease-[var(--spring)] group-hover:scale-[1.07] max-md:size-[70px]">
                    {hasLogo ? (
                      <Img src={logo} alt={`${a.name} logo`} sizes="84px" className="size-full object-contain p-[8px]" />
                    ) : (
                      <span className="flex size-full items-center justify-center rounded-full bg-cream font-serif text-[18px] font-black text-brand ring-2 ring-gold/70 ring-inset">{a.name}</span>
                    )}
                  </span>
                  <span className="font-serif text-[18px] leading-[24px] font-black text-brand">{a.name}</span>
                  <span className="text-[13px] leading-[19px] text-gray">{a.detail}</span>
                  <span className="mt-auto h-[3px] w-[28px] rounded-full bg-gold transition-[width] duration-700 ease-[var(--spring)] group-hover:w-[64px]" aria-hidden />
                </Reveal>
              );
            })}
          </ul>
        </Reveal>
      </section>

      {/* ---------------- Admission inquiry ---------------- */}
      <section className="relative overflow-hidden bg-soft section-x sec-py">
        <div className="container-x relative flex flex-col items-center sec-gap">
          <Reveal delay={0.2} className="flex w-[760px] max-w-full flex-col items-center gap-[20px] text-center">
            <SectionLabel>{admission.label}</SectionLabel>
            <h2 className="t-h2 text-brand">{admission.title}</h2>
            <p className="t-body">{admission.text}</p>
          </Reveal>
          <div className="flex w-full justify-between gap-[40px] max-xl:flex-col max-md:gap-[32px]">
            <Reveal delay={0.4} className="relative h-[600px] w-[430px] shrink-0 overflow-hidden rounded-[18px] max-xl:h-[500px] max-xl:w-full max-md:h-[320px]">
              <Img src={admission.image.src} alt={admission.image.alt} className="absolute inset-0 h-full w-full object-cover" />
            </Reveal>
            <Reveal delay={0.6} className="w-[800px] max-w-full max-xl:w-full">
              <SiteForm fields={inquiry.fields} submit={inquiry.submit} steps={inquiry.steps} consent={inquiry.consent} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- Chairman message ---------------- */}
      <section className="relative overflow-hidden bg-white section-x sec-pt">
        <div className="container-x grid grid-cols-[minmax(0,480px)_1fr] items-center gap-[72px] max-xl:gap-[48px] max-lg:grid-cols-1 max-lg:gap-[36px]">
          {/* Portrait with name plate */}
          <Reveal delay={0.1} className="relative max-lg:mx-auto max-lg:w-full max-lg:max-w-[520px]">
            <span className="absolute -top-[18px] -left-[18px] h-[70%] w-[70%] rounded-[24px] border-2 border-gold/50 max-md:hidden" aria-hidden />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-cream shadow-[0_30px_60px_-28px_rgba(12,35,64,0.55)]">
              <Img src={chairman.image.src} alt={chairman.image.alt} sizes="(max-width: 1024px) 100vw, 480px" className="absolute inset-0 h-full w-full object-cover object-top" />
              <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-deep/90 via-deep/40 to-transparent" aria-hidden />
              <div className="absolute inset-x-[20px] bottom-[20px] flex flex-col gap-[4px] border-l-[3px] border-gold pl-[14px]">
                <h3 className="font-serif text-[22px] leading-[28px] font-bold text-white max-md:text-[19px] max-md:leading-[25px]">{chairman.name}</h3>
                <p className="text-[13.5px] leading-[19px] text-white/80">{chairman.role}</p>
              </div>
            </div>
          </Reveal>

          {/* Message */}
          <Reveal delay={0.25} className="flex flex-col gap-[28px] max-md:gap-[22px]">
            <div className="flex flex-col gap-[16px]">
              <SectionLabel>{chairman.label}</SectionLabel>
              <h2 className="t-h2 text-brand">{chairman.title}</h2>
            </div>
            <figure className="relative flex flex-col gap-[22px] rounded-[20px] bg-cream p-[36px] pt-[44px] max-md:p-[24px] max-md:pt-[36px]">
              <span className="absolute -top-[22px] left-[30px] flex size-[48px] items-center justify-center rounded-[14px] bg-gold font-serif text-[40px] leading-none font-black text-brand max-md:left-[22px]" aria-hidden>
                &ldquo;
              </span>
              <blockquote className="font-serif text-[21px] leading-[34px] text-brand max-md:text-[17px] max-md:leading-[28px]">{chairman.text}</blockquote>
              <figcaption className="flex flex-col gap-[2px] border-t border-brand/10 pt-[18px]">
                <span className="text-[15px] font-bold text-brand">{chairman.name}</span>
                <span className="text-[13.5px] text-gray">{chairman.org}</span>
              </figcaption>
            </figure>
            <div className="flex flex-wrap items-center gap-[14px]">
              <ArrowButton href={chairman.button.href} label={chairman.button.label} variant="dark" />
              <Link
                href={chairman.principal.href}
                className="group hairline flex min-h-[50px] max-w-full items-center gap-[12px] rounded-[12px] bg-white py-[5px] pr-[16px] pl-[5px] transition-colors hover:bg-cream"
              >
                <Img src="/media/pmci/leadership/principal-prof-dr-farmanullah-wazir.png" alt={chairman.principal.name} sizes="40px" className="size-[40px] shrink-0 rounded-[9px] bg-cream object-cover object-top" />
                <span className="flex min-w-0 flex-col">
                  <span className="truncate text-[13.5px] leading-[18px] font-bold text-brand">{chairman.principal.name}</span>
                  <span className="truncate text-[12px] leading-[16px] text-gray">Principal&rsquo;s message</span>
                </span>
                <ArrowRight className="size-[13px] shrink-0 text-royal transition-transform group-hover:translate-x-[3px]" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Facilities (clone "Events") ---------------- */}
      <section className="mt-[120px] bg-cream section-x sec-py max-xl:mt-[80px] max-md:mt-[60px]">
        <div className="container-x flex flex-col items-center gap-[60px] max-xl:gap-[40px] max-md:gap-[32px]">
          <Reveal delay={0.2} className="flex w-[860px] max-w-full flex-col items-center gap-[20px] text-center">
            <SectionLabel>{home.facilities.label}</SectionLabel>
            <h2 className="t-h2 text-brand">{home.facilities.text}</h2>
          </Reveal>
          <div className="grid w-full grid-cols-3 gap-x-[50px] gap-y-[60px] max-xl:grid-cols-2 max-xl:gap-[40px] max-md:grid-cols-1 max-md:gap-[32px]">
            {facilities.map((f, i) => (
              <Reveal key={f.slug} delay={(i % 3) * 0.4}>
                <FacilityCard f={{ ...f, href: `/campus-life/facilities/${f.slug}` }} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- News ---------------- */}
      <section className="section-x sec-py">
        <div className="container-x flex flex-col items-center sec-gap">
          <Reveal delay={0.2} className="flex w-[640px] max-w-full flex-col items-center gap-[20px] text-center max-xl:w-full max-md:gap-[16px]">
            <SectionLabel>{home.news.label}</SectionLabel>
            <h2 className="t-h2 text-brand">{home.news.title}</h2>
          </Reveal>
          <div className="grid w-full grid-cols-3 items-center gap-[20px] max-xl:grid-cols-2 max-xl:items-start max-md:grid-cols-1">
            {news.slice(0, home.news.count).map((p, i) => (
              <Reveal key={p.slug} delay={0.4 + i * 0.2}>
                <NewsCard p={p} tall={i === 1} />
              </Reveal>
            ))}
          </div>
          <ArrowButton href={home.news.button.href} label={home.news.button.label} />
        </div>
      </section>

      {/* ---------------- FAQ ---------------- */}
      <section className="section-x sec-pb">
        <div className="container-x flex justify-between gap-[60px] max-xl:flex-col max-xl:gap-[32px]">
          <Reveal delay={0.2} className="flex w-[420px] max-w-full shrink-0 flex-col gap-[20px]">
            <SectionLabel>{home.faq.label}</SectionLabel>
            <h2 className="t-h2 text-brand">{home.faq.title}</h2>
            <div>
              <ArrowButton href="/faqs" label={home.faq.title} variant="outline" />
            </div>
          </Reveal>
          <Reveal delay={0.4} className="flex-1">
            <FaqList items={faqs} size="sm" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
