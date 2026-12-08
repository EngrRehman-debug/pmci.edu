import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { getCollection, getSite, pageTitle, type Card, type ContentPage, type Image, type Link as LinkT, type Section } from "@/lib/content";
import { Counter, ParallaxReveal, PhotoSwap, Reveal, ScrollText, ZoomIn } from "./motion";
import { ArrowButton, Img, SectionLabel, Square, cx } from "./ui";
import { FacilityCard, PhotoCard, TeamCard, TextCard } from "./cards";
import { DocList, FaqList, Gallery, MeritCalculator, PillarSteps, SiteForm, StepsTrack } from "./interactive";
import { ArrowRight, Chevron } from "./icons";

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

function HomeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" />
    </svg>
  );
}

/** One-line trail: home icon, › separators; long labels end in "…" (full text on hover). */
export function Breadcrumbs({ items, center, light }: { items: Crumb[]; center?: boolean; light?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={cx("flex w-full max-w-full min-w-0", center && "justify-center")}>
      <ol className={cx("flex min-w-0 max-w-full flex-nowrap items-center gap-[8px] text-[12.5px] leading-[16px] font-semibold tracking-[0.3px] whitespace-nowrap uppercase", light ? "text-slate-200" : "text-brand")}>
        {items.map((c, i) => {
          const last = i === items.length - 1;
          const home = i === 0 && c.href === "/";
          // Phones: Home › … › parent, shown in full. The current page is the heading right below,
          // so it drops out, and the middle levels collapse into an ellipsis.
          const collapsed = !home && !last && i < items.length - 2;
          const hideOnPhone = collapsed || (last && items.length > 2);
          return (
            <Fragment key={c.href}>
            {collapsed && i === 1 && (
              <li className="flex shrink-0 items-center gap-[8px] md:hidden" aria-hidden>
                <Chevron className="size-[13px] shrink-0 -rotate-90 text-gold" />…
              </li>
            )}
            <li className={cx("flex min-w-0 items-center gap-[8px]", last ? "shrink" : home ? "shrink-0" : "max-w-[42%] shrink max-md:max-w-none", hideOnPhone && "max-md:hidden")}>
              {i > 0 && <Chevron className="size-[13px] shrink-0 -rotate-90 text-gold" aria-hidden />}
              {last ? (
                <span aria-current="page" title={c.label} className="truncate opacity-70">
                  {c.label}
                </span>
              ) : (
                <Link href={c.href} title={c.label} aria-label={home ? c.label : undefined} className="nav-link truncate">
                  {home ? <HomeIcon className="size-[15px]" /> : c.label}
                </Link>
              )}
            </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Page hero: 2 images → title + image pair, 1 → split, 0 → centered    */
/* ------------------------------------------------------------------ */
/** "PDF" / "DOCX" for a document on the live site, else null. */
const docType = (href: string) => (href.startsWith("https://pmci.edu.pk/assets/pdfs/") ? (href.match(/\.(pdf|docx?)$/i)?.[1].toUpperCase() ?? null) : null);

/**
 * A document in a hero: its name with the file type, "View" (PDFs open in the browser) and "Download" (saved as a file).
 */
function DocButton({ label, href, type }: { label: string; href: string; type: string }) {
  const name = label.replace(/^Download\s+/i, "").replace(/\s*\((PDF|DOCX?)\)$/i, "");
  return (
    <div className="flex h-[50px] items-center gap-[6px] rounded-[12px] border border-white/25 bg-white/[0.06] py-[5px] pr-[5px] pl-[14px] text-white backdrop-blur-[10px] max-sm:w-full">
      <span className="rounded-[6px] bg-white/15 px-[7px] py-[3px] text-[11px] leading-[14px] font-extrabold tracking-[0.6px]">{type}</span>
      <span className="flex-1 px-[6px] text-[14px] leading-[18px] font-extrabold tracking-[0.3px] whitespace-nowrap uppercase">{name}</span>
      {type === "PDF" && (
        <a href={href} target="_blank" rel="noopener noreferrer" className="flex h-[40px] items-center gap-[6px] rounded-[9px] px-[12px] text-[13px] font-bold transition-colors hover:bg-white/15">
          View
          <ArrowRight className="size-[12px] -rotate-45" />
        </a>
      )}
      <a href={`/api/file?u=${encodeURIComponent(href)}`} download className="flex h-[40px] items-center gap-[6px] rounded-[9px] bg-gold px-[12px] text-[13px] font-bold text-brand transition-colors hover:bg-gold-light">
        Download
        <ArrowRight className="size-[12px] rotate-90" />
      </a>
    </div>
  );
}

/** A document on a light background: file type, name and size, "View" (PDFs) and "Download". */
function FileCard({ label, href, size }: { label: string; href: string; size?: string }) {
  const type = docType(href) ?? "FILE";
  const name = label.replace(/^Download\s+/i, "").replace(/\s*\((PDF|DOCX?)\)$/i, "");
  return (
    <div className="flex flex-wrap items-center gap-x-[14px] gap-y-[12px] rounded-[16px] border border-brand/10 bg-white p-[14px] shadow-[0_14px_30px_-24px_rgba(12,35,64,0.4)]">
      {/* File icon: a page with a folded corner and its type, red for PDF and blue for Word */}
      <span className={cx("flex size-[52px] shrink-0 items-center justify-center rounded-[12px]", type === "PDF" ? "bg-red-50 text-red-600" : "bg-blue-50 text-blue-600")} aria-hidden>
        <svg viewBox="0 0 32 40" width={28} height={35} className="overflow-visible">
          <path d="M4 1h17l10 10v25a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3V4a3 3 0 0 1 3-3z" fill="white" stroke="currentColor" strokeWidth={1.6} />
          <path d="M21 1v7a3 3 0 0 0 3 3h7" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round" />
          <rect x={-1} y={20} width={type.length > 3 ? 30 : 24} height={12} rx={2.5} fill="currentColor" />
          <text x={type.length > 3 ? 14 : 11} y={29.2} textAnchor="middle" fontSize={8} fontWeight={800} fill="white" fontFamily="inherit">
            {type}
          </text>
        </svg>
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
        <span className="font-serif text-[18px] leading-[24px] font-bold text-brand">{name}</span>
        <span className="text-[13px] leading-[18px] text-gray">
          {type}
          {size && ` · ${size}`}
        </span>
      </div>
      <div className="flex items-center gap-[6px] max-sm:w-full">
        {type === "PDF" && (
          <a href={href} target="_blank" rel="noopener noreferrer" className="flex h-[40px] items-center justify-center gap-[6px] rounded-[10px] border border-brand/15 px-[14px] text-[13px] font-bold text-brand transition-colors hover:border-brand hover:bg-brand hover:text-white max-sm:flex-1">
            View
            <ArrowRight className="size-[12px] -rotate-45" />
          </a>
        )}
        <a href={`/api/file?u=${encodeURIComponent(href)}`} download className="flex h-[40px] items-center justify-center gap-[6px] rounded-[10px] bg-gold px-[14px] text-[13px] font-bold text-brand transition-colors hover:bg-gold-light max-sm:flex-1">
          Download
          <ArrowRight className="size-[12px] rotate-90" />
        </a>
      </div>
    </div>
  );
}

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
      {buttons.map((b, i) => {
        const type = docType(b.href);
        return type ? <DocButton key={b.href} label={b.label} href={b.href} type={type} /> : <ArrowButton key={b.href + b.label} href={b.href} label={b.label} variant={i ? "primary" : "accent"} />;
      })}
    </div>
  );
  if (images.length === 1) {
    const img = images[0];
    return (
      <section className="relative flex min-h-[620px] items-end overflow-hidden bg-deep section-x hero-pt pb-[72px] max-lg:min-h-[540px] max-md:min-h-[520px] max-md:pb-[44px]">
        <div className="hero-kenburns absolute inset-0">
          <Img src={img.src} alt={img.alt} eager sizes="100vw" className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,23,44,0.95)_0%,rgba(10,30,54,0.82)_40%,rgba(13,40,79,0.35)_100%)] max-md:bg-[linear-gradient(180deg,rgba(8,23,44,0.45)_0%,rgba(8,23,44,0.92)_60%)]" />
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[linear-gradient(90deg,#c59b27,transparent)]" />
        <Reveal delay={0.2} className="container-x relative flex flex-col gap-[26px] max-md:gap-[20px]">
          {crumbs && <Breadcrumbs items={crumbs} light />}
          <div className="flex max-w-[760px] flex-col gap-[16px]">
            {label && <SectionLabel light>{label}</SectionLabel>}
            <h1 className="t-h1-sm text-white">{title}</h1>
            {text && <p className="t-body max-w-[640px] !text-[17px] !leading-[28px] !text-slate-200">{text}</p>}
          </div>
          {btns}
        </Reveal>
      </section>
    );
  }
  return (
    <>
      <section className={cx("hero-band relative overflow-hidden section-x", images.length > 1 ? "hero-pt pb-[150px] max-lg:pb-[110px] max-md:pb-[80px]" : "pt-[230px] pb-[120px] max-lg:pt-[180px] max-lg:pb-[90px] max-md:pt-[160px] max-md:pb-[64px]")}>
        <Reveal delay={0.2} y={20} className="container-x relative mx-auto flex max-w-[1000px] flex-col items-center gap-[18px] text-center">
          {crumbs && <Breadcrumbs items={crumbs} center light />}
          {label && <SectionLabel light>{label}</SectionLabel>}
          <h1 className="t-h1-sm text-white">{title}</h1>
          {text && <p className="t-body max-w-[760px] !text-slate-300">{text}</p>}
          {btns}
        </Reveal>
      </section>
      {images.length > 1 && (
        <div className="relative z-[1] section-x mt-[-110px] half-pb max-lg:mt-[-80px] max-md:mt-[-56px]">
          <div className="container-x grid grid-cols-2 gap-[20px] max-md:gap-[12px]">
            {images.slice(0, 2).map((img, i) => (
              <Reveal key={img.src} delay={i ? 0.6 : 0.4} x={i ? 50 : -50} y={0} className="relative h-[420px] overflow-hidden rounded-[22px] shadow-[0_24px_48px_-20px_rgba(12,35,64,0.45)] max-lg:aspect-[640/440] max-lg:h-auto">
                <Img src={img.src} alt={img.alt} eager className="absolute inset-0 h-full w-full object-cover" />
              </Reveal>
            ))}
          </div>
        </div>
      )}
    </>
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
function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" width={16} height={16} className="mt-[5px] shrink-0 text-gold" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4.5 10.5l3.5 3.5 7.5-8" />
    </svg>
  );
}

/**
 * Content card. Framer-style hover: lifts, border warms to gold, a gold rule draws across the top,
 * the image zooms and the arrow slides in.
 */
function InfoCard({ c, media, small, index, wide }: { c: Card; media?: boolean; small?: boolean; index?: number; wide?: boolean }) {
  const hasImg = media && c.image;
  const chips = c.items && c.items.length > 0 && c.items.every((it) => it.length <= 42);
  // Title + text only: a tall card with the title on top and the text settled at the bottom
  const plain = !hasImg && !c.tag && !c.items?.length && !c.links?.length && !c.href && !c.footer;
  if (plain) return <TextCard title={c.title} text={c.text} />;
  if (hasImg && wide) {
    // Wide photo card (programs on a school page): photo inset in the card, then label, title, text, highlights and a button
    const inner = (
      <>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[16px] max-md:aspect-[16/10] max-md:rounded-[12px]">
          <Img src={c.image!.src} alt={c.image!.alt} sizes="(max-width: 767px) 100vw, 620px" className="card-zoom absolute inset-0 h-full w-full object-cover" />
        </div>
        <div className="flex flex-col gap-[18px] py-[24px] pr-[28px] max-xl:py-[12px] max-xl:pr-[12px] max-md:gap-[14px] max-md:p-[10px_8px_14px]">
          {c.tag && <p className="text-[13px] font-extrabold tracking-[1.4px] text-royal uppercase">{c.tag}</p>}
          <h3 className="t-h3 text-brand">{c.title}</h3>
          {c.text && <p className="t-body">{c.text}</p>}
          {c.items && c.items.length > 0 && (
            <ul className="flex flex-col gap-[10px]">
              {c.items.map((it, i) => (
                <li key={i} className="flex gap-[10px]">
                  <CheckIcon />
                  <span className="t-body flex-1 !text-[15px] !leading-[25px]">{it}</span>
                </li>
              ))}
            </ul>
          )}
          {c.href && (
            <div className="pt-[8px]">
              <ArrowButton span label="Learn more" variant="accent" />
            </div>
          )}
        </div>
      </>
    );
    const wcls = "btn-host group hairline card-shadow grid items-center gap-[44px] rounded-[22px] bg-white p-[16px] md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] max-xl:gap-[28px] max-md:gap-[8px] max-md:p-[12px]";
    return c.href ? (
      <Link href={c.href} className={wcls}>
        {inner}
      </Link>
    ) : (
      <div className={wcls}>{inner}</div>
    );
  }
  const body = (
    <>
      {hasImg && (
        <div className={cx("relative overflow-hidden", wide ? "aspect-[4/3] md:aspect-auto md:w-[46%] md:shrink-0" : "aspect-[16/10] w-full")}>
          <Img src={c.image!.src} alt={c.image!.alt} sizes={wide ? "(max-width: 767px) 100vw, 600px" : "(max-width: 767px) 100vw, 440px"} className="card-zoom absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(8,23,44,0.45))]" />
          {c.tag && (
            <span className="absolute bottom-[14px] left-[16px] rounded-[8px] bg-white/95 px-[12px] py-[5px] text-[11px] leading-[14px] font-extrabold tracking-[0.8px] text-brand uppercase shadow-sm">
              {c.tag}
            </span>
          )}
        </div>
      )}
      <div className={cx("relative flex flex-1 flex-col gap-[14px]", hasImg ? "p-[26px] max-md:p-[20px]" : "")}>
        {!hasImg && (
          <div className="flex items-start justify-between gap-[12px]">
            {index != null ? (
              <span className="flex size-[46px] shrink-0 items-center justify-center rounded-[14px] bg-cream font-serif text-[16px] font-black text-royal transition-colors duration-500 group-hover:bg-brand group-hover:text-gold-light">
                {String(index + 1).padStart(2, "0")}
              </span>
            ) : (
              <span />
            )}
            {c.tag && <p className="pt-[4px] text-right text-[11.5px] leading-[15px] font-extrabold tracking-[0.8px] text-accent uppercase">{c.tag}</p>}
          </div>
        )}
        <h3 className={cx("t-spring6 font-serif text-brand transition-colors", small ? "text-[18px] leading-[26px] font-bold" : "text-[20px] leading-[28px] font-bold max-md:text-[18px]", c.href && "group-hover:text-royal")}>{c.title}</h3>
        {c.text && <p className="t-body !text-[15px] !leading-[25px]">{c.text}</p>}
        {c.items && c.items.length > 0 &&
          (chips ? (
            <ul className="flex flex-wrap gap-[8px] pt-[2px]">
              {c.items.map((it, i) => (
                <li key={i} className="rounded-[8px] border border-line bg-soft px-[12px] py-[6px] text-[13px] leading-[16px] font-medium text-brand transition-colors duration-300 group-hover:border-gold/40">
                  {it}
                </li>
              ))}
            </ul>
          ) : (
            <ul className="flex flex-col gap-[8px]">
              {c.items.map((it, i) => (
                <li key={i} className="flex gap-[10px]">
                  <CheckIcon />
                  <span className="t-body flex-1 !text-[15px] !leading-[25px]">{it}</span>
                </li>
              ))}
            </ul>
          ))}
        {c.links && c.links.length > 0 && (
          <ul className="flex flex-col divide-y divide-line">
            {c.links.map((l, i) => (
              <li key={i} className="flex flex-col gap-[2px] py-[8px] first:pt-0 last:pb-0">
                {l.href ? (
                  <a href={l.href} className="text-[15px] leading-[22px] font-semibold text-brand hover:text-royal">
                    {l.label}
                  </a>
                ) : (
                  <span className="text-[15px] leading-[22px] font-semibold text-brand">{l.label}</span>
                )}
                {l.meta && <span className="text-[14px] leading-[20px] text-gray">{l.meta}</span>}
              </li>
            ))}
          </ul>
        )}
        {(c.footer || c.href) && (
          <div className="mt-auto flex items-center justify-between gap-[12px] pt-[14px]">
            {c.footer ? <p className="text-[13px] leading-[18px] font-bold tracking-[0.3px] text-brand uppercase">{c.footer}</p> : <span className="text-[13px] font-bold text-royal">Learn more</span>}
            {c.href && (
              <span className="flex size-[34px] shrink-0 items-center justify-center rounded-full bg-cream text-royal transition-all duration-500 ease-[var(--spring)] group-hover:translate-x-[3px] group-hover:bg-gold group-hover:text-brand">
                <ArrowRight className="size-[14px]" />
              </span>
            )}
          </div>
        )}
      </div>
    </>
  );
  const cls = cx(
    "group relative flex h-full overflow-hidden rounded-[22px] border border-line bg-white transition-[transform,box-shadow,border-color] duration-500 ease-[var(--spring)]",
    "hover:-translate-y-[6px] hover:border-gold/50 hover:shadow-[0_28px_50px_-24px_rgba(12,35,64,0.35)]",
    hasImg ? (wide ? "flex-col md:flex-row" : "flex-col") : "flex-col p-[28px] max-xl:p-[24px] max-md:p-[20px]",
  );
  return c.href ? (
    <Link href={c.href} className={cls}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

/** Affiliation / accreditation card: official logo (or monogram) on a navy disc */
/** Affiliation card: logo tile + acronym + full name. `featured` is the wide navy card (first item). */
function LogoCard({ c, featured }: { c: Card; featured?: boolean }) {
  const logo = (size: number) =>
    c.logo ? (
      <Img src={c.logo} alt={`${c.title} logo`} sizes={`${size}px`} className="size-full object-contain p-[10px]" />
    ) : (
      <span className="flex size-full items-center justify-center font-serif text-[22px] font-black tracking-[-0.5px] text-brand">{c.title}</span>
    );
  if (featured)
    return (
      <div className="group relative flex h-full items-center gap-[32px] overflow-hidden rounded-[22px] bg-[linear-gradient(120deg,#0a1e36,#0d284f_60%,#143258)] p-[36px] text-white max-md:flex-col max-md:items-start max-md:gap-[20px] max-md:p-[24px]">
        <span className="absolute -top-[80px] -right-[80px] size-[260px] rounded-full border-[28px] border-white/[0.04]" aria-hidden />
        <span className="relative flex size-[128px] shrink-0 items-center justify-center overflow-hidden rounded-[24px] bg-white shadow-[0_18px_40px_-18px_rgba(0,0,0,0.6)] transition-transform duration-700 ease-[var(--spring)] group-hover:scale-[1.04] max-md:size-[96px]">
          {logo(128)}
        </span>
        <div className="relative flex flex-col gap-[10px]">
          <span className="w-fit rounded-[6px] bg-gold px-[12px] py-[4px] text-[12px] font-extrabold tracking-[1px] text-brand uppercase">{c.title}</span>
          {c.text && <h3 className="font-serif text-[28px] leading-[36px] font-bold max-md:text-[21px] max-md:leading-[29px]">{c.text}</h3>}
        </div>
      </div>
    );
  return (
    <div className="group flex h-full items-center gap-[22px] rounded-[20px] border border-line bg-white p-[22px] transition-[transform,box-shadow,border-color] duration-500 ease-[var(--spring)] hover:-translate-y-[4px] hover:border-gold/60 hover:shadow-[0_24px_44px_-26px_rgba(12,35,64,0.45)] max-md:gap-[16px] max-md:p-[18px]">
      <span className="flex size-[92px] shrink-0 items-center justify-center overflow-hidden rounded-[18px] border border-line bg-soft transition-colors duration-500 group-hover:bg-white max-md:size-[76px]">{logo(92)}</span>
      <div className="flex min-w-0 flex-col gap-[6px]">
        <h3 className="font-serif text-[22px] leading-[28px] font-black text-brand">{c.title}</h3>
        {c.text && <p className="text-[15px] leading-[22px] text-gray">{c.text}</p>}
        <span className="mt-[4px] h-[3px] w-[32px] rounded-full bg-gold transition-[width] duration-500 group-hover:w-[64px]" aria-hidden />
      </div>
    </div>
  );
}

/** "500+" / "98.4%" / "3,500+" count up; anything else (e.g. "24/7") shows as written. */
function StatValue({ v, delay }: { v: string; delay?: number }) {
  const m = String(v).match(/^([\d,]+(?:\.(\d+))?)(.*)$/);
  if (!m || m[3].startsWith("/")) return <>{v}</>;
  return <Counter value={Number(m[1].replace(/,/g, ""))} decimals={m[2]?.length ?? 0} suffix={m[3]} delay={delay} />;
}

const colsCls = (n = 3) =>
  cx("grid gap-[20px]", n >= 2 && "md:grid-cols-2", n >= 3 && "xl:grid-cols-3", n >= 4 && "xl:grid-cols-4");

/* ------------------------------------------------------------------ */
/* Renderer                                                              */
/* ------------------------------------------------------------------ */
export async function Sections({ sections }: { sections: Section[] }) {
  // A last section with its own tint already has its bottom room; extra padding would leave a white strip above the footer
  const last = sections.at(-1);
  const tintedEnd = last != null && "tone" in last && last.tone === "cream";
  return (
    <div className={cx(!tintedEnd && "sec-pb")}>
      {sections.map((s, i) =>
        // Sections with an id are menu targets (e.g. /admissions#process); the margin clears the fixed header
        s.id ? (
          <div key={i} id={s.id} className="scroll-mt-[100px]">
            <SectionView s={s} />
          </div>
        ) : (
          <SectionView key={i} s={s} />
        ),
      )}
    </div>
  );
}

async function SectionView({ s }: { s: Section }) {
  switch (s.type) {
    case "intro": {
      if (s.lead) {
        // One statement read out on scroll, like the home page's About
        const first = Array.isArray(s.text) ? s.text[0] : s.text;
        return (
          <Shell>
            <Reveal className="flex flex-col gap-[20px]">
              {s.label && <SectionLabel>{s.label}</SectionLabel>}
              {first && <ScrollText text={first} as="p" className="t-h2 max-w-[1100px] text-brand" />}
            </Reveal>
          </Shell>
        );
      }
      const hasImage = !!s.image;
      return (
        <Shell>
          <div className={cx(hasImage ? "grid items-center gap-[64px] lg:grid-cols-2 max-xl:gap-[44px] max-lg:gap-[32px]" : "flex")}>
            <Reveal className={cx("flex flex-col gap-[20px]", hasImage ? (s.reverse ? "lg:order-2" : "") : "max-w-[900px]")}>
              {s.label && <SectionLabel>{s.label}</SectionLabel>}
              {s.title && <h2 className="t-h2 text-brand">{s.title}</h2>}
              {!s.label && !s.title && hasImage ? (
                // No heading: lead with the first paragraph, set larger beside a gold rule
                (() => {
                  const list = s.text == null ? [] : Array.isArray(s.text) ? s.text : [s.text];
                  return (
                    <>
                      {list[0] && <p className="border-l-[3px] border-gold pl-[20px] font-serif text-[22px] leading-[36px] font-bold text-brand max-md:text-[18px] max-md:leading-[30px]">{list[0]}</p>}
                      {list.slice(1).map((t, i) => (
                        <p key={i} className="t-body">
                          {t}
                        </p>
                      ))}
                    </>
                  );
                })()
              ) : (
                <Paras text={s.text} />
              )}
              {s.items && <Bullets items={s.items} />}
              {s.more && (
                <div className="pt-[10px]">
                  <ArrowButton href={s.more.href} label={s.more.label} />
                </div>
              )}
            </Reveal>
            {s.image && (
              <Reveal delay={0.2} className={cx("relative", s.reverse && "lg:order-1")}>
                <span className="absolute -right-[14px] -bottom-[14px] h-[70%] w-[70%] rounded-[22px] border-2 border-gold/50 max-md:hidden" aria-hidden />
                <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-cream shadow-[0_30px_60px_-30px_rgba(12,35,64,0.5)]">
                  <ZoomIn className="absolute inset-0">
                    <Img src={s.image.src} alt={s.image.alt} sizes="(max-width: 1023px) 100vw, 50vw" className="absolute inset-0 h-full w-full object-cover" />
                  </ZoomIn>
                </div>
              </Reveal>
            )}
          </div>
          {s.cards && s.cards.length > 0 && (
            <div className={colsCls(Math.min(s.cards.length, 3))}>
              {s.cards.map((c, i) => (
                <Reveal key={i} delay={(i % 3) * 0.12} y={40}>
                  <InfoCard c={c} small index={i} />
                </Reveal>
              ))}
            </div>
          )}
        </Shell>
      );
    }
    case "cards":
      if (s.variant === "text")
        // Title + text cards in one level row (top and bottom aligned), each rising in after the previous
        return (
          <Shell tone={s.tone}>
            <Head s={s} />
            <div className="grid grid-cols-3 gap-[20px] max-lg:grid-cols-1 max-md:gap-[16px]">
              {s.cards.map((c, i) => (
                <Reveal key={i} y={60} threshold={0.3} transition={{ duration: 0.9, delay: 0.1 + i * 0.25, ease: [0.22, 1, 0.36, 1] }} className="h-full">
                  <TextCard title={c.title} text={c.text} />
                </Reveal>
              ))}
            </div>
          </Shell>
        );
      if (s.variant === "logos")
        return (
          <Shell tone={s.tone}>
            <Head s={s} />
            <div className="grid gap-[20px] md:grid-cols-2">
              {s.cards.map((c, i) => (
                <Reveal key={i} delay={i * 0.1} y={40} className={cx("h-full", i === 0 && "md:col-span-2")}>
                  <LogoCard c={c} featured={i === 0} />
                </Reveal>
              ))}
            </div>
          </Shell>
        );
      return (
        <Shell tone={s.tone}>
          {/* The section's own link sits on the heading's line (below it on phones), so it reads as part of this section */}
          {s.more && (s.title || s.label) ? (
            <div className="flex items-end justify-between gap-[32px] max-md:flex-col max-md:items-start max-md:gap-[20px]">
              <Head s={s} />
              <Reveal delay={0.15} className="shrink-0">
                <ArrowButton href={s.more.href} label={s.more.label} />
              </Reveal>
            </div>
          ) : (
            <Head s={s} />
          )}
          {s.variant === "facility" ? (
            // Facilities: the home page's facility card (square photo with its badge, title below), same spacing
            <div className="grid w-full grid-cols-3 gap-x-[50px] gap-y-[60px] max-xl:grid-cols-2 max-xl:gap-[40px] max-md:grid-cols-1 max-md:gap-[32px]">
              {s.cards.map((c, i) => (
                <Reveal key={i} delay={(i % 3) * 0.3}>
                  <FacilityCard f={{ title: c.title, badge: c.tag, image: c.image?.src ?? "", href: c.href ?? "#" }} />
                </Reveal>
              ))}
            </div>
          ) : (
          <div className={colsCls(s.columns ?? Math.min(s.cards.length, 3))}>
            {s.cards.map((c, i) => (
              // One after another: each card rises in once the previous one is on its way
              <Reveal key={i} y={60} threshold={0.3} transition={{ duration: 0.85, delay: 0.1 + (i % 3) * 0.3, ease: [0.22, 1, 0.36, 1] }} className="h-full">
                {s.variant === "logos" ? <LogoCard c={c} /> : s.variant === "photo" && c.image && c.href ? <PhotoCard href={c.href} image={c.image} title={c.title} meta={c.tag} text={c.text} linkLabel={c.footer ?? "Learn more"} /> : <InfoCard c={c} media={s.media} small={s.small} wide={s.media && (s.columns ?? 3) === 1} />}
              </Reveal>
            ))}
          </div>
          )}
          {s.more && !s.title && !s.label && (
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
          <StepsTrack steps={s.steps} />
        </Shell>
      );
    case "program":
      return <ProgramView s={s} />;
    case "list":
      if (s.variant === "checklist") {
        // Documents to bring: heading held on the left, each document a white tile on cream (sorted under headings
        // when the section has groups)
        const tiles = (items: string[]) => (
          <ul className="grid gap-[12px] md:grid-cols-2">
            {items.map((it, i) => (
              <Reveal as="li" key={it} delay={(i % 2) * 0.08} className="h-full">
                <div className="flex h-full items-start gap-[14px] rounded-[16px] bg-white p-[18px] shadow-[0_14px_30px_-24px_rgba(12,35,64,0.4)]">
                  <span className="flex size-[40px] shrink-0 items-center justify-center rounded-[10px] bg-cream text-royal" aria-hidden>
                    <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
                      <path d="M14 3v5h5M9 14l2 2 4-4" />
                    </svg>
                  </span>
                  <span className="flex-1 pt-[9px] text-[15px] leading-[23px] font-medium text-brand">{it}</span>
                </div>
              </Reveal>
            ))}
          </ul>
        );
        return (
          <section className="section-x bg-cream sec-py">
            <div className="container-x grid items-start gap-[64px] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] max-xl:gap-[44px] max-md:gap-[28px]">
              <Reveal className="flex flex-col gap-[16px] lg:sticky lg:top-[130px]">
                {s.label && <SectionLabel>{s.label}</SectionLabel>}
                {s.title && <h2 className="t-h2 text-brand">{s.title}</h2>}
                {s.text && <p className="t-body">{s.text}</p>}
                {s.files && s.files.length > 0 && (
                  <div className="mt-[8px] flex flex-col gap-[12px]">
                    {s.files.map((f) => (
                      <FileCard key={f.href} {...f} />
                    ))}
                  </div>
                )}
              </Reveal>
              {s.groups && s.groups.length > 0 ? (
                <div className="flex flex-col gap-[36px] max-md:gap-[28px]">
                  {s.groups.map((g) => (
                    <div key={g.title} className="flex flex-col gap-[14px]">
                      <Reveal className="flex items-center justify-between gap-[12px]">
                        <h3 className="font-serif text-[22px] leading-[30px] font-bold text-brand max-md:text-[19px] max-md:leading-[26px]">{g.title}</h3>
                        <span className="rounded-[8px] bg-white px-[10px] py-[6px] text-[13px] leading-[14px] font-semibold text-royal">{g.items.length}</span>
                      </Reveal>
                      {tiles(g.items)}
                    </div>
                  ))}
                </div>
              ) : (
                tiles(s.items)
              )}
            </div>
          </section>
        );
      }
      return (
        <Shell>
          <Head s={s} />
          <Reveal>
            <Bullets items={s.items} columns={s.columns} numbered={s.numbered} />
          </Reveal>
        </Shell>
      );
    case "accordion":
      if (s.help)
        // Program FAQs: heading with a helpline card under it, held together on the left; the questions as boxed rows
        // on the right (phones: heading, questions, then the helpline card)
        return (
          <section className="section-x sec-py">
            <div className="container-x grid items-start gap-x-[64px] gap-y-[28px] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] max-xl:gap-x-[44px]">
              <Reveal delay={0.15} className="max-lg:order-2 lg:col-start-2 lg:row-start-1">
                <FaqList items={s.items} size="sm" initial={0} boxed />
              </Reveal>
              {/* one sticky column on laptop+; on phones its two parts fall either side of the questions */}
              <div className="contents lg:sticky lg:top-[130px] lg:col-start-1 lg:row-start-1 lg:flex lg:flex-col lg:gap-[28px]">
              <Reveal className="flex flex-col gap-[16px] max-lg:order-1">
                {s.label && <SectionLabel>{s.label}</SectionLabel>}
                {s.title && <h2 className="t-h2 text-brand">{s.title}</h2>}
              </Reveal>
              <Reveal className="max-lg:order-3">
                <div className="flex flex-col gap-[18px] rounded-[22px] bg-brand p-[28px] text-white max-md:p-[22px]">
                  <p className="text-[13px] leading-[16px] font-extrabold tracking-[1.2px] text-gold-light uppercase">{s.help.title}</p>
                  <ul className="flex flex-col gap-[10px]">
                    {s.help.phones.map((p) => (
                      <li key={p.label}>
                        <a href={`tel:${p.value.replace(/[^\d+]/g, "")}`} className="flex items-center justify-between gap-[12px] rounded-[12px] bg-white/[0.06] px-[16px] py-[12px] transition-colors hover:bg-white/[0.12]">
                          <span className="text-[14px] text-slate-300">{p.label}</span>
                          <span className="font-serif text-[17px] font-bold">{p.value}</span>
                        </a>
                      </li>
                    ))}
                    {s.help.email && (
                      <li>
                        <a href={`mailto:${s.help.email.value}`} className="flex items-center justify-between gap-[12px] rounded-[12px] bg-white/[0.06] px-[16px] py-[12px] transition-colors hover:bg-white/[0.12]">
                          <span className="text-[14px] text-slate-300">{s.help.email.label}</span>
                          <span className="truncate text-[15px] font-semibold">{s.help.email.value}</span>
                        </a>
                      </li>
                    )}
                  </ul>
                  <Link
                    href={s.help.apply.href}
                    className="group flex items-center justify-between gap-[12px] rounded-[14px] bg-gold py-[10px] pr-[10px] pl-[20px] text-[14px] leading-[18px] font-extrabold tracking-[0.4px] text-brand uppercase transition-colors hover:bg-gold-light"
                  >
                    {s.help.apply.label}
                    <span className="flex size-[40px] shrink-0 items-center justify-center rounded-[10px] bg-brand text-gold-light">
                      <ArrowRight className="size-[16px] transition-transform duration-300 group-hover:translate-x-[3px]" />
                    </span>
                  </Link>
                </div>
              </Reveal>
              </div>
            </div>
          </section>
        );
      return (
        <Shell>
          <Head s={s} />
          <FaqList items={s.items} size="sm" initial={0} />
        </Shell>
      );
    case "table":
      if (s.variant === "rows")
        // Program rows: name, requirement and seats on one line per program (stacked on phones), the note above
        return (
          <Shell>
            {s.more ? (
              <div className="flex items-end justify-between gap-[32px] max-md:flex-col max-md:items-start max-md:gap-[20px]">
                <Head s={{ label: s.label, title: s.title }} />
                <Reveal delay={0.15} className="shrink-0">
                  <ArrowButton href={s.more.href} label={s.more.label} />
                </Reveal>
              </div>
            ) : (
              <Head s={{ label: s.label, title: s.title }} />
            )}
            {s.text && (
              <Reveal className="flex items-center gap-[14px] rounded-[14px] border border-gold/40 bg-gold/10 px-[18px] py-[14px]">
                <span className="flex size-[30px] shrink-0 items-center justify-center rounded-[8px] bg-gold font-serif text-[16px] font-black text-brand" aria-hidden>
                  i
                </span>
                <p className="text-[15px] leading-[23px] font-semibold text-brand">{s.text}</p>
              </Reveal>
            )}
            <div className="flex flex-col gap-[10px]">
              <div className="hidden grid-cols-[minmax(0,1.1fr)_minmax(0,1.6fr)_180px] gap-x-[32px] px-[26px] pb-[4px] md:grid">
                {s.columns.map((c, j) => (
                  <span key={c} className={cx("text-[12px] leading-[15px] font-extrabold tracking-[1px] text-gray uppercase", j === s.columns.length - 1 && "text-right")}>
                    {c}
                  </span>
                ))}
              </div>
              {s.rows.map((r, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <div className="grid items-center gap-x-[32px] gap-y-[10px] rounded-[16px] border border-line bg-white px-[26px] py-[20px] transition-[border-color,box-shadow] duration-300 hover:border-brand/40 hover:shadow-[0_18px_36px_-26px_rgba(12,35,64,0.45)] md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.6fr)_180px] max-md:px-[18px] max-md:py-[16px]">
                    <span className="font-serif text-[17px] leading-[24px] font-bold text-brand">{r[0]}</span>
                    <span className="text-[15px] leading-[24px] text-gray">{r[1]}</span>
                    {r[2] && <span className="justify-self-start rounded-[8px] bg-cream px-[12px] py-[6px] text-[14px] leading-[18px] font-semibold whitespace-nowrap text-brand md:justify-self-end">{r[2]}</span>}
                  </div>
                </Reveal>
              ))}
            </div>
          </Shell>
        );
      return (
        <Shell>
          <Head s={s} />
          <Reveal className="hairline overflow-x-auto rounded-[18px] bg-white">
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
      if (s.variant === "statement") {
        // Mission / vision: a campus photo (wipes open, slow parallax) held in place on laptop+ while the statement,
        // read out letter by letter, and then its pillars (one open at a time, each with its own photo) scroll past.
        // `reverse` = the dark half.
        const dark = s.reverse;
        return (
          <section className={cx("section-x sec-py", dark && "bg-brand")}>
            <div
              className={cx(
                "container-x grid items-start gap-[80px] max-xl:gap-[48px] max-lg:grid-cols-1 max-lg:gap-[36px]",
                dark ? "lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.85fr)]" : "lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)]",
              )}
            >
              {s.image && (
                <ParallaxReveal
                  className={cx(
                    "rounded-[22px] lg:sticky lg:top-[130px] lg:h-[min(620px,calc(100vh-170px))] max-lg:aspect-[16/10] max-md:aspect-[4/3] max-md:rounded-[16px]",
                    dark && "lg:order-2",
                  )}
                >
                  <PhotoSwap
                    group={s.name}
                    slides={[s.image, ...(s.pillars?.cards.map((c) => c.image ?? s.image) ?? [])].map((im, i) =>
                      im ? <Img key={i} src={im.src} alt={im.alt} sizes="(max-width: 1023px) 100vw, 480px" className="h-full w-full object-cover" /> : null,
                    )}
                  />
                </ParallaxReveal>
              )}
              <div className="flex flex-col gap-[22px] max-md:gap-[16px]">
                <Reveal>
                  <p className={cx("text-[13px] font-extrabold tracking-[1.4px] uppercase", dark ? "text-gold-light" : "text-royal")}>{s.label}</p>
                </Reveal>
                <Reveal delay={0.1}>
                  <h2 className={cx("t-h2", dark ? "text-white" : "text-brand")}>{s.name}</h2>
                </Reveal>
                {s.quote.map((q, i) => (
                  <ScrollText
                    key={i}
                    as="p"
                    text={q}
                    startAt={85}
                    endAt={55}
                    startOpacity={dark ? 0.2 : 0.14}
                    className={cx(
                      "mt-[10px] font-serif text-[28px] leading-[44px] font-semibold tracking-[-0.3px] max-xl:text-[24px] max-xl:leading-[38px] max-md:mt-[4px] max-md:text-[19px] max-md:leading-[30px]",
                      dark ? "text-white" : "text-brand",
                    )}
                  />
                ))}
                <Reveal delay={0.2}>
                  <p className={cx("text-[13px] font-bold tracking-[0.6px] uppercase", dark ? "text-white/60" : "text-gray")}>{s.role}</p>
                </Reveal>
                {s.pillars && <PillarSteps group={s.name} title={s.pillars.title} items={s.pillars.cards} dark={dark} />}
              </div>
            </div>
          </section>
        );
      }
      return (
        <Shell>
          <Head s={s} />
          <Reveal className={cx("grid items-start gap-[56px] rounded-[28px] bg-cream p-[48px] max-xl:gap-[36px] max-xl:p-[36px] max-lg:grid-cols-1 max-md:p-[20px]", s.image && "lg:grid-cols-[420px_minmax(0,1fr)]")}>
            {s.image && (
              <div className="relative max-lg:mx-auto max-lg:w-full max-lg:max-w-[460px]">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[22px] bg-white shadow-[0_30px_60px_-28px_rgba(12,35,64,0.55)]">
                  <ZoomIn className="absolute inset-0">
                    <Img src={s.image.src} alt={s.image.alt} sizes="(max-width: 1023px) 460px, 420px" className="absolute inset-0 h-full w-full object-cover object-top" />
                  </ZoomIn>
                  <div className="absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-deep/90 via-deep/40 to-transparent" aria-hidden />
                  <div className="absolute inset-x-[20px] bottom-[20px] flex flex-col gap-[3px] border-l-[3px] border-gold pl-[14px]">
                    <span className="font-serif text-[20px] leading-[26px] font-bold text-white">{s.name}</span>
                    <span className="text-[13px] leading-[18px] text-white/80">{s.role}</span>
                  </div>
                </div>
              </div>
            )}
            <figure className="flex flex-col gap-[24px]">
              <span className="flex size-[52px] items-center justify-center rounded-[14px] bg-gold pt-[14px] font-serif text-[44px] leading-none font-black text-brand" aria-hidden>
                &ldquo;
              </span>
              <blockquote className="flex flex-col gap-[16px]">
                {s.quote.map((q, i) => (
                  <p key={i} className={i === 0 ? "font-serif text-[22px] leading-[36px] font-bold text-brand max-md:text-[18px] max-md:leading-[30px]" : "t-body"}>
                    {q}
                  </p>
                ))}
              </blockquote>
              <figcaption className="flex flex-col gap-[6px] border-l-[3px] border-gold pl-[16px]">
                <span className="t-h5 text-brand">{s.name}</span>
                <span className="text-[13px] leading-[18px] font-bold tracking-[0.5px] text-royal uppercase">{s.role}</span>
                {s.meta && <span className="t-body">{s.meta}</span>}
              </figcaption>
            </figure>
          </Reveal>
        </Shell>
      );
    case "stats":
      return (
        <Shell>
          <Head s={s} />
          <dl className={colsCls(Math.min(s.items.length, 4))}>
            {s.items.map((it, i) => (
              <Reveal
                key={i}
                delay={i * 0.12}
                className={cx(
                  "group relative flex min-h-[210px] flex-col-reverse justify-between",
                  // Desktop: every other card flips (label on top, number below); phones always number first
                  "overflow-hidden rounded-[22px] border border-line bg-white p-[30px] shadow-[0_18px_40px_-30px_rgba(12,35,64,0.45)] transition-[translate,box-shadow,border-color] duration-500 ease-[var(--spring)] hover:-translate-y-[4px] hover:border-gold/50 hover:shadow-[0_24px_48px_-28px_rgba(12,35,64,0.5)] max-md:min-h-[170px] max-md:p-[24px]",
                  i % 2 === 1 && "md:flex-col",
                )}
              >
                <dt className="text-[16px] leading-[22px] font-bold tracking-[0.8px] text-gray uppercase max-md:text-[14.5px] max-md:leading-[20px]">{it.label}</dt>
                <dd className="ffs-normal font-serif text-[56px] leading-[60px] font-black text-brand max-md:text-[42px] max-md:leading-[48px]">
                  <StatValue v={it.value} delay={i * 0.12} />
                </dd>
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
      // Plain "go next" links (no heading, no descriptions): a compact stacked list on the right
      if (!s.title && !s.label && s.links.length <= 6 && s.links.every((l) => !l.text && !l.tag)) {
        const site = await getSite();
        return (
          <Shell>
            <div className="grid grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] items-stretch gap-[48px] max-lg:grid-cols-1 max-lg:gap-[32px]">
              {/* College summary fills the left side, as tall as the list */}
              <Reveal className="relative flex h-full flex-col justify-center gap-[18px] overflow-hidden rounded-[22px] bg-[linear-gradient(150deg,#0d284f,#0a1e36)] p-[40px] text-white max-md:p-[26px]">
                <span className="pointer-events-none absolute -right-[70px] -bottom-[90px] size-[260px] rounded-full bg-[radial-gradient(circle,rgba(197,155,39,0.18),transparent_65%)]" aria-hidden />
                <div className="relative flex items-center gap-[14px]">
                  <Img src={site.logos.crest} alt={site.logos.alt} sizes="56px" className="size-[56px] shrink-0 rounded-full bg-white object-contain" />
                  <div className="flex flex-col">
                    <span className="font-serif text-[22px] leading-[26px] font-black uppercase max-md:text-[18px] max-md:leading-[23px]">{site.name}</span>
                    <span className="text-[13px] leading-[18px] font-semibold text-gold-light">{site.shortName} · Project of PIHS</span>
                  </div>
                </div>
                <p className="relative max-w-[560px] text-[16px] leading-[27px] text-slate-300">{site.about}</p>
                <div className="relative flex flex-wrap gap-[12px] pt-[4px]">
                  <ArrowButton href={site.nav.cta.href} label={site.nav.cta.label} variant="accent" />
                  {s.more && <ArrowButton href={s.more.href} label={s.more.label} variant="light" />}
                </div>
              </Reveal>
              <nav aria-label="Read more" className="w-full">
                <p className="mb-[12px] text-[12px] font-extrabold tracking-[1.2px] text-gray uppercase">Read more about</p>
                <ul className="flex flex-col gap-[10px]">
                  {s.links.map((l, i) => (
                    <Reveal as="li" key={l.href + i} delay={i * 0.1} x={24} y={0}>
                      <Link
                        href={l.href}
                        className="group flex items-center justify-between gap-[16px] rounded-[14px] border border-line bg-white py-[14px] pr-[14px] pl-[20px] transition-[border-color,box-shadow,background-color] duration-300 hover:border-brand hover:bg-brand hover:shadow-[0_16px_32px_-20px_rgba(12,35,64,0.5)]"
                      >
                        <span className="font-serif text-[17px] leading-[24px] font-bold text-brand transition-colors group-hover:text-white">{l.label}</span>
                        <span className="flex size-[34px] shrink-0 items-center justify-center rounded-[10px] bg-cream text-royal transition-colors group-hover:bg-gold group-hover:text-brand">
                          <ArrowRight className="size-[14px] transition-transform duration-300 group-hover:translate-x-[2px]" />
                        </span>
                      </Link>
                    </Reveal>
                  ))}
                </ul>
              </nav>
            </div>
          </Shell>
        );
      }
      return (
        <Shell>
          <Head s={s} />
          {/* Link cards: same height in a row; label on top, title, up to two lines of text, arrow at the bottom; navy on hover */}
          <ul className={colsCls(3)}>
            {s.links.map((l, i) => (
              <Reveal as="li" key={l.href + i} delay={(i % 3) * 0.12} className="h-full">
                <Link
                  href={l.href}
                  className="group flex h-full min-h-[170px] flex-col gap-[10px] rounded-[18px] border border-line bg-white p-[24px] transition-[background-color,border-color,box-shadow,transform] duration-500 ease-[var(--spring)] hover:-translate-y-[3px] hover:border-brand hover:bg-brand hover:shadow-[0_24px_44px_-26px_rgba(12,35,64,0.6)] max-md:min-h-0 max-md:p-[20px]"
                >
                  {l.tag && <span className="text-[12px] leading-[15px] font-extrabold tracking-[1px] text-accent uppercase transition-colors group-hover:text-gold-light">{l.tag}</span>}
                  <span className="line-clamp-2 font-serif text-[18px] leading-[26px] font-bold text-brand transition-colors group-hover:text-white">{l.label}</span>
                  {l.text && <span className="line-clamp-2 text-[14px] leading-[22px] text-gray transition-colors group-hover:text-slate-300">{l.text}</span>}
                  <span className="mt-auto flex justify-end pt-[8px]">
                    <span className="flex size-[36px] items-center justify-center rounded-[10px] bg-cream text-royal transition-colors duration-300 group-hover:bg-gold group-hover:text-brand">
                      <ArrowRight className="size-[14px] transition-transform duration-300 group-hover:translate-x-[2px]" />
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Shell>
      );
    case "banner":
      // Full-width campus photo (wipes open, slow parallax) under a navy veil, with one line set large on it
      return (
        <section className="relative">
          <ParallaxReveal className="h-[560px] max-xl:h-[480px] max-md:h-[400px]">
            <Img src={s.image.src} alt={s.image.alt} sizes="100vw" className="h-full w-full object-cover" />
          </ParallaxReveal>
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(8,23,44,0.55),rgba(8,23,44,0.8))]" aria-hidden />
          <div className="section-x absolute inset-0 flex items-center justify-center">
            <div className="flex max-w-[920px] flex-col items-center gap-[20px] text-center">
              {s.label && (
                <Reveal delay={0.4}>
                  <p className="text-[13px] font-extrabold tracking-[1.4px] text-gold-light uppercase">{s.label}</p>
                </Reveal>
              )}
              {s.title && (
                <Reveal delay={0.55}>
                  <h2 className="font-serif text-[52px] leading-[64px] font-bold tracking-[-0.6px] text-white max-xl:text-[42px] max-xl:leading-[54px] max-md:text-[30px] max-md:leading-[40px]">{s.title}</h2>
                </Reveal>
              )}
            </div>
          </div>
        </section>
      );
    case "cta":
      return (
        <Shell>
          <Reveal className="flex items-center justify-between gap-[30px] rounded-[18px] bg-brand p-[60px] max-xl:p-[40px] max-md:flex-col max-md:items-start max-md:p-[24px]">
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
              "flex flex-col gap-[12px] rounded-[18px] p-[30px] max-md:p-[20px]",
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
            <Reveal className="hairline flex flex-col gap-[20px] rounded-[18px] bg-white p-[30px] max-md:p-[20px]">
              <h3 className="t-h5 text-brand">Members</h3>
              <Bullets items={s.members} />
            </Reveal>
            <Reveal delay={0.2} className="hairline flex flex-col gap-[20px] rounded-[18px] bg-white p-[30px] max-md:p-[20px]">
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
          {s.formula && (
            // How the aggregate is worked out: the published answer beside the weights as a sum
            <Reveal className="grid items-center gap-[32px] rounded-[22px] bg-cream p-[36px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] max-md:gap-[24px] max-md:p-[22px]">
              <div className="flex flex-col gap-[12px]">
                <h3 className="font-serif text-[26px] leading-[34px] font-bold text-brand max-md:text-[21px] max-md:leading-[29px]">{s.formula.q}</h3>
                {s.formula.a && <p className="t-body">{s.formula.a}</p>}
              </div>
              <div className="flex flex-wrap items-stretch gap-[10px]">
                {m.parts.map((p, i) => (
                  <Fragment key={p.label}>
                    {i > 0 && (
                      <span className="self-center font-serif text-[24px] font-bold text-gold" aria-hidden>
                        +
                      </span>
                    )}
                    <span className="flex min-w-[100px] flex-1 flex-col gap-[4px] rounded-[14px] bg-white px-[16px] py-[14px] shadow-[0_14px_30px_-24px_rgba(12,35,64,0.4)]">
                      <span className="font-serif text-[28px] leading-[32px] font-bold text-brand">{p.weight}%</span>
                      <span className="text-[13px] leading-[17px] text-gray">{p.label.replace(/^\d+\.\s*/, "").replace(/\s*\([^)]*\)$/, "")}</span>
                    </span>
                  </Fragment>
                ))}
                <span className="self-center font-serif text-[24px] font-bold text-gold" aria-hidden>
                  =
                </span>
                <span className="flex min-w-[100px] flex-1 flex-col gap-[4px] rounded-[14px] bg-brand px-[16px] py-[14px] text-white">
                  <span className="font-serif text-[28px] leading-[32px] font-bold text-gold-light">{m.parts.reduce((t, p) => t + p.weight, 0)}%</span>
                  <span className="text-[13px] leading-[17px] text-slate-300">Aggregate</span>
                </span>
              </div>
            </Reveal>
          )}
        </Shell>
      );
    }
  }
}

/**
 * Program detail: overview, highlights and careers on the left, the snapshot (facts, fee PDF, apply) held beside
 * them on laptop+; then a cream band with eligibility and the program's next pages.
 */
function ProgramView({ s }: { s: Extract<Section, { type: "program" }> }) {
  const sub = "text-[13px] leading-[16px] font-extrabold tracking-[1.2px] text-royal uppercase";
  return (
    <>
      <section className="section-x sec-py">
        <div className="container-x grid items-start gap-[64px] lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] max-xl:gap-[44px] max-md:gap-[32px]">
          <div className="flex flex-col gap-[44px] max-md:gap-[32px]">
            <Reveal className="flex flex-col gap-[20px]">
              {s.label && <SectionLabel>{s.label}</SectionLabel>}
              <ScrollText text={s.overview[0]} as="p" className="t-h2 text-brand" />
              {s.overview.slice(1).map((t, i) => (
                <p key={i} className="t-body">
                  {t}
                </p>
              ))}
            </Reveal>
            {s.highlights.length > 0 && (
              <Reveal className="flex flex-col gap-[18px]">
                <h2 className={sub}>{s.highlightsTitle}</h2>
                <ul className={cx("grid gap-[12px]", s.highlights.length > 1 && "md:grid-cols-2")}>
                  {s.highlights.map((it, i) => (
                    <li key={i} className="flex gap-[12px] rounded-[14px] bg-cream p-[18px] max-md:p-[16px]">
                      <CheckIcon />
                      <span className="flex-1 text-[15px] leading-[25px] text-brand">{it}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
            {s.careers && (
              <Reveal className="flex flex-col gap-[18px]">
                <h2 className={sub}>{s.careers.title}</h2>
                <ul className="flex flex-col gap-[12px]">
                  {s.careers.items.map((it, i) => (
                    <li key={i} className="flex gap-[12px]">
                      <CheckIcon />
                      <span className="t-body flex-1">{it}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>
          <Reveal delay={0.15} className="lg:sticky lg:top-[130px]">
            <aside className="flex flex-col gap-[22px] rounded-[22px] bg-brand p-[30px] text-white shadow-[0_30px_60px_-30px_rgba(12,35,64,0.6)] max-md:p-[22px]">
              <h2 className="text-[13px] leading-[16px] font-extrabold tracking-[1.2px] text-gold-light uppercase">{s.snapshotTitle}</h2>
              <dl className="grid grid-cols-2 gap-[10px] max-sm:grid-cols-1">
                {s.facts.map((f) => (
                  <div key={f.label} className="flex flex-col gap-[6px] rounded-[14px] bg-white/[0.06] p-[16px]">
                    <dt className="text-[12px] leading-[16px] font-semibold text-slate-300">{f.label}</dt>
                    <dd className="font-serif text-[17px] leading-[24px] font-bold">{f.value}</dd>
                    {f.note && <dd className="text-[12px] leading-[16px] text-slate-300">{f.note}</dd>}
                  </div>
                ))}
              </dl>
              {/* Fee PDF: open it in the browser, or save it */}
              <div className="flex items-center justify-between gap-[12px] rounded-[14px] bg-white/[0.06] py-[12px] pr-[12px] pl-[16px] max-sm:flex-col max-sm:items-stretch">
                <span className="flex flex-col gap-[2px]">
                  <span className="text-[15px] leading-[20px] font-semibold">{s.fee.label}</span>
                  {s.fee.size && <span className="text-[12px] leading-[16px] text-slate-300">PDF · {s.fee.size}</span>}
                </span>
                <span className="flex shrink-0 gap-[8px]">
                  <a
                    href={s.fee.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-[36px] items-center gap-[6px] rounded-[10px] bg-white/[0.1] px-[12px] text-[13px] font-semibold transition-colors hover:bg-white/[0.2] max-sm:flex-1 max-sm:justify-center"
                  >
                    View
                    <ArrowRight className="size-[12px] -rotate-45" />
                  </a>
                  <a
                    href={`/api/file?u=${encodeURIComponent(s.fee.url)}`}
                    download
                    className="flex h-[36px] items-center gap-[6px] rounded-[10px] bg-gold px-[12px] text-[13px] font-semibold text-brand transition-colors hover:bg-gold-light max-sm:flex-1 max-sm:justify-center"
                  >
                    Download
                    <ArrowRight className="size-[12px] rotate-90" />
                  </a>
                </span>
              </div>
              <Link
                href={s.apply.href}
                className="group flex items-center justify-between gap-[12px] rounded-[14px] bg-gold py-[10px] pr-[10px] pl-[20px] text-[14px] leading-[18px] font-extrabold tracking-[0.4px] text-brand uppercase transition-colors hover:bg-gold-light"
              >
                {s.apply.label}
                <span className="flex size-[40px] shrink-0 items-center justify-center rounded-[10px] bg-brand text-gold-light">
                  <ArrowRight className="size-[16px] transition-transform duration-300 group-hover:translate-x-[3px]" />
                </span>
              </Link>
            </aside>
          </Reveal>
        </div>
      </section>
      <section className="section-x bg-cream sec-py">
        <div className="container-x grid gap-[20px] lg:grid-cols-2">
          <Reveal className="flex flex-col gap-[22px] rounded-[22px] bg-brand p-[36px] text-white max-md:p-[22px]">
            <h2 className="t-h3 text-white">{s.eligibility.title}</h2>
            <ul className="flex flex-col gap-[14px]">
              {s.eligibility.items.map((it, i) => (
                <li key={i} className="flex gap-[12px]">
                  <CheckIcon />
                  <span className="flex-1 text-[16px] leading-[27px] text-slate-200">{it}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-[6px]">
              <ArrowButton href={s.eligibility.more.href} label={s.eligibility.more.label} variant="accent" />
            </div>
          </Reveal>
          <Reveal delay={0.15} className="hairline flex flex-col gap-[22px] rounded-[22px] bg-white p-[36px] max-md:p-[22px]">
            <h2 className="t-h3 text-brand">{s.explore.title}</h2>
            <ul className="flex flex-col gap-[10px]">
              {s.explore.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="group flex items-center justify-between gap-[16px] rounded-[14px] border border-line py-[14px] pr-[14px] pl-[20px] transition-[border-color,background-color] duration-300 hover:border-brand hover:bg-brand"
                  >
                    <span className="font-serif text-[17px] leading-[24px] font-bold text-brand transition-colors group-hover:text-white">{l.label}</span>
                    <span className="flex size-[34px] shrink-0 items-center justify-center rounded-[10px] bg-cream text-royal transition-colors group-hover:bg-gold group-hover:text-brand">
                      <ArrowRight className="size-[14px] transition-transform duration-300 group-hover:translate-x-[2px]" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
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

