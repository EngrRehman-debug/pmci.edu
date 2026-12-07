import Link from "next/link";
import type { ReactNode } from "react";
import { getCollection, getSite, pageTitle, type Card, type ContentPage, type Image, type Link as LinkT, type Section } from "@/lib/content";
import { Reveal } from "./motion";
import { ArrowButton, Img, SectionLabel, Square, cx } from "./ui";
import { TeamCard } from "./cards";
import { DocList, FaqList, Gallery, MeritCalculator, SiteForm } from "./interactive";
import { ArrowRight } from "./icons";

/* ------------------------------------------------------------------ */
/* Breadcrumbs (visible trail; JSON-LD is emitted by the page)          */
/* ------------------------------------------------------------------ */
export type Crumb = { label: string; href: string };

/** Breadcrumb trail for a site path such as "hospital/units/icu-ccu". */
export function crumbsFor(path: string, title: string): Crumb[] {
  const parts = path.split("/").filter(Boolean);
  const out: Crumb[] = [{ label: "Home", href: "/" }];
  for (let i = 0; i < parts.length; i++) {
    const p = parts.slice(0, i + 1).join("/");
    const label = i === parts.length - 1 ? title : (TOP[p] ?? pageTitle(p));
    if (label) out.push({ label, href: `/${p}` });
  }
  return out;
}
const TOP: Record<string, string> = {
  about: "About",
  academics: "Academics",
  admissions: "Admissions",
  programs: "Programs",
  faculty: "Faculty",
  news: "News",
  careers: "Careers",
  contact: "Contact",
  "campus-life": "Campus Life",
  hospital: "Hospital",
  research: "Research",
  qec: "QEC",
  policies: "Policies",
  library: "Library",
  departments: "Departments",
  "research-quality": "Research & Quality",
};

export function Breadcrumbs({ items, center }: { items: Crumb[]; center?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={cx("flex", center && "justify-center")}>
      <ol className="flex flex-wrap items-center gap-[10px] text-[14px] leading-[14px] text-brand uppercase">
        {items.map((c, i) => (
          <li key={c.href} className="flex items-center gap-[10px]">
            {i > 0 && <span className="block size-[6px] shrink-0 rounded-full bg-accent" aria-hidden />}
            {i === items.length - 1 ? (
              <span aria-current="page" className="opacity-70">
                {c.label}
              </span>
            ) : (
              <Link href={c.href} className="nav-link">
                {c.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Page hero: 2 images → title + image pair, 1 → split, 0 → centered    */
/* ------------------------------------------------------------------ */
export function PageHero({
  title,
  label,
  text,
  images = [],
  buttons = [],
  crumbs,
}: {
  title: string;
  label?: string;
  text?: string;
  images?: Image[];
  buttons?: LinkT[];
  crumbs?: Crumb[];
}) {
  const btns = buttons.length > 0 && (
    <div className="flex flex-wrap gap-[12px]">
      {buttons.map((b, i) => (
        <ArrowButton key={b.href + b.label} href={b.href} label={b.label} variant={i ? "outline" : "dark"} />
      ))}
    </div>
  );
  if (images.length === 1) {
    const img = images[0];
    return (
      <section className="section-x hero-pt half-pb">
        <Reveal delay={0.2} className="container-x flex items-center justify-between gap-[50px] max-lg:gap-[32px] max-md:flex-col-reverse max-md:items-stretch">
          <div className="flex w-[760px] max-w-full flex-col gap-[32px] max-md:gap-[24px]">
            {crumbs && <Breadcrumbs items={crumbs} />}
            <div className="flex flex-col gap-[16px]">
              {label && <SectionLabel>{label}</SectionLabel>}
              <h1 className="t-h1-sm text-brand">{title}</h1>
              {text && <p className="t-body max-w-[680px]">{text}</p>}
            </div>
            {btns}
          </div>
          <div className="relative aspect-[450/520] w-[450px] shrink-0 overflow-hidden rounded-[10px] max-lg:w-[40%] max-md:aspect-[4/3] max-md:w-full">
            <Img src={img.src} alt={img.alt} eager sizes="(max-width: 767px) 100vw, 450px" className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </Reveal>
      </section>
    );
  }
  return (
    <section className="section-x hero-pt half-pb">
      <div className="container-x flex flex-col gap-[60px] max-lg:gap-[40px] max-md:gap-[32px]">
        <Reveal delay={0.2} y={20} className="mx-auto flex max-w-[1000px] flex-col items-center gap-[20px] text-center">
          {crumbs && <Breadcrumbs items={crumbs} center />}
          {label && <SectionLabel>{label}</SectionLabel>}
          <h1 className="t-h1-sm text-brand">{title}</h1>
          {text && <p className="t-body max-w-[760px]">{text}</p>}
          {btns}
        </Reveal>
        {images.length > 1 && (
          <div className="grid grid-cols-2 gap-[20px] max-md:gap-[16px]">
            {images.slice(0, 2).map((img, i) => (
              <Reveal key={img.src} delay={i ? 0.6 : 0.4} x={i ? 50 : -50} y={0} className="relative h-[440px] overflow-hidden rounded-[10px] max-lg:aspect-[640/440] max-lg:h-auto">
                <Img src={img.src} alt={img.alt} eager className="absolute inset-0 h-full w-full object-cover" />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section shell + heading                                               */
/* ------------------------------------------------------------------ */
function Head({ s, center }: { s: { label?: string; title?: string; text?: string }; center?: boolean }) {
  if (!s.label && !s.title && !s.text) return null;
  return (
    <Reveal className={cx("flex max-w-[860px] flex-col gap-[16px]", center && "mx-auto items-center text-center")}>
      {s.label && <SectionLabel>{s.label}</SectionLabel>}
      {s.title && <h2 className="t-h2 text-brand">{s.title}</h2>}
      {s.text && <p className="t-body">{s.text}</p>}
    </Reveal>
  );
}

function Shell({ children, tone, className }: { children: ReactNode; tone?: "cream"; className?: string }) {
  return (
    <section className={cx("section-x", tone === "cream" ? "bg-cream sec-py" : "half-py")}>
      <div className={cx("container-x flex flex-col gap-[50px] max-xl:gap-[40px] max-md:gap-[28px]", className)}>{children}</div>
    </section>
  );
}

function Paras({ text }: { text?: string | string[] }) {
  const list = text == null ? [] : Array.isArray(text) ? text : [text];
  return (
    <>
      {list.map((t, i) => (
        <p key={i} className="t-body">
          {t}
        </p>
      ))}
    </>
  );
}

function Bullets({ items, columns = 1, numbered }: { items: string[]; columns?: number; numbered?: boolean }) {
  const L = numbered ? "ol" : "ul";
  return (
    <L className={cx("grid gap-x-[40px] gap-y-[14px]", columns > 1 && "md:grid-cols-2", columns > 2 && "xl:grid-cols-3")}>
      {items.map((it, i) => (
        <li key={i} className="flex gap-[12px]">
          {numbered ? <span className="w-[28px] shrink-0 text-[16px] leading-[27.2px] font-semibold text-accent">{String(i + 1).padStart(2, "0")}</span> : <Square />}
          <span className="t-body flex-1">{it}</span>
        </li>
      ))}
    </L>
  );
}

/* ------------------------------------------------------------------ */
/* Cards                                                                 */
/* ------------------------------------------------------------------ */
function InfoCard({ c, media, small }: { c: Card; media?: boolean; small?: boolean }) {
  const body = (
    <>
      {media && c.image && (
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[10px]">
          <Img src={c.image.src} alt={c.image.alt} sizes="(max-width: 767px) 100vw, 420px" className="card-zoom absolute inset-0 h-full w-full object-cover" />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-[14px]">
        {c.tag && <p className="text-[14px] leading-[14px] text-accent uppercase">{c.tag}</p>}
        <h3 className={cx("t-spring6 text-brand transition-colors", small ? "text-[20px] leading-[26px] font-semibold" : "t-h5", c.href && "group-hover:text-accent")}>{c.title}</h3>
        {c.text && <p className="t-body">{c.text}</p>}
        {c.items && c.items.length > 0 && (
          <ul className="flex flex-col gap-[10px]">
            {c.items.map((it, i) => (
              <li key={i} className="flex gap-[10px]">
                <Square />
                <span className="t-body flex-1">{it}</span>
              </li>
            ))}
          </ul>
        )}
        {c.links && c.links.length > 0 && (
          <ul className="flex flex-col gap-[10px]">
            {c.links.map((l, i) => (
              <li key={i} className="flex flex-col gap-[4px]">
                {l.href ? (
                  <a href={l.href} className="foot-link text-[16px] leading-[22px] font-medium text-brand">
                    {l.label}
                  </a>
                ) : (
                  <span className="text-[16px] leading-[22px] font-medium text-brand">{l.label}</span>
                )}
                {l.meta && <span className="t-body">{l.meta}</span>}
              </li>
            ))}
          </ul>
        )}
      </div>
      {c.footer && <p className="text-[14px] leading-[20px] font-medium text-brand uppercase">{c.footer}</p>}
    </>
  );
  const cls = "hairline card-shadow group flex h-full flex-col gap-[20px] rounded-[10px] bg-white p-[30px] max-xl:p-[24px] max-md:p-[20px]";
  return c.href ? (
    <Link href={c.href} className={cls}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

const colsCls = (n = 3) =>
  cx("grid gap-[20px]", n >= 2 && "md:grid-cols-2", n >= 3 && "xl:grid-cols-3", n >= 4 && "xl:grid-cols-4");

/* ------------------------------------------------------------------ */
/* Renderer                                                              */
/* ------------------------------------------------------------------ */
export async function Sections({ sections }: { sections: Section[] }) {
  return (
    <div className="sec-pb">
      {sections.map((s, i) => (
        <SectionView key={i} s={s} />
      ))}
    </div>
  );
}

async function SectionView({ s }: { s: Section }) {
  switch (s.type) {
    case "intro": {
      const hasImage = !!s.image;
      return (
        <Shell>
          <div className={cx("flex justify-between gap-[60px] max-xl:gap-[40px] max-lg:flex-col", s.reverse && "flex-row-reverse")}>
            <Reveal className={cx("flex flex-col gap-[20px]", hasImage ? "w-[640px] max-w-full max-lg:w-full" : "max-w-[900px]")}>
              {s.label && <SectionLabel>{s.label}</SectionLabel>}
              {s.title && <h2 className="t-h2 text-brand">{s.title}</h2>}
              <Paras text={s.text} />
              {s.items && <Bullets items={s.items} />}
              {s.more && (
                <div className="pt-[10px]">
                  <ArrowButton href={s.more.href} label={s.more.label} />
                </div>
              )}
            </Reveal>
            {s.image && (
              <Reveal delay={0.2} className="relative aspect-[4/3] w-[560px] shrink-0 overflow-hidden rounded-[10px] max-lg:w-full">
                <Img src={s.image.src} alt={s.image.alt} className="absolute inset-0 h-full w-full object-cover" />
              </Reveal>
            )}
          </div>
          {s.cards && s.cards.length > 0 && (
            <div className={colsCls(Math.min(s.cards.length, 3))}>
              {s.cards.map((c, i) => (
                <Reveal key={i} delay={(i % 3) * 0.2}>
                  <InfoCard c={c} small />
                </Reveal>
              ))}
            </div>
          )}
        </Shell>
      );
    }
    case "cards":
      return (
        <Shell tone={s.tone}>
          <Head s={s} />
          <div className={colsCls(s.columns ?? Math.min(s.cards.length, 3))}>
            {s.cards.map((c, i) => (
              <Reveal key={i} delay={(i % 3) * 0.2}>
                <InfoCard c={c} media={s.media} small={s.small} />
              </Reveal>
            ))}
          </div>
          {s.more && (
            <div>
              <ArrowButton href={s.more.href} label={s.more.label} />
            </div>
          )}
        </Shell>
      );
    case "steps":
      return (
        <Shell>
          <Head s={s} />
          <ol className="flex flex-col">
            {s.steps.map((st, i) => (
              <Reveal as="li" key={i} className="relative grid grid-cols-[120px_1fr] gap-[40px] border-t border-line py-[30px] max-md:grid-cols-1 max-md:gap-[12px] max-md:py-[20px]">
                <span className="t-h4 text-accent">{String(i + 1).padStart(2, "0")}</span>
                <div className="flex flex-col gap-[12px]">
                  {st.tag && <p className="text-[14px] leading-[14px] text-accent uppercase">{st.tag}</p>}
                  <h3 className="t-h5 text-brand">{st.title}</h3>
                  {st.text && <p className="t-body max-w-[900px]">{st.text}</p>}
                  {st.meta && st.meta.length > 0 && (
                    <ul className="flex flex-wrap gap-[10px] pt-[6px]">
                      {st.meta.map((m) => (
                        <li key={m} className="rounded-[6px] bg-cream px-[12px] py-[8px] text-[14px] leading-[14px] font-medium text-brand">
                          {m}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            ))}
          </ol>
        </Shell>
      );
    case "list":
      return (
        <Shell>
          <Head s={s} />
          <Reveal>
            <Bullets items={s.items} columns={s.columns} numbered={s.numbered} />
          </Reveal>
        </Shell>
      );
    case "accordion":
      return (
        <Shell>
          <Head s={s} />
          <FaqList items={s.items} size="sm" initial={0} />
        </Shell>
      );
    case "table":
      return (
        <Shell>
          <Head s={s} />
          <Reveal className="hairline overflow-x-auto rounded-[10px] bg-white">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead className="bg-brand text-white">
                <tr>
                  {s.columns.map((c) => (
                    <th key={c} scope="col" className="px-[20px] py-[16px] text-[14px] leading-[18px] font-semibold uppercase">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {s.rows.map((r, i) => (
                  <tr key={i} className="border-t border-line even:bg-cream/40">
                    {r.map((c, j) => (
                      <td key={j} className={cx("px-[20px] py-[14px] text-[15px] leading-[22px]", j === 0 ? "font-medium text-brand" : "text-gray")}>
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </Shell>
      );
    case "docs":
      return (
        <Shell>
          <Head s={s} />
          <DocList docs={s.docs} filters={s.filters} />
        </Shell>
      );
    case "quote":
      return (
        <Shell>
          <Head s={s} />
          <Reveal className="flex justify-between gap-[60px] rounded-[10px] bg-cream p-[60px] max-xl:gap-[40px] max-xl:p-[40px] max-lg:flex-col max-md:p-[24px]">
            <figure className="flex flex-1 flex-col gap-[30px]">
              <span className="text-[96px] leading-[60px] font-semibold text-accent" aria-hidden>
                &ldquo;
              </span>
              <blockquote className="flex flex-col gap-[16px]">
                {s.quote.map((q, i) => (
                  <p key={i} className={i === 0 ? "text-[24px] leading-[36px] font-medium text-brand max-md:text-[19px] max-md:leading-[30px]" : "t-body"}>
                    {q}
                  </p>
                ))}
              </blockquote>
              <figcaption className="flex flex-col gap-[6px]">
                <span className="t-h5 text-brand">{s.name}</span>
                <span className="text-[14px] leading-[18px] text-brand uppercase opacity-70">{s.role}</span>
                {s.meta && <span className="t-body">{s.meta}</span>}
              </figcaption>
            </figure>
            {s.image && (
              <div className="relative aspect-[4/5] w-[380px] shrink-0 overflow-hidden rounded-[10px] max-lg:w-full max-lg:max-w-[420px]">
                <Img src={s.image.src} alt={s.image.alt} sizes="(max-width: 1199px) 420px, 380px" className="absolute inset-0 h-full w-full object-cover object-top" />
              </div>
            )}
          </Reveal>
        </Shell>
      );
    case "stats":
      return (
        <Shell>
          <Head s={s} />
          <dl className={colsCls(Math.min(s.items.length, 4))}>
            {s.items.map((it, i) => (
              <Reveal key={i} delay={i * 0.2} className="hairline flex flex-col-reverse gap-[12px] rounded-[10px] bg-white p-[30px] max-md:p-[20px]">
                <dt className="text-[14px] leading-[18px] text-brand uppercase">{it.label}</dt>
                <dd className="ffs-normal text-[56px] leading-[56px] font-semibold text-accent max-md:text-[42px] max-md:leading-[42px]">{it.value}</dd>
              </Reveal>
            ))}
          </dl>
        </Shell>
      );
    case "gallery":
      return (
        <Shell>
          <Head s={s} />
          <Gallery images={s.images} filters={s.filters} />
        </Shell>
      );
    case "people": {
      const faculty = await getCollection("faculty");
      const members = s.slugs.map((sl) => faculty.find((f) => f.slug === sl)).filter((m) => !!m);
      if (!members.length) return null;
      return (
        <Shell>
          <Head s={s} />
          <div className={colsCls(3)}>
            {members.map((m, i) => (
              <Reveal key={m.slug} delay={i * 0.2}>
                <TeamCard m={m} />
              </Reveal>
            ))}
          </div>
        </Shell>
      );
    }
    case "links":
      return (
        <Shell>
          <Head s={s} />
          <ul className={colsCls(3)}>
            {s.links.map((l, i) => (
              <Reveal as="li" key={l.href + i} delay={(i % 3) * 0.2}>
                <Link href={l.href} className="hairline card-shadow group flex h-full items-end justify-between gap-[20px] rounded-[10px] bg-white p-[30px] max-md:p-[20px]">
                  <span className="flex flex-col gap-[12px]">
                    {l.tag && <span className="text-[14px] leading-[14px] text-accent uppercase">{l.tag}</span>}
                    <span className="t-spring6 t-h5 text-brand transition-colors group-hover:text-accent">{l.label}</span>
                    {l.text && <span className="t-body">{l.text}</span>}
                  </span>
                  <span className="relative flex size-10 shrink-0 items-center justify-center rounded-[8px] bg-brand text-white transition-colors group-hover:bg-accent">
                    <ArrowRight />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Shell>
      );
    case "cta":
      return (
        <Shell>
          <Reveal className="flex items-center justify-between gap-[30px] rounded-[10px] bg-brand p-[60px] max-xl:p-[40px] max-md:flex-col max-md:items-start max-md:p-[24px]">
            <div className="flex max-w-[760px] flex-col gap-[14px]">
              {s.label && <SectionLabel light>{s.label}</SectionLabel>}
              {s.title && <h2 className="t-h3 text-white">{s.title}</h2>}
              {s.text && <p className="text-[16px] leading-[27.2px] text-white/80">{s.text}</p>}
            </div>
            <div className="flex flex-wrap gap-[12px]">
              {s.buttons.map((b, i) => (
                <ArrowButton key={b.href + b.label} href={b.href} label={b.label} variant={i ? "primary" : "light"} />
              ))}
            </div>
          </Reveal>
        </Shell>
      );
    case "callout":
      return (
        <Shell>
          <Reveal
            className={cx(
              "flex flex-col gap-[12px] rounded-[10px] p-[30px] max-md:p-[20px]",
              s.placeholder ? "border-2 border-dashed border-brand/30 bg-white" : "border-l-[4px] border-accent bg-cream",
            )}
          >
            {s.placeholder && (
              <span className="w-fit rounded-[6px] bg-brand px-[10px] py-[6px] text-[12px] leading-[12px] font-semibold text-white uppercase">Placeholder · to be confirmed with PMCI</span>
            )}
            {s.title && <h2 className="t-h5 text-brand">{s.title}</h2>}
            <Paras text={s.text} />
          </Reveal>
        </Shell>
      );
    case "committee":
      return (
        <Shell>
          <Head s={s} />
          <div className="grid gap-[20px] lg:grid-cols-2">
            <Reveal className="hairline flex flex-col gap-[20px] rounded-[10px] bg-white p-[30px] max-md:p-[20px]">
              <h3 className="t-h5 text-brand">Members</h3>
              <Bullets items={s.members} />
            </Reveal>
            <Reveal delay={0.2} className="hairline flex flex-col gap-[20px] rounded-[10px] bg-white p-[30px] max-md:p-[20px]">
              <h3 className="t-h5 text-brand">Terms of Reference</h3>
              <Bullets items={s.clauses} numbered />
            </Reveal>
          </div>
        </Shell>
      );
    case "form": {
      const site = await getSite();
      const f = site.forms[s.form];
      const inquiry = s.form === "inquiry" ? site.forms.inquiry : undefined;
      return (
        <section className="section-x bg-soft sec-py">
          <div className="container-x flex flex-col gap-[40px] max-md:gap-[24px]">
            <Head s={{ label: s.label, title: s.title ?? f.title, text: s.text }} />
            <Reveal delay={0.2}>
              <SiteForm fields={f.fields} submit={f.submit} steps={inquiry?.steps} consent={inquiry?.consent} />
            </Reveal>
          </div>
        </section>
      );
    }
    case "merit": {
      const site = await getSite();
      const m = site.forms.merit;
      return (
        <Shell>
          <Head s={{ title: s.title ?? m.title, label: s.label, text: s.text }} />
          <MeritCalculator parts={m.parts} obtained={m.obtained} totalLabel={m.totalLabel} button={m.button} result={m.result} />
        </Shell>
      );
    }
  }
}

/** Renders a generic content page: hero, then its sections. */
export function ContentPageView({ page, crumbs, before }: { page: ContentPage; crumbs: Crumb[]; before?: ReactNode }) {
  return (
    <>
      <PageHero title={page.title} label={page.label} text={page.text} images={page.images} buttons={page.buttons} crumbs={crumbs} />
      {before}
      <Sections sections={page.sections} />
    </>
  );
}

