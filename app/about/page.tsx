import type { Metadata } from "next";
import { Fragment } from "react";
import { getPage } from "@/lib/content";
import { Counter, Reveal, RotatingWord } from "@/components/motion";
import { ABOUT_SQUIGGLE, ArrowButton, GuideLines, Img, SectionLabel, Squiggle, cx } from "@/components/ui";
import { ArrowRight, Star } from "@/components/icons";

export const metadata: Metadata = { title: "About" };

type Stat = { value: number; suffix: string; label: string; icon: string; dark?: boolean };

function StatCard({ s }: { s: Stat }) {
  return (
    <div
      className={cx("hairline relative flex h-[253px] flex-col rounded-[10px] p-[30px]", s.dark ? "bg-brand" : "card-shadow bg-white")}
      style={s.dark ? { ["--hl" as string]: "#6f3533" } : undefined}
    >
      <div className="flex flex-col gap-[20px]">
        <span className={cx("text-[48px] leading-[49px] font-semibold", s.dark ? "text-white" : "text-brand")}>
          <Counter value={s.value} suffix={s.suffix} suffixClassName="text-accent" />
        </span>
        <p className={cx("text-[16px] leading-[16px] font-medium", s.dark ? "text-white" : "text-brand")}>{s.label}</p>
      </div>
      <Img src={s.icon} alt="" className="absolute right-[30px] bottom-[30px] size-[60px]" />
    </div>
  );
}

export default async function AboutPage() {
  const { hero, about, research, choose, gallery, cta } = await getPage("about");
  const t = choose.testimonial;
  return (
    <>
      {/* Hero */}
      <section className="section-x pt-[200px] pb-[120px] max-lg:pt-[160px] max-md:pt-[130px] max-md:pb-[80px]">
        <div className="container-x flex flex-col items-center gap-[80px] max-md:gap-[50px]">
          <Reveal delay={0.2} className="flex w-[1000px] max-w-full flex-col items-center gap-[30px] text-center">
            <h1 className="t-h1 text-brand">
              {hero.titleStart} <RotatingWord words={hero.rotatingWords} className="text-accent" />
              <br />
              {hero.titleEnd}
            </h1>
            <p className="t-body max-w-[640px]">{hero.text}</p>
            <ArrowButton href={hero.button.href} label={hero.button.label} variant="dark" />
          </Reveal>
          <Reveal delay={0.4} className="flex flex-wrap items-center justify-center gap-[40px] max-md:gap-[24px]">
            {hero.awards.map((a, i) => (
              <Fragment key={a.image}>
                {i > 0 && <span className="block h-[60px] w-px bg-line max-md:hidden" />}
                <div className="flex items-center gap-[14px]">
                  <Img src={a.image} alt="" style={{ width: a.w, height: a.h }} />
                  <span className="t-h5 text-brand">{a.year}</span>
                </div>
              </Fragment>
            ))}
          </Reveal>
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative overflow-hidden bg-cream section-x py-[120px] max-md:py-[80px]">
        <GuideLines className="container-x section-x max-lg:hidden" />
        <Squiggle {...ABOUT_SQUIGGLE} className="top-[99px] left-[calc(50%-602px)] h-[796px] w-[875px] max-lg:hidden" />
        <div className="container-x relative flex flex-col gap-[80px] max-md:gap-[48px]">
          <Reveal delay={0.2} className="ml-auto flex w-[900px] max-w-full flex-col gap-[20px]">
            <SectionLabel>{about.label}</SectionLabel>
            <h2 className="t-h2 text-brand">{about.title}</h2>
            <p className="t-body max-w-[750px]">{about.text}</p>
          </Reveal>
          <Reveal delay={0.4} className="flex items-end justify-between gap-[40px] max-lg:flex-col max-lg:items-stretch">
            <p className="t-h3 w-[300px] whitespace-pre-line text-brand max-lg:w-full">{about.leftStat}</p>
            <div className="relative h-[600px] w-[500px] shrink-0 overflow-hidden rounded-[10px] max-lg:w-full max-md:h-[380px]">
              <Img src={about.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
            </div>
            <div className="flex w-[300px] flex-col gap-[30px] max-lg:w-full">
              <p className="t-h3 text-brand">{about.rightStat}</p>
              <div>
                <ArrowButton href={about.button.href} label={about.button.label} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Research */}
      <section className="section-x py-[120px] max-md:py-[80px]">
        <div className="container-x flex flex-col gap-[80px] max-md:gap-[48px]">
          <Reveal delay={0.2} className="mx-auto flex w-[600px] max-w-full flex-col items-center gap-[20px] text-center">
            <SectionLabel>{research.label}</SectionLabel>
            <h2 className="t-h2 text-brand">{research.title}</h2>
          </Reveal>
          <div className="relative">
            <Reveal delay={0.4} className="relative h-[701px] overflow-hidden rounded-[10px] max-lg:h-[480px] max-md:h-[300px]">
              <Img src={research.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
            </Reveal>
            <div className="absolute inset-x-[40px] bottom-[40px] flex rounded-[10px] bg-white p-[40px] max-lg:static max-lg:mt-[20px] max-lg:flex-col max-lg:gap-[30px] max-md:p-[24px]">
              {research.items.map((it, i) => (
                <Fragment key={it.title}>
                  {i > 0 && (
                    <Reveal delay={0.6} className="mx-[40px] w-px self-stretch bg-line max-lg:hidden">
                      <span />
                    </Reveal>
                  )}
                  <Reveal delay={0.7 + (i > 0 ? 0.1 : 0)} className="flex flex-1 flex-col gap-[14px]">
                    <h5 className="t-h5 text-brand">{it.title}</h5>
                    <p className="t-body">{it.text}</p>
                  </Reveal>
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="section-x py-[120px] max-md:py-[80px]">
        <div className="container-x flex flex-col gap-[80px] max-md:gap-[48px]">
          <Reveal delay={0.2} className="mx-auto flex w-[560px] max-w-full flex-col items-center gap-[20px] text-center">
            <SectionLabel>{choose.label}</SectionLabel>
            <h2 className="t-h2 text-brand">{choose.title}</h2>
          </Reveal>
          <div className="grid grid-cols-3 gap-[20px] max-lg:grid-cols-2 max-md:grid-cols-1">
            <Reveal delay={0.4} x={-80} y={0} className="flex flex-col gap-[20px]">
              {choose.left.map((s) => (
                <StatCard key={s.label + s.value} s={s} />
              ))}
            </Reveal>
            <Reveal delay={0.6} y={80} className="hairline card-shadow flex flex-col justify-between gap-[40px] rounded-[10px] bg-white p-[30px] max-lg:order-last max-lg:col-span-2 max-md:col-span-1">
              <div className="flex items-center gap-[14px]">
                <Img src={t.avatar} alt={t.name} className="size-[60px] rounded-full object-cover" />
                <div className="flex flex-col gap-[8px]">
                  <span className="t-link18 text-brand">{t.name}</span>
                  <span className="text-[14px] leading-[14px] text-gray">{t.role}</span>
                </div>
              </div>
              <p className="t-h5 text-brand">{t.quote}</p>
              <div className="flex flex-col gap-[14px] border-t border-line pt-[30px]">
                <div className="flex items-center gap-[14px]">
                  <div className="flex">
                    {t.avatars.map((a, i) => (
                      <Img key={a} src={a} alt="" className={cx("size-[44px] rounded-full border-2 border-white object-cover", i > 0 && "-ml-[12px]")} />
                    ))}
                  </div>
                  <div className="flex gap-[2px] text-accent">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} className="size-[16px]" />
                    ))}
                  </div>
                </div>
                <span className="t-link18 text-brand">{t.ratingText}</span>
              </div>
            </Reveal>
            <Reveal delay={0.8} x={80} y={0} className="flex flex-col gap-[20px]">
              {choose.right.map((s) => (
                <StatCard key={s.label + s.value} s={s} />
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <Reveal as="section" delay={0.2} className="overflow-hidden py-[120px] max-md:py-[80px]">
        <div className="marquee" style={{ ["--speed" as string]: "45s" }}>
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 gap-[20px] pr-[20px]" aria-hidden={dup === 1}>
              {gallery.map((g) => (
                <div key={g.image} className="flex w-[800px] shrink-0 flex-col gap-[20px] max-md:w-[320px]">
                  <div className="relative h-[500px] overflow-hidden rounded-[10px] max-md:h-[220px]">
                    <Img src={g.image} alt={g.title} className="absolute inset-0 h-full w-full object-cover" />
                  </div>
                  <h5 className="t-h5 text-brand">{g.title}</h5>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Reveal>

      {/* CTA */}
      <section className="section-x pb-[120px] max-md:pb-[80px]">
        <div className="container-x flex gap-[20px] max-lg:flex-col">
          <Reveal delay={0.2} className="flex w-[420px] shrink-0 flex-col justify-between gap-[60px] rounded-[10px] bg-brand p-[40px] max-lg:w-full max-md:p-[24px]">
            <Img src={cta.newsletterIcon} alt="" className="size-[60px]" />
            <div className="flex flex-col gap-[30px]">
              <div className="flex flex-col gap-[14px]">
                <h4 className="t-h4 text-white">{cta.newsletterTitle}</h4>
                <p className="t-body !text-white opacity-80">{cta.newsletterText}</p>
              </div>
              <form action="#" className="flex items-center gap-[10px] rounded-[10px] bg-brand-2 p-[6px] pl-[20px]">
                <input
                  type="email"
                  name="email"
                  placeholder={cta.newsletterPlaceholder}
                  className="min-w-0 flex-1 bg-transparent text-[16px] text-white placeholder:!text-white/70"
                />
                <button type="submit" aria-label="Subscribe" className="flex size-10 items-center justify-center rounded-[8px] bg-accent text-white">
                  <ArrowRight />
                </button>
              </form>
            </div>
          </Reveal>
          <Reveal delay={0.4} className="hairline card-shadow flex flex-1 items-end justify-between gap-[40px] overflow-hidden rounded-[10px] bg-white p-[40px] max-md:flex-col max-md:items-start max-md:p-[24px]">
            <div className="flex max-w-[460px] flex-col gap-[30px]">
              <h2 className="t-h1-sm text-brand">{cta.title}</h2>
              <div>
                <ArrowButton href={cta.button.href} label={cta.button.label} variant="dark" />
              </div>
            </div>
            <div className="relative h-[425px] w-[307px] shrink-0 overflow-hidden rounded-[10px] max-md:h-[320px] max-md:w-full">
              <Img src={cta.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
