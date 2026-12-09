import type { Metadata } from "next";
import { getCollection, getPage, getSite } from "@/lib/content";
import Link from "next/link";
import { ArrowRight, TickerIcon } from "@/components/icons";
import { ArrowButton, Img, SectionLabel, Squiggle, cx } from "@/components/ui";
import { mediaInfo } from "@/lib/media";
import { Counter, Marquee, Reveal, ScrollText, TextEffect, TWEEN_1S, ZoomIn } from "@/components/motion";
import { FacilityCard, NewsCard, TeamCard } from "@/components/cards";
import { FaqList, FeatureTabs, LetterWaveTitle, QualitySection, SiteForm } from "@/components/interactive";
import { JsonLd } from "@/components/JsonLd";
import { faqJsonLd, meta } from "@/lib/seo";


export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return meta({ title: site.title, absoluteTitle: true, description: site.description, path: "/" });
}

export default async function Home() {
  const [home, site, faculty, facilities, news, faqs, programs] = await Promise.all([
    getPage("home"),
    getSite(),
    getCollection("faculty"),
    getCollection("facilities"),
    getCollection("news"),
    getCollection("faqs"),
    getCollection("programs"),
  ]);
  const { hero, about, ticker, featured, quality, facts, admission, growth, chairman } = home;
  const inquiry = site.forms.inquiry;

  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      {/* ---------------- Hero ---------------- */}
      <section className="relative flex h-[100vh] min-h-[760px] items-end overflow-hidden section-x pt-[120px] pb-[80px] max-xl:h-auto max-xl:min-h-0 max-xl:pt-[250px] max-md:pt-[150px] max-md:pb-[60px]">
        <Img src={hero.image.src} alt={hero.image.alt} sizes="100vw" original className="absolute inset-0 h-full w-full object-cover" eager />
        {/* Eduvera hero wash: clear at the top, ink at the bottom */}
        <div className="absolute inset-0 max-xl:hidden" style={{ background: "linear-gradient(rgba(6,6,6,0.15) 0%, rgba(6,6,6,0.15) 40%, #060606 100%)" }} />
        <div className="absolute inset-0 xl:hidden" style={{ background: "linear-gradient(rgba(6,6,6,0.3) 0%, rgba(6,6,6,0.6) 46.0656%, #060606 100%)" }} />
        <div className="container-x relative flex flex-col gap-[40px] max-md:gap-[24px]">
          <div className="flex items-end justify-between gap-[40px] max-md:flex-col max-md:items-center max-md:gap-[16px] max-md:text-center">
            <TextEffect text={hero.title} className="t-h1 w-[640px] max-w-full text-white max-xl:w-[480px] max-md:w-full" />
            <Reveal once={false} transition={TWEEN_1S} className="flex w-[450px] max-w-full flex-col items-start gap-[30px] max-xl:w-[420px] max-xl:gap-[24px] max-md:w-full max-md:items-center max-md:gap-[20px]">
              <p className="t-body !text-white opacity-80">{hero.text}</p>
              <ArrowButton href={hero.button.href} label={hero.button.label} variant="primary" />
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
              {/* One button; programs already has the hero button, so this one goes to Contact */}
              {(about.buttons[1] ?? about.buttons[0]) && (
                <div className="pt-[10px]">
                  <ArrowButton href={(about.buttons[1] ?? about.buttons[0]).href} label={(about.buttons[1] ?? about.buttons[0]).label} />
                </div>
              )}
            </Reveal>
          </div>
          <Squiggle className="top-[415px] left-[625px] z-0 h-[641px] w-[735px] max-xl:top-[214px] max-xl:left-[290px] max-xl:h-[567px] max-xl:w-[650px] max-md:hidden" />
          <div className="relative grid grid-cols-3 items-start gap-[20px] max-xl:grid-cols-2 max-md:grid-cols-1 max-md:gap-[16px]">
            {about.cards.map((c, i) => (
              <Reveal key={c.title} y={70} threshold={0.35} transition={{ duration: 0.9, delay: 0.15 + i * 0.4, ease: [0.22, 1, 0.36, 1] }} style={{ paddingTop: i * 30 }} className="max-xl:!pt-0">
                <div className="hairline card-shadow flex h-[343px] flex-col justify-between rounded-[10px] bg-white p-[30px] max-xl:h-auto max-xl:gap-[60px] max-xl:p-[20px]">
                  <h3 className="t-h4 w-[260px] text-brand capitalize max-xl:w-auto">{c.title}</h3>
                  <p className="t-body">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Ticker ---------------- */}
      <Reveal as="section" delay={0.2} y={30} className="overflow-hidden py-[8px] max-md:py-[4px]">
        <Marquee speed={50}>
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center gap-[80px] pr-[80px] max-xl:gap-[60px] max-xl:pr-[60px] max-md:gap-[32px] max-md:pr-[32px]" aria-hidden={dup === 1}>
              {ticker.items.map((t, i) => (
                <div key={i} className="flex shrink-0 items-center gap-[80px] max-xl:gap-[60px] max-md:gap-[32px]">
                  <TickerIcon n={i} className="size-[60px] shrink-0 text-accent max-xl:size-[50px] max-md:size-[34px]" />
                  <span className={cx("t-h1 whitespace-nowrap !leading-[1.2]", i % 2 ? "text-accent" : "text-brand")}>{t}</span>
                </div>
              ))}
            </div>
          ))}
        </Marquee>
      </Reveal>

      {/* ---------------- Featured programs ---------------- */}
      <section className="relative overflow-x-clip section-x sec-py">
        <Squiggle className="top-[280px] left-[-100px] h-[621px] w-[713px] max-xl:hidden" />
        <div className="container-x relative flex flex-col gap-[80px] max-xl:gap-[50px] max-md:gap-[32px]">
          <Reveal delay={0.2} className="flex w-[600px] max-w-full flex-col gap-[20px] max-xl:w-full max-md:gap-[16px]">
            <SectionLabel>{featured.label}</SectionLabel>
            <h2 className="t-h2 text-brand">{featured.title}</h2>
          </Reveal>
          {/* Three programs here; the full list lives on /programs */}
          <FeatureTabs
            tabs={featured.tabs.slice(0, 3)}
            images={featured.tabs.slice(0, 3).map((t) => {
              const p = programs.find((p) => p.href === t.link.href || p.href.startsWith(t.link.href + "/"));
              return p?.image ? { src: p.image, alt: p.title } : featured.image;
            })}
            button={{ label: "Explore Programs", href: "/programs" }}
          />
        </div>
      </section>

      {/* ---------------- Quality (sticky) ---------------- */}
      <QualitySection
        label={quality.label}
        title={quality.title}
        fullTitle={quality.fullTitle}
        logos={[...site.accreditations].sort((a, b) => Number(b.name === "HEC") - Number(a.name === "HEC")).map((a) => {
          const src = `/media/pmci/affiliations/${a.name.toLowerCase()}.png`;
          return { name: a.name, detail: a.detail, src: mediaInfo(src) ? src : undefined };
        })}
        image={{ src: "/media/pmci/gallery/pmci-04-smart-amphitheater-lecture-hall.jpeg", alt: "PMCI smart amphitheater lecture hall" }} />

      {/* ---------------- Fun facts (Eduvera layout) ---------------- */}
      <section className="section-x sec-py">
        <div className="container-x flex flex-col">
          <Reveal delay={0.2} className="flex w-[750px] max-w-full flex-col gap-[20px]">
            <SectionLabel>{facts.label}</SectionLabel>
            <ScrollText text={facts.title} className="t-h2 text-brand" />
          </Reveal>
          <div className="grid grid-cols-3 items-end gap-[20px] max-xl:mt-[40px] max-xl:grid-cols-2 max-md:mt-[32px] max-md:grid-cols-1 max-md:gap-[16px]">
            {facts.items.map((f, i) => {
              const heights = ["h-[321px]", "h-[407px]", "h-[597px]"];
              const img = f.style === "image";
              return (
                <Reveal key={f.label} delay={0.4 + i * 0.2} threshold={0.5} className={i === 2 ? "max-xl:col-span-2 max-md:col-span-1" : undefined}>
                  <div
                    className={cx(
                      "relative flex flex-col overflow-hidden rounded-[10px] px-[30px] pt-[50px] pb-[30px] max-xl:!h-[297px] max-md:!h-[240px] max-md:p-[24px]",
                      heights[i],
                      f.style === "outline" && "hairline",
                      f.style === "cream" && "bg-cream",
                    )}
                  >
                    {img && f.image && <Img src={f.image} alt="" className="absolute inset-0 h-full w-full object-cover" />}
                    <div className="relative flex flex-col items-center gap-[16px]">
                      <Counter
                        value={f.value}
                        decimals={f.decimals}
                        suffix={f.suffix}
                        className={cx("text-[100px] leading-normal font-semibold max-xl:text-[80px] max-md:text-[60px]", img ? "text-white" : "text-brand")}
                      />
                      <p className={cx("text-center text-[20px] leading-[20px]", img ? "text-white" : "text-gray")}>{f.label}</p>
                    </div>
                    {f.icon && <Img src={f.icon} alt="" className="absolute right-[30px] bottom-[30px] size-[60px] max-md:right-[24px] max-md:bottom-[24px]" />}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------- Name band (Eduvera's video title over our campus photo) ---------------- */}
      <section className="relative flex h-[775px] flex-col items-center justify-end overflow-hidden section-x pb-[20px] max-xl:h-[560px] max-md:h-[300px]">
        <Img src="/media/pmci/gallery/pmci-07-faculty-mentorship-discussion-room.jpeg" alt="PMCI faculty discussion room" sizes="100vw" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(rgba(0,0,0,0) 0%, rgba(6,6,6,0.38) 65.92%, #060606 100%)" }} />
        {/* No entrance slide here: on phones the 50px rise pushed the short title out of the clipped band, so it never showed */}
        {/* Same edges as the content below (container-x); the name without "College" so it can run larger */}
        <div className="container-x relative">
          <LetterWaveTitle text={site.name.replace(/\s+College$/, "")} maxSize={400} className="text-center font-semibold tracking-[-0.015em]" />
        </div>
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

      {/* ---------------- Admission inquiry (Eduvera "Apply today" layout: heading, photo left, form card right) ---------------- */}
      <section className="relative overflow-hidden bg-soft section-x sec-py">
        <div className="container-x relative flex flex-col items-center sec-gap">
          <Reveal delay={0.2} className="flex w-[430px] max-w-full flex-col items-center gap-[20px] text-center">
            <SectionLabel>{admission.label}</SectionLabel>
            <h2 className="t-h2 text-brand">{admission.title}</h2>
          </Reveal>
          <div className="flex w-full justify-between gap-[40px] max-xl:flex-col max-md:gap-[32px]">
            <Reveal delay={0.4} className="relative min-h-[500px] w-[430px] shrink-0 self-stretch overflow-hidden rounded-[10px] max-xl:min-h-0 max-xl:h-[600px] max-xl:w-full max-md:h-[407px]">
              <Img src={admission.image.src} alt={admission.image.alt} className="absolute inset-0 h-full w-full object-cover" />
            </Reveal>
            <Reveal delay={0.6} className="w-[800px] max-w-full max-xl:w-full">
              <SiteForm fields={inquiry.fields} submit={inquiry.submit} steps={inquiry.steps} consent={inquiry.consent} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- Growth (Eduvera section as it is; button downloads the prospectus) ---------------- */}
      <section className="relative overflow-hidden bg-white section-x sec-pt">
        <div className="container-x relative flex justify-between max-xl:flex-col max-xl:gap-[40px] max-md:gap-[32px]">
          <Reveal delay={0.2} x={-50} y={0} className="flex w-[450px] max-w-full flex-col gap-[80px] pt-[28px] pr-[20px] max-xl:w-full max-xl:gap-[32px] max-xl:p-0 max-md:gap-[20px]">
            <div className="flex flex-col gap-[20px] max-md:gap-[16px]">
              <SectionLabel>{growth.label}</SectionLabel>
              <h2 className="t-h2 text-brand">{growth.title}</h2>
            </div>
            <div className="flex w-[380px] max-w-full flex-col gap-[50px] max-xl:w-full max-xl:gap-[24px]">
              <div className="flex flex-col gap-[14px]">
                <h3 className="t-h5 text-brand capitalize">{growth.subtitle}</h3>
                <p className="t-body">{growth.text}</p>
              </div>
              <div>
                <ArrowButton href={growth.button.href} label={growth.button.label} />
              </div>
            </div>
          </Reveal>
          <Squiggle className="top-[-29px] left-[273px] h-[610px] w-[700px] max-xl:hidden" />
          <Reveal delay={0.4} className="relative h-[737px] w-[440px] shrink-0 overflow-hidden max-xl:order-last max-xl:h-[1328px] max-xl:w-full max-md:h-[586px]">
            <Img src={growth.image} alt="PMCI student" className="absolute inset-0 h-full w-full object-cover" />
          </Reveal>
          <Reveal delay={0.6} x={50} y={0} className="flex w-[410px] max-w-full flex-col gap-[30px] pt-[120px] pl-[30px] max-xl:w-full max-xl:flex-row max-xl:gap-[20px] max-xl:p-0 max-md:flex-col">
            {growth.boxes.map((b) => (
              <div
                key={b.title}
                className={cx("hairline flex flex-col gap-[10px] rounded-[10px] p-[30px] max-xl:flex-1 max-xl:p-[20px]", b.dark ? "bg-brand" : "card-shadow bg-white")}
                style={{ ["--hl" as string]: b.dark ? "transparent" : "#e2e2e2" }}
              >
                <h3 className={cx("t-h5 capitalize", b.dark ? "text-white" : "text-brand")}>{b.title}</h3>
                <p className={cx("text-[16px] leading-[27.2px] opacity-70", b.dark ? "text-white" : "text-brand")}>{b.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---------------- Chairman message ---------------- */}
      <section className="relative overflow-hidden bg-white section-x sec-pt">
        <div className="container-x grid grid-cols-[minmax(0,480px)_1fr] items-center gap-[72px] max-xl:gap-[48px] max-lg:grid-cols-1 max-lg:gap-[36px]">
          {/* Portrait with name plate */}
          <Reveal delay={0.1} className="relative max-lg:mx-auto max-lg:w-full max-lg:max-w-[520px]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[10px] bg-cream shadow-[0_30px_60px_-28px_rgba(111,53,51,0.55)]">
              <ZoomIn className="absolute inset-0">
                <Img src={chairman.image.src} alt={chairman.image.alt} sizes="(max-width: 1024px) 100vw, 480px" className="absolute inset-0 h-full w-full object-cover object-top" />
              </ZoomIn>
              <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-deep/90 via-deep/40 to-transparent" aria-hidden />
              <div className="absolute inset-x-[20px] bottom-[20px] flex flex-col gap-[4px] pl-0">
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
            <figure className="relative flex flex-col gap-[22px] rounded-[10px] bg-cream p-[36px] pt-[44px] max-md:p-[24px] max-md:pt-[36px]">
              <span className="absolute -top-[22px] left-[30px] flex size-[48px] items-center justify-center rounded-[10px] bg-accent text-[40px] leading-none font-semibold text-white max-md:left-[22px]" aria-hidden>
                &ldquo;
              </span>
              <blockquote className="text-[22px] leading-[33px] font-medium tracking-[-0.2px] text-brand max-md:text-[17px] max-md:leading-[28px]">{chairman.text}</blockquote>
              <figcaption className="flex flex-col gap-[2px] border-t border-brand/10 pt-[18px]">
                <span className="text-[15px] font-bold text-brand">{chairman.name}</span>
                <span className="text-[13.5px] text-gray">{chairman.org}</span>
              </figcaption>
            </figure>
            <div className="flex flex-wrap items-center gap-[14px]">
              <ArrowButton href={chairman.button.href} label={chairman.button.label} variant="dark" />
              <Link
                href={chairman.principal.href}
                className="group hairline flex min-h-[50px] max-w-full items-center gap-[12px] rounded-[10px] bg-white py-[5px] pr-[16px] pl-[5px] transition-colors hover:bg-cream"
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
