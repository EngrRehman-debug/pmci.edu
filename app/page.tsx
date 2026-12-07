import { getCollection, getPage, getSite } from "@/lib/content";
import { ArrowButton, Img, SectionLabel, Squiggle } from "@/components/ui";
import { Counter, Reveal, TWEEN_1S } from "@/components/motion";
import { BlogCard, EventCard, TeamCard } from "@/components/cards";
import { FeatureTabs, QualitySection, SpinBadge } from "@/components/interactive";
import { AdmissionForm } from "@/components/forms";
import { cx } from "@/components/ui";

export default async function Home() {
  const [home, site, team, events, blog] = await Promise.all([
    getPage("home"),
    getSite(),
    getCollection("team"),
    getCollection("events"),
    getCollection("blog"),
  ]);
  const { hero, about, ticker, featured, quality, facts, video, brands, admission, growth } = home;
  const homeEvents = home.events.slugs.map((s) => events.find((e) => e.slug === s)!).filter(Boolean);

  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className="relative flex h-[900px] items-end overflow-hidden section-x pt-[120px] pb-[80px] max-xl:h-auto max-xl:pt-[250px] max-md:pt-[150px] max-md:pb-[60px]">
        <Img src={hero.image} alt="Hero bg" className="absolute inset-0 h-full w-full object-cover" eager />
        <div className="absolute inset-0 max-xl:hidden" style={{ background: "linear-gradient(rgba(6,6,6,0) 0%, rgba(6,6,6,0) 46.07%, #060606 100%)" }} />
        <div className="absolute inset-0 xl:hidden" style={{ background: "linear-gradient(rgba(6,6,6,0.3) 0%, rgba(6,6,6,0.6) 46.0656%, #060606 100%)" }} />
        <div className="container-x relative flex items-start justify-between gap-[40px] max-md:flex-col max-md:items-center max-md:gap-[16px] max-md:text-center">
          <Reveal as="h1" once={false} transition={TWEEN_1S} className="t-h1 w-[500px] max-w-full text-white">
            {hero.title}
          </Reveal>
          <Reveal once={false} transition={TWEEN_1S} className="flex w-[450px] max-w-full flex-col items-start gap-[30px] max-xl:w-[320px] max-xl:gap-[24px] max-md:w-full max-md:items-center max-md:gap-[20px] max-md:pt-0">
            <p className="t-body !text-white opacity-80">{hero.text}</p>
            <ArrowButton href={hero.button.href} label={hero.button.label} variant="primary" />
          </Reveal>
        </div>
      </section>

      {/* ---------------- About ---------------- */}
      <section id="about" className="relative overflow-hidden section-x sec-py">
        <div className="relative mx-auto flex w-full max-w-[1360px] flex-col gap-[80px] max-xl:gap-[40px]">
          <div className="relative flex justify-end max-xl:justify-start max-md:flex-col max-md:gap-[32px]">
            <Img src={about.icon} alt="About Icon" className="absolute top-0 left-0 size-[240px] max-xl:static max-xl:size-[150px] max-xl:shrink-0" />
            <Reveal className="flex w-[950px] max-w-full flex-col gap-[20px] pl-[50px] max-xl:w-auto max-xl:flex-1 max-xl:pl-[30px] max-md:gap-[16px] max-md:pl-0">
              <SectionLabel>{about.label}</SectionLabel>
              <div className="flex flex-col gap-[14px]">
                <h2 className="t-h2 max-w-[900px] text-brand">{about.title}</h2>
                <p className="t-body max-w-[750px]">{about.text}</p>
              </div>
            </Reveal>
          </div>
          <Squiggle className="top-[415px] left-[625px] z-0 h-[641px] w-[735px] max-xl:top-[214px] max-xl:left-[290px] max-xl:h-[567px] max-xl:w-[650px] max-md:hidden" />
          <div className="relative grid grid-cols-4 items-start gap-[20px] max-xl:grid-cols-2 max-md:grid-cols-1 max-md:gap-[16px]">
            {about.cards.map((c, i) => (
              <Reveal key={c.title} delay={0.4 + i * 0.2} style={{ paddingTop: i * 30 }} className="max-xl:!pt-0">
                <div className="hairline card-shadow flex h-[343px] flex-col justify-between rounded-[10px] bg-white p-[30px] max-xl:h-auto max-xl:gap-[60px] max-xl:p-[20px]">
                  <h4 className="t-h4 w-[220px] text-brand capitalize max-xl:w-auto">{c.title}</h4>
                  <p className="t-body">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Ticker ---------------- */}
      <Reveal as="section" delay={0.2} y={30} className="h-[80px] overflow-hidden max-xl:h-[68px] max-md:h-[42px]">
        <div className="marquee" style={{ ["--speed" as string]: "30s" }}>
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center gap-[80px] pr-[80px] max-xl:gap-[60px] max-xl:pr-[60px] max-md:gap-[32px] max-md:pr-[32px]" aria-hidden={dup === 1}>
              {ticker.items.map((t, i) => (
                <div key={i} className="flex shrink-0 items-center gap-[80px] max-xl:gap-[60px] max-md:gap-[32px]">
                  <Img src={ticker.icon} alt="" className="size-[68px] max-xl:size-[58px] max-md:size-[40px]" />
                  <span className={cx("t-h1 whitespace-nowrap", i % 2 ? "text-accent" : "text-brand")}>{t}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Reveal>

      {/* ---------------- Featured programs ---------------- */}
      <section className="relative overflow-hidden section-x sec-py">
        <Squiggle className="top-[280px] left-[-100px] h-[621px] w-[713px] max-xl:hidden" />
        <div className="container-x relative flex flex-col gap-[80px] max-xl:gap-[50px] max-md:gap-[32px]">
          <Reveal delay={0.2} className="flex w-[600px] max-w-full flex-col gap-[20px] max-xl:w-full max-md:gap-[16px]">
            <SectionLabel>{featured.label}</SectionLabel>
            <h3 className="t-h2 text-brand">{featured.title}</h3>
          </Reveal>
          <div className="flex justify-between gap-[40px] max-xl:flex-col max-md:gap-[32px]">
            <Reveal delay={0.4} className="relative h-[550px] w-[460px] shrink-0 overflow-hidden rounded-[10px] max-xl:h-[797px] max-xl:w-full max-md:h-[418px]">
              <Img src={featured.image} alt="Feature Image" className="absolute inset-0 h-full w-full object-cover" />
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
      <QualitySection label={quality.label} title={quality.title} tags={quality.tags} />

      {/* ---------------- Fun facts ---------------- */}
      <section className="section-x sec-py">
        <div className="container-x flex flex-col">
          <Reveal delay={0.2} className="flex w-[750px] max-w-full flex-col gap-[20px]">
            <SectionLabel>{facts.label}</SectionLabel>
            <h2 className="t-h2 text-brand">{facts.title}</h2>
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
                    {img && f.image && <Img src={f.image} alt="Bg Image" className="absolute inset-0 h-full w-full object-cover" />}
                    <div className="relative flex flex-col items-center gap-[16px]">
                      <Counter
                        value={f.value}
                        suffix={f.suffix}
                        className={cx("text-[100px] leading-[121px] font-semibold max-xl:text-[80px] max-xl:leading-[97px] max-md:text-[60px] max-md:leading-[72px]", img ? "text-white" : "text-brand")}
                      />
                      <p className={cx("text-center text-[20px] leading-[20px]", img ? "text-white" : "text-gray")}>{f.label}</p>
                    </div>
                    <Img src={f.icon} alt="Icon" className="absolute right-[30px] bottom-[30px] size-[60px] max-md:right-[24px] max-md:bottom-[24px]" />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------- Video ---------------- */}
      <section className="relative flex h-[775px] flex-col items-center justify-end overflow-hidden section-x pt-[620px] pb-[20px] max-xl:h-auto max-xl:pt-[250px] max-md:pt-[200px]">
        <video src={video.src} autoPlay muted loop playsInline className="absolute inset-0 h-full w-full bg-white object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(rgba(0,0,0,0) 0%, rgba(6,6,6,0.38) 65.92%, #060606 100%)" }} />
        <Reveal delay={0.2} className="relative w-full max-w-[1232px]">
          <h2
            className="t-video text-center text-[135px] leading-[135px] font-semibold tracking-[-2px] opacity-40"
            style={{ background: "linear-gradient(180deg, #fff, rgba(0,0,0,0))", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}
          >
            {video.title}
          </h2>
          <div className="absolute -top-[80px] left-[1027px] max-xl:hidden">
            <SpinBadge icon={video.badgeIcon} ring={video.badgeRing} />
          </div>
        </Reveal>
      </section>

      {/* ---------------- Team ---------------- */}
      <section className="relative overflow-hidden section-x sec-py">
        <div className="container-x relative flex flex-col sec-gap">
          <Reveal delay={0.2} className="flex items-end justify-between gap-[20px] max-md:flex-col max-md:items-start">
            <div className="flex w-[730px] max-w-full flex-col gap-[20px] max-md:gap-[16px]">
              <SectionLabel>{home.team.label}</SectionLabel>
              <h3 className="t-h2 text-brand">{home.team.title}</h3>
            </div>
            <ArrowButton href={home.team.button.href} label={home.team.button.label} />
          </Reveal>
          <Squiggle className="top-[219px] left-[-70px] h-[593px] w-[680px] max-xl:hidden" />
          <div className="relative grid grid-cols-3 gap-[20px] max-xl:grid-cols-2 max-md:grid-cols-1">
            {team.slice(0, home.team.count).map((m, i) => (
              <Reveal key={m.slug} delay={0.4 + i * 0.2}>
                <TeamCard m={m} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Brands ---------------- */}
      <section className="section-x sec-pb">
        <Reveal delay={0.4} className="container-x flex flex-col items-center gap-[26px] max-md:gap-[20px]">
          <SectionLabel>{brands.label}</SectionLabel>
          <div className="hairline grid w-full grid-cols-4 overflow-hidden rounded-[10px] max-md:grid-cols-2">
            {brands.logos.map((src, i) => (
              <div
                key={i}
                className="flex h-[141px] items-center justify-center max-md:[&:nth-child(n+7)]:hidden px-[20px] py-[54px] shadow-[inset_-1px_-1px_0_#e2e2e2] max-xl:h-[96px] max-xl:py-[32px] max-md:h-[64px] max-md:py-[20px]"
              >
                <Img src={src} alt="" className="h-[32px] w-auto max-w-full object-contain max-xl:h-[26px] max-md:h-[22px]" />
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ---------------- Admission ---------------- */}
      <section className="relative overflow-hidden bg-soft section-x sec-py">
        <Squiggle color="#ffffff" className="top-[-76px] left-[-220px] h-[641px] w-[735px] max-xl:hidden" />
        <div className="container-x relative flex flex-col items-center sec-gap">
          <Reveal delay={0.2} className="flex w-[430px] max-w-full flex-col items-center gap-[20px]">
            <SectionLabel>{admission.label}</SectionLabel>
            <h3 className="t-h2 text-center whitespace-pre-line text-brand">{admission.title}</h3>
          </Reveal>
          <div className="flex w-full justify-between gap-[40px] max-xl:flex-col max-md:gap-[32px]">
            <Reveal delay={0.4} className="relative h-[500px] w-[430px] shrink-0 overflow-hidden rounded-[10px] max-xl:h-[863px] max-xl:w-full max-md:h-[407px]">
              <Img src={admission.image} alt="Admission Image" className="absolute inset-0 h-full w-full object-cover" />
            </Reveal>
            <Reveal delay={0.6} className="w-[800px] max-w-full max-xl:w-full">
              <AdmissionForm subjects={site.forms.subjects} programs={site.forms.programs} submitLabel={admission.submitLabel} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- Growth ---------------- */}
      <section className="relative overflow-hidden bg-white section-x sec-pt">
        <div className="container-x relative flex justify-between max-xl:flex-col max-xl:gap-[40px] max-md:gap-[32px]">
          <Reveal delay={0.2} x={-50} y={0} className="flex w-[450px] max-w-full flex-col gap-[80px] pt-[28px] pr-[20px] max-xl:w-full max-xl:gap-[32px] max-xl:p-0 max-md:gap-[20px]">
            <div className="flex flex-col gap-[20px] max-md:gap-[16px]">
              <SectionLabel>{growth.label}</SectionLabel>
              <h3 className="t-h2 text-brand">{growth.title}</h3>
            </div>
            <div className="flex w-[380px] max-w-full flex-col gap-[50px] max-xl:w-full max-xl:gap-[24px]">
              <div className="flex flex-col gap-[14px]">
                <h5 className="t-h5 text-brand capitalize">{growth.subtitle}</h5>
                <p className="t-body">{growth.text}</p>
              </div>
              <div>
                <ArrowButton href={growth.button.href} label={growth.button.label} />
              </div>
            </div>
          </Reveal>
          <Squiggle className="top-[-29px] left-[273px] h-[610px] w-[700px] max-xl:hidden" />
          <Reveal delay={0.4} className="relative h-[737px] w-[440px] shrink-0 overflow-hidden max-xl:order-last max-xl:h-[1328px] max-xl:w-full max-md:h-[586px]">
            <Img src={growth.image} alt="Growth Image" className="absolute inset-0 h-full w-full object-cover" />
          </Reveal>
          <Reveal delay={0.6} x={50} y={0} className="flex w-[410px] max-w-full flex-col gap-[30px] pt-[120px] pl-[30px] max-xl:w-full max-xl:flex-row max-xl:gap-[20px] max-xl:p-0 max-md:flex-col">
            {growth.boxes.map((b) => (
              <div
                key={b.title}
                className={cx("hairline flex flex-col gap-[10px] rounded-[10px] p-[30px] max-xl:flex-1 max-xl:p-[20px]", b.dark ? "bg-brand" : "card-shadow bg-white")}
                style={{ ["--hl" as string]: b.dark ? "transparent" : "#e2e2e2" }}
              >
                <h5 className={cx("t-h5 capitalize", b.dark ? "text-white" : "text-brand")}>{b.title}</h5>
                <p className={cx("text-[16px] leading-[27.2px] opacity-70", b.dark ? "text-white" : "text-brand")}>{b.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---------------- Events ---------------- */}
      <section className="bg-cream section-x sec-py">
        <div className="container-x flex flex-col items-center gap-[60px] max-xl:gap-[40px] max-md:gap-[32px]">
          <Reveal delay={0.2} className="flex w-[810px] max-w-full flex-col items-center gap-[20px]">
            <SectionLabel>{home.events.label}</SectionLabel>
            <h3 className="t-h2 text-center text-brand">{home.events.title}</h3>
          </Reveal>
          <div className="grid w-full grid-cols-3 gap-x-[50px] gap-y-[60px] max-xl:grid-cols-2 max-xl:gap-[40px] max-md:grid-cols-1 max-md:gap-[32px]">
            {homeEvents.map((e, i) => (
              <Reveal key={e.slug} delay={0.4 + i * 0.2}>
                <EventCard e={e} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Blog ---------------- */}
      <section className="section-x sec-py">
        <div className="container-x flex flex-col items-center sec-gap">
          <Reveal delay={0.2} className="flex w-[485px] max-w-full flex-col items-center gap-[20px] max-xl:w-full max-md:gap-[16px]">
            <SectionLabel>{home.blog.label}</SectionLabel>
            <h3 className="t-h2 text-center text-brand">{home.blog.title}</h3>
          </Reveal>
          <div className="grid w-full grid-cols-3 items-center gap-[20px] max-xl:grid-cols-2 max-xl:items-start max-md:grid-cols-1">
            {blog.slice(0, home.blog.count).map((p, i) => (
              <Reveal key={p.slug} delay={0.4 + i * 0.2}>
                <BlogCard p={p} tall={i === 1} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
