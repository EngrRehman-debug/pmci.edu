import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContentPage, type Card, type Section } from "@/lib/content";
import { Reveal } from "@/components/motion";
import { ArrowButton, cx } from "@/components/ui";
import { PageHero, crumbsFor } from "@/components/sections";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, meta } from "@/lib/seo";

const PATH = "about/mission-vision";

type Quote = Extract<Section, { type: "quote" }>;
type Cards = Extract<Section, { type: "cards" }>;

export async function generateMetadata(): Promise<Metadata> {
  const page = await getContentPage(PATH);
  if (!page) return {};
  return meta({ title: page.title, description: page.description, path: `/${PATH}` });
}

/**
 * Mission & Vision: the page's six sections (statement, pillars, values for each) laid out as two
 * chapters, Mission then Vision, each with the official statement beside its pillars and values.
 */
export default async function MissionVisionPage() {
  const page = await getContentPage(PATH);
  if (!page) notFound();
  const quotes = page.sections.filter((s): s is Quote => s.type === "quote");
  const cards = page.sections.filter((s): s is Cards => s.type === "cards");
  const [mission, vision] = quotes;
  const [missionPillars, coreValues, visionPillars, supporting] = cards;
  const crumbs = crumbsFor(PATH, page.title);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <PageHero title={page.title} label={page.label} text={page.text} crumbs={crumbs} />

      {/* Jump links */}
      <nav aria-label="On this page" className="section-x border-b border-line bg-white">
        <div className="container-x flex justify-center gap-[10px] py-[18px]">
          {[
            ["#mission", "Our Mission"],
            ["#vision", "Our Vision"],
          ].map(([href, label], i) => (
            <a
              key={href}
              href={href}
              className="flex items-center gap-[10px] rounded-full border border-line px-[18px] py-[9px] text-[13px] font-bold tracking-[0.4px] text-brand uppercase transition-colors hover:border-gold hover:bg-cream"
            >
              <span className="flex size-[22px] items-center justify-center rounded-full bg-brand text-[11px] text-gold-light">{i + 1}</span>
              {label}
            </a>
          ))}
        </div>
      </nav>

      {mission && <Chapter id="mission" index="01" label="Our Mission" quote={mission} groups={[missionPillars, coreValues]} />}
      {vision && <Chapter id="vision" index="02" label="Our Vision" quote={vision} groups={[visionPillars, supporting]} tone="cream" reverse />}

      <section className="section-x half-py">
        <Reveal className="container-x flex items-center justify-between gap-[24px] rounded-[22px] bg-[linear-gradient(150deg,#0d284f,#0a1e36)] p-[40px] text-white max-md:flex-col max-md:items-start max-md:p-[26px]">
          <div className="flex flex-col gap-[6px]">
            <p className="text-[12px] font-extrabold tracking-[1.2px] text-gold-light uppercase">Read more about</p>
            <p className="font-serif text-[26px] leading-[32px] font-bold max-md:text-[22px] max-md:leading-[28px]">Principal Message</p>
          </div>
          <ArrowButton href="/about/principal-message" label="Read the message" variant="accent" />
        </Reveal>
      </section>
    </>
  );
}

function Chapter({
  id,
  index,
  label,
  quote,
  groups,
  tone,
  reverse,
}: {
  id: string;
  index: string;
  label: string;
  quote: Quote;
  groups: (Cards | undefined)[];
  tone?: "cream";
  reverse?: boolean;
}) {
  return (
    <section id={id} className={cx("section-x scroll-mt-[110px] sec-py", tone === "cream" ? "bg-cream" : "bg-white")}>
      <div className={cx("container-x grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] items-start gap-[64px] max-xl:gap-[44px] max-lg:grid-cols-1", reverse && "lg:[&>*:first-child]:order-2")}>
        {/* Statement */}
        <Reveal className="flex flex-col gap-[24px] lg:sticky lg:top-[130px]">
          <div className="flex items-center gap-[14px]">
            <span className="font-serif text-[15px] font-black text-gold">{index}</span>
            <span className="h-px w-[40px] bg-gold" />
            <span className="text-[13px] font-extrabold tracking-[1.4px] text-royal uppercase">{label}</span>
          </div>
          <blockquote className="relative rounded-[22px] bg-[linear-gradient(150deg,#0d284f,#0a1e36)] p-[40px] text-white shadow-[0_30px_60px_-34px_rgba(10,30,54,0.75)] max-md:p-[26px]">
            <span className="absolute -top-[18px] left-[40px] flex size-[44px] items-center justify-center rounded-[12px] bg-gold font-serif text-[30px] leading-none text-brand max-md:left-[26px]" aria-hidden>
              “
            </span>
            {quote.quote.map((q) => (
              <p key={q} className="pt-[8px] font-serif text-[22px] leading-[36px] font-semibold max-md:text-[18px] max-md:leading-[30px]">
                {q}
              </p>
            ))}
            <footer className="mt-[26px] flex flex-col gap-[2px] border-t border-white/10 pt-[18px]">
              <span className="font-serif text-[17px] font-bold">{quote.name}</span>
              <span className="text-[12px] font-bold tracking-[0.8px] text-gold-light uppercase">{quote.role}</span>
            </footer>
          </blockquote>
        </Reveal>

        {/* Pillars, then values */}
        <div className="flex flex-col gap-[48px] max-md:gap-[36px]">
          {groups.map((g, gi) =>
            g ? (
              <div key={g.title} className="flex flex-col gap-[18px]">
                <h2 className="font-serif text-[28px] leading-[34px] font-bold text-brand max-md:text-[23px] max-md:leading-[29px]">{g.title}</h2>
                {gi === 0 ? <Pillars cards={g.cards} /> : <Values cards={g.cards} />}
              </div>
            ) : null,
          )}
        </div>
      </div>
    </section>
  );
}

/** Numbered rows: the chapter's three pillars. */
function Pillars({ cards }: { cards: Card[] }) {
  return (
    <ol className="flex flex-col gap-[12px]">
      {cards.map((c, i) => (
        <Reveal as="li" key={c.title} delay={i * 0.1} className="group flex gap-[20px] rounded-[18px] border border-line bg-white p-[24px] transition-[border-color,box-shadow] duration-300 hover:border-gold/60 hover:shadow-[0_18px_36px_-24px_rgba(12,35,64,0.4)] max-md:gap-[14px] max-md:p-[18px]">
          <span className="flex size-[44px] shrink-0 items-center justify-center rounded-[12px] bg-brand font-serif text-[17px] font-black text-gold-light">{String(i + 1).padStart(2, "0")}</span>
          <span className="flex flex-col gap-[6px]">
            <span className="font-serif text-[19px] leading-[25px] font-bold text-brand">{c.title}</span>
            {c.text && <span className="text-[15px] leading-[25px] text-gray">{c.text}</span>}
          </span>
        </Reveal>
      ))}
    </ol>
  );
}

/** Compact three-up tiles: the values that support the chapter. */
function Values({ cards }: { cards: Card[] }) {
  return (
    <ul className="grid grid-cols-3 gap-[12px] max-md:grid-cols-1">
      {cards.map((c, i) => (
        <Reveal as="li" key={c.title} delay={i * 0.1} className="flex flex-col gap-[8px] rounded-[16px] border border-line bg-white p-[20px]">
          <span className="size-[8px] rotate-45 bg-gold" aria-hidden />
          <span className="font-serif text-[17px] leading-[23px] font-bold text-brand">{c.title}</span>
          {c.text && <span className="text-[14px] leading-[22px] text-gray">{c.text}</span>}
        </Reveal>
      ))}
    </ul>
  );
}
