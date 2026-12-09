"use client";

import Link from "next/link";
import { Fragment, useEffect, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion, useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import type { Doc, FacultyMember } from "@/lib/content";
import { ArrowRight, Chevron, Cross, Plus } from "./icons";
import { ArrowButton, Img, SectionLabel, Square, cx } from "./ui";
import { Reveal, showPhoto } from "./motion";
import { PhotoCard, TeamCard } from "./cards";
import { rankSearch } from "./NavSearch";

/* ------------------------------------------------------------------ */
/* Home → Featured programs accordion tabs                             */
/* ------------------------------------------------------------------ */
type Tab = { title: string; count: string; text: string; items: string[]; link: { label: string; href: string } };

/** Home programs: Eduvera layout, photo left and a click accordion right; the photo follows the open program. */
export function FeatureTabs({ tabs, images, button }: { tabs: Tab[]; images: { src: string; alt: string }[]; button?: { label: string; href: string } }) {
  const [open, setOpen] = useState(0);
  // Framer's phone variant opens the third program by default
  useEffect(() => {
    if (window.innerWidth < 768 && tabs.length > 2) setOpen(2);
  }, [tabs.length]);

  return (
    <div className="flex justify-between gap-[40px] max-xl:flex-col max-md:gap-[32px]">
      {/* Eduvera feature image: 460 × 550, shows the open program's photo */}
      <Reveal delay={0.4} className="relative h-[550px] w-[460px] shrink-0 overflow-hidden rounded-[10px] max-xl:h-[600px] max-xl:w-full max-md:h-[418px]">
        {tabs.map((t, i) => {
          const img = images[i] ?? images[0];
          return (
            <Img
              key={t.title}
              src={img.src}
              alt={i === open ? img.alt : ""}
              className={cx("absolute inset-0 h-full w-full object-cover transition-[opacity,scale] duration-700 ease-[var(--ease-framer)]", i === open ? "scale-100 opacity-100" : "scale-[1.05] opacity-0")}
            />
          );
        })}
      </Reveal>
      <Reveal delay={0.6} className="flex w-[760px] max-w-full flex-col gap-[50px] pl-[40px] max-xl:w-full max-xl:gap-[40px] max-xl:pl-0 max-md:gap-[32px]">
        <div className="relative flex w-full flex-col gap-[32px] pt-[32px] max-md:gap-[20px] max-md:pt-[20px]">
          <span className="absolute inset-x-0 top-0 h-px bg-line" />
          {tabs.map((t, i) => {
            const isOpen = i === open;
            return (
              <div key={t.title} className="relative flex flex-col pb-[32px] max-md:pb-[20px]">
                <span className={cx("absolute inset-x-0 bottom-0 h-px transition-colors duration-[400ms] ease-[var(--ease-framer)]", isOpen ? "bg-accent" : "bg-line")} />
                <button type="button" onClick={() => setOpen(i)} aria-expanded={isOpen} className="flex w-full cursor-pointer items-start gap-[30px] text-left max-md:gap-[12px]">
                  {/* Phone, like Eduvera: duration on the title's row, right-aligned (26px title, 18px duration) */}
                  <span className="flex min-w-0 flex-1 items-center gap-[12px] max-md:items-start">
                    <span className="t-h4 flex-1 text-brand max-md:text-[26px] max-md:leading-[31.2px] max-md:tracking-[-0.52px]">{t.title}</span>
                    <span className="text-[18px] leading-[30.6px] whitespace-nowrap text-gray max-md:leading-[31.2px]">{t.count}</span>
                  </span>
                  {/* Framer "Icon Area": a plus on closed rows, empty while open */}
                  <span className="flex h-[28px] w-[16px] shrink-0 items-end justify-center text-brand">{isOpen ? null : <Plus className="size-[16px]" />}</span>
                </button>
                <div className={cx("grid transition-[grid-template-rows] duration-[400ms] ease-[var(--ease-framer)]", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                  <div className="overflow-hidden">
                    <div className="flex flex-col gap-[30px] pt-[20px] max-md:gap-[16px]">
                      <p className="t-body max-w-[430px]">{t.text}</p>
                      <div className="flex flex-col gap-[50px] max-md:gap-[24px]">
                        <div className="grid grid-cols-2 gap-[20px] max-md:grid-cols-1 max-md:gap-[12px]">
                          {t.items.map((it) => (
                            <div key={it} className="flex gap-[10px]">
                              <Square />
                              <p className="text-[18px] leading-[24px] font-medium text-brand">{it}</p>
                            </div>
                          ))}
                        </div>
                        <TextLink href={t.link.href} label={t.link.label} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {button && (
          <div>
            <ArrowButton href={button.href} label={button.label} />
          </div>
        )}
      </Reveal>
    </div>
  );
}

/**
 * Underlined text link with a sliding arrow.
 * - default (home feature tabs): base line ink/50, brand line and arrows slide in, tween 0.4s ease [.44,0,.56,1]
 * - dim (program cards): 40% opacity -> 1, accent line slides in, 14px icon, spring bounce 0 / 0.6s
 */
export function TextLink({ href, label, dim }: { href: string; label: string; dim?: boolean }) {
  const t = dim ? "t-spring6" : "duration-[400ms] ease-[var(--ease-framer)]";
  const icon = dim ? 14 : 16;
  const shift = dim ? 16 : 20;
  return (
    <Link
      href={href}
      className={cx("group relative inline-flex w-fit flex-col overflow-hidden", dim ? "t-spring6 gap-[5px] opacity-40 transition-opacity hover:opacity-100" : "gap-[4px]")}
    >
      <span className={cx("flex items-center", dim ? "gap-[10px]" : "gap-[8px]")}>
        <span className="text-[14px] leading-[14px] font-semibold text-brand capitalize">{label}</span>
        <span className="relative shrink-0 overflow-hidden text-brand" style={{ width: icon, height: icon, ["--s" as string]: `${shift}px` }}>
          <ArrowRight className={cx("absolute inset-0 size-full transition-transform group-hover:translate-x-[var(--s)]", t)} />
          <ArrowRight className={cx("absolute inset-0 size-full -translate-x-[var(--s)] transition-transform group-hover:translate-x-0", t)} />
        </span>
      </span>
      <span className={cx("relative h-px w-full", !dim && "bg-ink/50")}>
        <span className={cx("absolute inset-0 -translate-x-full transition-transform group-hover:translate-x-0", dim ? "bg-accent" : "bg-brand", t)} />
      </span>
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Home → Quality section (sticky headline, tags pop in on scroll)     */
/* ------------------------------------------------------------------ */
/** Full-width photo band: navy overlay, label and headline revealed word by word. */
export function QualitySection({ label, title, fullTitle, image, logos = [] }: { label: string; title: string; fullTitle?: string; image: { src: string; alt: string }; logos?: { name: string; src?: string; detail?: string }[] }) {
  // 80% of the screen, photo behind, Eduvera "Quality" heading size. Entrance plays once when it comes on screen
  // (label, heading, then the logos popping in one by one); nothing is tied to the scroll position.
  const ease = [0.22, 1, 0.36, 1] as const;
  const view = { once: true, amount: 0.4 } as const;
  return (
    <section className="relative isolate flex h-[80vh] min-h-[560px] items-center overflow-hidden section-x max-md:h-auto max-md:min-h-[80vh] max-md:py-[80px]">
      <Img src={image.src} alt={image.alt} sizes="100vw" className="absolute inset-0 -z-10 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-brand/80" aria-hidden />
      <div className="container-x flex flex-col items-center gap-[20px] text-center max-md:gap-[16px]">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={view} transition={{ duration: 0.6, ease }}>
          <SectionLabel light>{label}</SectionLabel>
        </motion.div>
        <motion.h2
          className="t-quality max-w-[1200px] text-[90px] leading-[108px] font-semibold tracking-[-1.8px] text-white max-xl:max-w-[720px]"
          title={fullTitle}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={view}
          transition={{ duration: 0.9, delay: 0.15, ease }}
        >
          {title}
        </motion.h2>
        {logos.length > 0 && (
          <ul className="mt-[20px] flex flex-wrap justify-center gap-[24px] max-md:mt-[12px] max-md:max-w-[260px] max-md:gap-[14px]">
            {logos.map((l, i) => (
              <motion.li
                key={l.name}
                className="flex size-[110px] items-center justify-center overflow-hidden rounded-full bg-white max-md:size-[76px]"
                initial={{ opacity: 0, scale: 0.4, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.5 + i * 0.12 }}
              >
                {l.src ? (
                  <Img src={l.src} alt={l.detail ? `${l.name}: ${l.detail}` : `${l.name} logo`} sizes="110px" className="size-full rounded-full object-contain" />
                ) : (
                  // No logo file for this one: its name in the same white circle
                  <span className="text-[22px] font-semibold tracking-[-0.4px] text-brand max-md:text-[16px]" title={l.detail}>
                    {l.name}
                  </span>
                )}
              </motion.li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ accordion                                                       */
/* ------------------------------------------------------------------ */
/** FAQs sorted by type: each type's heading over its boxed questions (the first question of the first type open). */
type QA = { q: string; a?: string; list?: string[] };
export function FaqGroups({ groups }: { groups: { title: string; items: QA[] }[] }) {
  return (
    <div className="flex flex-col gap-[36px] max-md:gap-[28px]">
      {groups.map((g, i) => (
        <div key={g.title} className="flex flex-col gap-[14px]">
          <h3 className="font-serif text-[22px] leading-[30px] font-bold text-brand max-md:text-[19px] max-md:leading-[26px]">{g.title}</h3>
          <FaqList items={g.items} size="sm" initial={i === 0 ? 0 : null} boxed />
        </div>
      ))}
    </div>
  );
}

export function FaqList({ items, initial = 0, size = "lg", boxed }: { items: { q: string; a?: string; list?: string[] }[]; initial?: number | null; size?: "lg" | "sm"; boxed?: boolean }) {
  const [open, setOpen] = useState<number | null>(initial);
  if (boxed)
    // Each question its own soft box; the open one turns white with a shadow and its toggle turns gold
    return (
      <div className="flex w-full flex-col gap-[12px]">
        {items.map((it, i) => {
          const isOpen = open === i;
          return (
            <div
              key={it.q + i}
              className={cx(
                "rounded-[10px] border transition-[background-color,border-color,box-shadow] duration-300",
                isOpen ? "border-brand/40 bg-white shadow-[0_24px_48px_-28px_rgba(11,74,125,0.35)]" : "border-line bg-white hover:border-brand/30",
              )}
            >
              <h3>
                <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)} className="flex w-full cursor-pointer items-center gap-[16px] p-[22px] text-left max-md:p-[18px]">
                  <span className="flex-1 font-serif text-[18px] leading-[26px] font-bold text-brand max-md:text-[16px] max-md:leading-[24px]">{it.q}</span>
                  <span className={cx("flex size-[34px] shrink-0 items-center justify-center rounded-[10px] transition-colors duration-300", isOpen ? "bg-brand text-white" : "bg-cream text-brand")}>
                    <Plus className={cx("size-[14px] transition-transform duration-300", isOpen && "rotate-45")} />
                  </span>
                </button>
              </h3>
              <div className={cx("grid transition-[grid-template-rows] duration-[400ms] ease-[var(--ease-framer)]", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                <div className="overflow-hidden">
                  {it.a && <p className="t-body px-[22px] pb-[22px] max-md:px-[18px] max-md:pb-[18px]">{it.a}</p>}
                  {it.list && (
                    <ul className="flex flex-col gap-[10px] px-[22px] pb-[22px] max-md:px-[18px]">
                      {it.list.map((l) => (
                        <li key={l} className="flex gap-[10px]">
                          <Square />
                          <span className="t-body flex-1">{l}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  return (
    <div className="flex w-full flex-col gap-[30px] pt-[30px] max-md:gap-[20px]">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q + i} className="relative flex flex-col pb-[30px] max-md:pb-[20px]">
            <span className="absolute inset-x-0 bottom-0 h-px bg-line" />
            <h3>
              <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)} className="flex w-full cursor-pointer gap-[16px] text-left">
                <span className={cx("flex-1 text-brand", size === "lg" ? "t-h4" : "t-h5")}>{it.q}</span>
                <span className="pt-[2px] text-brand">
                  {isOpen ? (
                    <Cross className="opacity-30 transition-opacity duration-[400ms] ease-[var(--ease-framer)]" />
                  ) : (
                    <Plus className="transition-opacity duration-[400ms] ease-[var(--ease-framer)]" />
                  )}
                </span>
              </button>
            </h3>
            {/* answers stay in the DOM (crawlable); only the row height animates */}
            <div className={cx("grid transition-[grid-template-rows] duration-[400ms] ease-[var(--ease-framer)]", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
              <div className="overflow-hidden">
                {it.a && <p className="t-body max-w-[850px] pt-[24px]">{it.a}</p>}
                {it.list && (
                  <ul className="flex max-w-[850px] flex-col gap-[12px] pt-[24px]">
                    {it.list.map((l) => (
                      <li key={l} className="flex gap-[10px]">
                        <Square />
                        <span className="t-body flex-1">{l}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
/* ------------------------------------------------------------------ */
/* Pill filter row (faculty, gallery, downloads)                        */
/* ------------------------------------------------------------------ */
export function FilterPills({ options, value, onChange, counts }: { options: string[]; value: number; onChange: (i: number) => void; counts?: number[] }) {
  const id = useId();
  return (
    <div className="-mx-[20px] w-[calc(100%+40px)] overflow-x-auto px-[20px] [scrollbar-width:none] md:mx-0 md:w-auto md:max-w-full md:px-0" data-lenis-prevent-horizontal>
      <div className="flex w-max gap-[6px] rounded-[16px] border border-line bg-soft p-[6px] md:w-auto md:flex-wrap" role="tablist">
        {options.map((o, i) => (
          <button
            key={o}
            type="button"
            role="tab"
            aria-selected={value === i}
            onClick={() => onChange(i)}
            className={cx(
              "relative cursor-pointer rounded-[11px] px-[16px] py-[10px] text-[13.5px] leading-[18px] font-semibold whitespace-nowrap transition-colors duration-300",
              value === i ? "text-white" : "text-brand hover:bg-white",
            )}
          >
            {value === i && <motion.span layoutId={`pill-${id}`} className="absolute inset-0 rounded-[11px] bg-brand shadow-[0_8px_18px_-8px_rgba(11,74,125,0.6)]" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
            <span className="relative flex items-center gap-[8px]">
              {o}
              {counts && (
                <span className={cx("rounded-[5px] px-[7px] py-[1px] text-[11px] font-bold", value === i ? "bg-gold text-white" : "bg-white text-gray")}>{counts[i]}</span>
              )}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Faculty page → search + category filter                               */
/* ------------------------------------------------------------------ */
export function TeamDirectory({ filters, placeholder, members }: { filters: string[]; placeholder: string; members: FacultyMember[] }) {
  const [q, setQ] = useState("");
  const [f, setF] = useState(0);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return members.filter((m) => (f === 0 || m.category === filters[f]) && (!s || `${m.name} ${m.dept} ${m.designation}`.toLowerCase().includes(s)));
  }, [members, q, f, filters]);
  return (
    <div className="flex flex-col gap-[50px] max-xl:gap-[40px] max-md:gap-[32px]">
      <div className="flex items-start justify-between gap-[20px] max-md:flex-col">
        <FilterPills options={filters} value={f} onChange={setF} />
        <label className="hairline flex h-[49px] w-[300px] items-center rounded-[10px] bg-white px-[24px] max-md:w-full">
          <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="#0b4a7d" strokeWidth={2} strokeLinecap="round" className="mr-[8px] shrink-0" aria-hidden>
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <span className="sr-only">{placeholder}</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={placeholder} className="w-full bg-transparent text-[14px] leading-[14px] font-medium text-brand placeholder:text-brand" />
        </label>
      </div>
      <div className="grid grid-cols-3 gap-[20px] max-xl:grid-cols-2 max-md:grid-cols-1">
        {list.map((m) => (
          <TeamCard key={m.slug} m={m} />
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Documents list (downloads, policies, study guides …)                 */
/* ------------------------------------------------------------------ */
export function DocList({ docs, filters }: { docs: Doc[]; filters?: string[] }) {
  const [f, setF] = useState(0);
  const list = filters && f > 0 ? docs.filter((d) => d.category === filters[f]) : docs;
  return (
    <div className="flex flex-col gap-[30px]">
      {filters && <FilterPills options={filters} value={f} onChange={setF} />}
      {filters && (
        <p className="text-[14px] leading-[14px] text-gray uppercase">
          {list.length} / {docs.length}
        </p>
      )}
      <ul className="grid grid-cols-2 gap-[20px] max-lg:grid-cols-1">
        {list.map((d) => (
          <li key={d.title + d.url}>
            <a
              href={d.url}
              target="_blank"
              rel="noopener"
              className="hairline card-shadow group flex h-full items-center justify-between gap-[20px] rounded-[10px] bg-white p-[24px] max-md:p-[20px]"
            >
              <span className="flex min-w-0 flex-col gap-[12px]">
                <span className="flex flex-wrap items-center gap-[10px] text-[14px] leading-[14px] text-brand uppercase">
                  {[d.category, d.type, d.size, d.note].filter(Boolean).map((m, i) => (
                    <span key={i} className={i === 0 ? "text-accent" : "opacity-70"}>
                      {m}
                    </span>
                  ))}
                </span>
                <span className="t-spring6 text-[20px] leading-[26px] font-semibold text-brand transition-colors group-hover:text-accent">{d.title}</span>
                {d.text && <span className="t-body">{d.text}</span>}
              </span>
              <span className="arrow-btn btn-host relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-[8px] text-white" style={{ ["--ic" as string]: "#0b4a7d", backgroundColor: "#0b4a7d" }}>
                <ArrowRight className="arrow-a rotate-90" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Photo gallery with category filter                                   */
/* ------------------------------------------------------------------ */
export function Gallery({ images, filters }: { images: { src: string; alt: string; category?: string }[]; filters?: string[] }) {
  const [f, setF] = useState(0);
  const list = filters && f > 0 ? images.filter((g) => g.category?.startsWith(filters[f])) : images;
  return (
    <div className="flex flex-col gap-[40px] max-md:gap-[24px]">
      {filters && <FilterPills options={filters} value={f} onChange={setF} />}
      <div className="grid grid-cols-3 gap-[20px] max-xl:grid-cols-2 max-md:grid-cols-1">
        {list.map((g) => (
          <figure key={g.src} className="group flex flex-col gap-[16px]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[10px]">
              <Img src={g.src} alt={g.alt} sizes="(max-width: 767px) 100vw, 420px" className="card-zoom absolute inset-0 h-full w-full object-cover" />
            </div>
            <figcaption className="flex flex-col gap-[8px]">
              {g.category && <span className="text-[12px] leading-[15px] font-extrabold tracking-[0.8px] text-accent uppercase">{g.category}</span>}
              <span className="t-h5 text-brand">{g.alt}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Data-driven forms (admission inquiry, contact inquiry, campus visit)  */
/* ------------------------------------------------------------------ */
type Field = { label: string; name: string; placeholder?: string; type?: string; options?: string[]; textarea?: boolean; wide?: boolean; step?: number; param?: string; values?: Record<string, string>; preset?: string };
const underline = "relative after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-line";

function FormField({ f }: { f: Field }) {
  // A select with `param` takes its starting choice from the address (e.g. ?program=mbbs from a program page)
  const sel = useRef<HTMLSelectElement>(null);
  useEffect(() => {
    if (!f.param || !sel.current) return;
    const v = f.values?.[f.preset ?? new URLSearchParams(window.location.search).get(f.param) ?? ""];
    if (v) sel.current.value = v;
  }, [f.param, f.values, f.preset]);
  return (
    <label className={cx("flex min-w-0 flex-col gap-[20px] max-md:gap-[16px]", f.wide && "col-span-2 max-md:col-span-1")}>
      <span className="text-[18px] leading-[22px] font-medium text-brand">{f.label}</span>
      {f.options ? (
        <div className={cx("relative", underline)}>
          <select ref={sel} name={f.name} className="h-[31px] w-full cursor-pointer pb-[14px] text-[14px] text-brand">
            {f.options.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          <Chevron className="pointer-events-none absolute top-0 right-0 size-[16px] text-brand" />
        </div>
      ) : f.textarea ? (
        <div className={cx("flex", underline)}>
          <textarea name={f.name} placeholder={f.placeholder} className="h-[120px] w-full resize-none bg-transparent pb-[14px] text-[16px] text-brand" />
        </div>
      ) : (
        <div className={cx("flex items-center pb-[14px]", underline)}>
          <input name={f.name} type={f.type ?? "text"} placeholder={f.placeholder} className="h-[27px] w-full bg-transparent text-[16px] leading-[27.2px] text-brand" />
        </div>
      )}
    </label>
  );
}

export function SiteForm({ fields, submit, steps, consent, card = true, onStep }: { fields: Field[]; submit: string; steps?: string[]; consent?: string; card?: boolean; onStep?: (i: number) => void }) {
  // With steps, the form is a wizard: step tabs on top, one step's fields at a time, Previous / Next below.
  // Every step stays in the form (hidden, not removed), so all answers are sent with the last step.
  const form = useRef<HTMLFormElement>(null);
  const [at, setAt] = useState(0);
  const [reached, setReached] = useState(0);
  const wizard = !!steps && steps.length > 1;
  const last = !wizard || at === steps!.length - 1;
  const name = (t: string) => t.replace(/^Step\s*\d+\s*:\s*/i, "");
  // Moving forward checks the current step's own fields first (the browser shows what is missing)
  const go = (to: number) => {
    if (to > at) {
      const set = form.current?.querySelectorAll<HTMLFieldSetElement>("fieldset")[at];
      const bad = set && [...set.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("input, select, textarea")].find((el) => !el.checkValidity());
      if (bad) {
        bad.reportValidity();
        return;
      }
    }
    setAt(to);
    onStep?.(to);
    setReached((r) => Math.max(r, to));
    form.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };
  return (
    <form
      ref={form}
      action="#"
      className={cx("flex w-full flex-col gap-[40px] bg-white max-md:gap-[24px]", card && "rounded-[10px] p-[40px] max-xl:p-[28px] max-md:p-[20px]")}
    >
      {wizard && (
        <div className="flex flex-col gap-[14px]">
          <div className="grid gap-[12px]" style={{ gridTemplateColumns: `repeat(${steps!.length}, minmax(0, 1fr))` }} role="tablist" aria-label="Form steps">
            {steps!.map((t, i) => {
              const state = i === at ? "now" : i < at ? "done" : "next";
              return (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={i === at}
                  disabled={i > reached}
                  onClick={() => go(i)}
                  className={cx("group flex h-full cursor-pointer flex-col justify-between gap-[12px] text-left disabled:cursor-default", state === "next" ? "text-gray/70" : "text-brand")}
                >
                  <span className="flex min-h-[34px] items-center gap-[10px]">
                    <span
                      className={cx(
                        "flex size-[28px] shrink-0 items-center justify-center rounded-full text-[13px] font-semibold transition-colors",
                        state === "now" ? "bg-accent text-white" : state === "done" ? "bg-brand text-white" : "bg-soft text-gray",
                      )}
                    >
                      {i + 1}
                    </span>
                    <span className="text-[14px] leading-[17px] font-medium uppercase max-md:hidden">{name(t)}</span>
                  </span>
                  <span className={cx("h-[2px] w-full rounded-full transition-colors duration-300", state === "next" ? "bg-line" : state === "now" ? "bg-accent" : "bg-brand")} />
                </button>
              );
            })}
          </div>
          <p className="text-[14px] leading-[17px] font-medium text-brand uppercase md:hidden">
            Step {at + 1} of {steps!.length}: {name(steps![at])}
          </p>
        </div>
      )}
      {(steps ?? [""]).map((st, si) => (
        <fieldset key={si} hidden={wizard && si !== at} className="flex flex-col gap-[30px] max-md:gap-[20px]">
          {st && !wizard && <legend className="mb-[24px] text-[14px] leading-[14px] font-semibold text-accent uppercase">{st}</legend>}
          {st && wizard && <legend className="sr-only">{st}</legend>}
          <div className="grid grid-cols-2 gap-x-[20px] gap-y-[30px] max-md:grid-cols-1 max-md:gap-y-[20px]">
            {fields
              .filter((f) => (steps ? f.step === si : true))
              .map((f) => (
                <FormField key={f.name} f={f} />
              ))}
          </div>
        </fieldset>
      ))}
      {consent && last && (
        <label className="flex cursor-pointer items-start gap-[10px]">
          <input type="checkbox" required className="mt-[4px] size-[20px] shrink-0 cursor-pointer appearance-none rounded-[4px] bg-white checked:bg-brand" style={{ border: "1px solid #0b4a7d" }} />
          <span className="t-body">{consent}</span>
        </label>
      )}
      <div className={cx("flex items-center gap-[16px]", wizard && at > 0 ? "justify-between" : "justify-end", !wizard && "justify-start")}>
        {wizard && at > 0 && (
          <button type="button" onClick={() => go(at - 1)} className="group flex cursor-pointer items-center gap-[8px] text-[14px] leading-[14px] font-semibold text-brand uppercase">
            <ArrowRight className="size-[16px] rotate-180 transition-transform group-hover:-translate-x-[3px]" />
            Previous
          </button>
        )}
        {last ? (
          <ArrowButton label={submit} variant="submit" type="submit" className="max-md:w-full max-md:justify-between" />
        ) : (
          <ArrowButton label="Next" variant="submit" type="button" onClick={() => go(at + 1)} />
        )}
      </div>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* Merit calculator: 10% SSC + 40% HSSC + 50% MDCAT                     */
/* ------------------------------------------------------------------ */
export function MeritCalculator({
  parts,
  obtained,
  totalLabel,
  button,
  result,
  compact,
  note,
}: {
  parts: { label: string; weight: number; total: number }[];
  obtained: string;
  totalLabel: string;
  button: string;
  result: string;
  /** one panel, one row per part, the aggregate live at the bottom (program pages) */
  compact?: boolean;
  note?: string;
}) {
  const [vals, setVals] = useState(parts.map((p) => ({ got: "", total: String(p.total) })));
  const [shown, setShown] = useState(false);
  // Each part's share of the aggregate (obtained ÷ total × weight), worked out as the marks are typed
  const shares = parts.map((p, i) => {
    const total = Number(vals[i].total) || p.total;
    return (Math.min(Number(vals[i].got) || 0, total) / total) * p.weight;
  });
  const agg = shares.reduce((x, y) => x + y, 0);
  const over = (i: number) => Number(vals[i].got) > (Number(vals[i].total) || parts[i].total);
  const name = (l: string) => l.replace(/^\d+\.\s*/, "").replace(/\s*\([^)]*\)$/, "");
  const weightTag = (l: string, w: number) => l.match(/\(([^)]*)\)$/)?.[1] ?? `${w}%`;
  const field = "flex h-[54px] items-center gap-[8px] rounded-[10px] border bg-white px-[16px] transition-colors focus-within:border-brand";
  const setGot = (i: number, v: string) => setVals((x) => x.map((y, j) => (j === i ? { ...y, got: v.replace(/[^\d.]/g, "") } : y)));
  if (compact) {
    const any = vals.some((v) => v.got !== "");
    return (
      <div className="overflow-hidden rounded-[12px] border border-line bg-white">
        <ul className="divide-y divide-line">
          {parts.map((p, i) => (
            <li key={p.label} className="grid grid-cols-[minmax(0,1fr)_170px_64px] items-center gap-[16px] px-[22px] py-[14px] max-sm:grid-cols-[minmax(0,1fr)_120px] max-sm:gap-[10px] max-sm:px-[16px]">
              <span className="flex min-w-0 flex-wrap items-center gap-x-[10px] gap-y-[4px]">
                <span className="text-[16px] leading-[22px] font-semibold text-brand">{name(p.label)}</span>
                <span className="rounded-[6px] bg-cream px-[8px] py-[3px] text-[12px] leading-[14px] font-semibold text-brand">{p.weight}%</span>
              </span>
              <label className={cx("flex h-[42px] items-center gap-[6px] rounded-[8px] border bg-white px-[12px] transition-colors focus-within:border-brand", over(i) ? "border-accent" : "border-line")}>
                <span className="sr-only">{`${name(p.label)}: ${obtained}`}</span>
                <input inputMode="numeric" value={vals[i].got} placeholder="0" onChange={(e) => setGot(i, e.target.value)} className="h-full w-full min-w-0 bg-transparent text-[16px] font-semibold text-brand outline-none placeholder:text-brand/25" />
                <span className="shrink-0 text-[13px] text-gray">/ {p.total}</span>
              </label>
              <span className="text-right text-[14px] font-semibold text-brand tabular-nums max-sm:hidden">{shares[i].toFixed(1)}</span>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between gap-[16px] bg-brand px-[22px] py-[16px] text-white max-sm:px-[16px]">
          <span className="flex flex-col gap-[2px]">
            <span className="text-[12px] leading-[16px] font-bold tracking-[1px] text-[#c3d8ec] uppercase">{result}</span>
            {note && <span className="text-[13px] leading-[18px] text-white/70">{note}</span>}
          </span>
          <span className="shrink-0 font-serif text-[30px] leading-[34px] font-bold tabular-nums" aria-live="polite">
            {any ? agg.toFixed(2) : "—"}
            {any && <span className="text-[18px] text-gold-light">%</span>}
          </span>
        </div>
      </div>
    );
  }
  return (
    <div className="grid items-start gap-[28px] lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)]">
      <div className="flex flex-col gap-[16px]">
        {parts.map((p, i) => (
          <div key={p.label} className="flex flex-col gap-[18px] rounded-[10px] bg-cream p-[26px] max-md:p-[20px]">
            <div className="flex flex-wrap items-center justify-between gap-[10px]">
              <p className="font-serif text-[22px] leading-[30px] font-bold text-brand max-md:text-[19px] max-md:leading-[26px]">{name(p.label)}</p>
              <span className="rounded-[8px] bg-brand px-[10px] py-[6px] text-[12px] leading-[14px] font-bold tracking-[0.4px] text-gold-light">{weightTag(p.label, p.weight)}</span>
            </div>
            <div className="grid grid-cols-2 gap-[14px] max-sm:gap-[10px]">
              {(["got", "total"] as const).map((k) => (
                <label key={k} className="flex flex-col gap-[8px]">
                  <span className="text-[13px] leading-[16px] font-bold tracking-[0.6px] text-gray uppercase">{k === "got" ? obtained : totalLabel}</span>
                  <span className={cx(field, k === "got" && over(i) ? "border-accent" : "border-brand/10")}>
                    <input
                      inputMode="numeric"
                      value={vals[i][k]}
                      placeholder={k === "got" ? "0" : String(p.total)}
                      onChange={(e) => setVals((v) => v.map((x, j) => (j === i ? { ...x, [k]: e.target.value.replace(/[^\d.]/g, "") } : x)))}
                      className="h-full w-full min-w-0 bg-transparent text-[18px] font-semibold text-brand outline-none placeholder:text-brand/25"
                    />
                    {k === "got" && <span className="shrink-0 text-[14px] text-gray">/ {vals[i].total || p.total}</span>}
                  </span>
                </label>
              ))}
            </div>
            <div className="flex items-center gap-[12px]">
              <span className="relative h-[6px] flex-1 overflow-hidden rounded-full bg-white">
                <span className="absolute inset-y-0 left-0 rounded-full bg-gold transition-[width] duration-500" style={{ width: `${(shares[i] / p.weight) * 100}%` }} />
              </span>
              <span className="shrink-0 text-[14px] font-semibold text-brand tabular-nums">
                {shares[i].toFixed(2)} / {p.weight}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-[22px] rounded-[10px] bg-brand p-[30px] text-white lg:sticky lg:top-[130px] max-md:p-[22px]">
        <p className="text-[13px] leading-[16px] font-extrabold tracking-[1.2px] text-[#c3d8ec] uppercase">{result}</p>
        <p className="font-serif text-[64px] leading-[68px] font-bold tabular-nums max-md:text-[52px] max-md:leading-[56px]" aria-live="polite">
          {shown ? agg.toFixed(2) : "—"}
          {shown && <span className="text-[32px] text-gold-light">%</span>}
        </p>
        <span className="relative h-[8px] overflow-hidden rounded-full bg-white/10">
          <span className="absolute inset-y-0 left-0 rounded-full bg-gold transition-[width] duration-700" style={{ width: `${shown ? agg : 0}%` }} />
        </span>
        <ul className="flex flex-col gap-[8px]">
          {parts.map((p, i) => (
            <li key={p.label} className="flex items-center justify-between gap-[12px] rounded-[10px] bg-white/[0.06] px-[16px] py-[12px] text-[14px]">
              <span className="text-white/75">{name(p.label)}</span>
              <span className="font-semibold tabular-nums">{shown ? shares[i].toFixed(2) : "—"}</span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => setShown(true)}
          className="flex h-[54px] items-center justify-between rounded-[10px] bg-gold pr-[6px] pl-[20px] text-[14px] font-extrabold tracking-[0.4px] text-white uppercase transition-colors hover:bg-gold-light"
        >
          {button}
          <span className="flex size-[42px] items-center justify-center rounded-[9px] bg-brand text-white">
            <ArrowRight className="size-[16px]" />
          </span>
        </button>
      </div>
    </div>
  );
}

/* Spinning badge used on the tour section: PMCI crest inside a rotating name ring */
export function SpinBadge({ icon, ring }: { icon: string; ring: string }) {
  return (
    <div
      className="hairline absolute flex size-[135px] items-center justify-center rounded-full bg-black/[0.01] backdrop-blur-[30px]"
      style={{ ["--hl" as string]: "rgba(255,255,255,0.1)" }}
    >
      <svg viewBox="0 0 100 100" className="absolute size-[118px] animate-[spin_15s_linear_infinite_reverse] fill-white" aria-hidden>
        <defs>
          <path id="spin-ring" d="M50 50 m-40 0 a40 40 0 1 1 80 0 a40 40 0 1 1 -80 0" />
        </defs>
        <text fontSize="9.2" fontWeight={600} letterSpacing="1.4">
          <textPath href="#spin-ring">{ring}</textPath>
        </text>
      </svg>
      <Img src={icon} alt="" sizes="60px" className="absolute size-[54px] rounded-full object-contain" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Programs hub: all courses in one grid                               */
/* ------------------------------------------------------------------ */
type CourseCard = { slug: string; title: string; discipline: string; duration: string; overview: string; track?: string; image: string; href: string };
export function ProgramGrid({ courses, linkLabel }: { courses: CourseCard[]; linkLabel: string }) {
  const list = courses;
  return (
    <div className="flex flex-col gap-[36px] max-md:gap-[24px]">
      <motion.div layout className="grid grid-cols-3 gap-[22px] max-xl:grid-cols-2 max-md:grid-cols-1">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", bounce: 0.15, duration: 0.6, delay: (i % 3) * 0.06 }}
            >
              <PhotoCard
                href={p.href}
                image={{ src: p.image, alt: p.title }}
                title={p.title}
                meta={p.duration}
                text={p.track ? `${p.track} — ${p.overview}` : p.overview}
                linkLabel={linkLabel}
                heading="h2"
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Site search over page titles and descriptions                        */
/* ------------------------------------------------------------------ */
export function SiteSearch({ index, placeholder }: { index: { title: string; href: string; text: string; tag?: string }[]; placeholder: string }) {
  const [q, setQ] = useState("");
  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("q");
    if (p) setQ(p);
  }, []);
  const terms = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const list = rankSearch(index.map((i) => ({ ...i, tag: i.tag ?? "" })), q, 50);
  return (
    <div className="flex flex-col gap-[30px]">
      <label className="hairline flex h-[60px] items-center rounded-[10px] bg-white px-[24px]">
        <span className="sr-only">{placeholder}</span>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={placeholder} autoFocus className="w-full bg-transparent text-[18px] text-brand placeholder:text-brand/50" />
      </label>
      {terms.length > 0 && (
        <p className="text-[14px] leading-[14px] text-gray uppercase" aria-live="polite">
          {list.length} results
        </p>
      )}
      <ul className="flex flex-col gap-[16px]">
        {list.map((r) => (
          <li key={r.href}>
            <Link href={r.href} className="hairline group flex flex-col gap-[8px] rounded-[10px] bg-white p-[24px] max-md:p-[20px]">
              {r.tag && <span className="text-[12px] leading-[15px] font-extrabold tracking-[0.8px] text-accent uppercase">{r.tag}</span>}
              <span className="t-spring6 text-[20px] leading-[26px] font-semibold text-brand transition-colors group-hover:text-accent">{r.title}</span>
              <span className="t-body line-clamp-2">{r.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Old live-site hash URLs (#/mission …) → their new pages (sitemap v2 §6) */
const HASH_ROUTES: Record<string, string> = {
  home: "/", about: "/about", "about-pmci": "/about/overview", mission: "/about/mission-vision", vision: "/about/mission-vision",
  principal: "/about/principal-message", academics: "/programs", "mbbs-curriculum": "/programs/mbbs/curriculum",
  faculty: "/academics/faculty", admissions: "/admissions", hospital: "/hospital", "campus-life": "/campus-life",
  gallery: "/campus-life/gallery", library: "/academics/library", research: "/research", "research-cell": "/research",
  qec: "/qec", policy: "/policies", downloads: "/downloads", contact: "/contact", lms: "/lms",
};
export function HashRedirect() {
  useEffect(() => {
    const m = window.location.hash.match(/^#\/?([\w-]*)/);
    if (!m) return;
    const to = HASH_ROUTES[m[1] || "home"];
    if (to && window.location.pathname === "/") window.location.replace(to);
  }, []);
  return null;
}

/* ------------------------------------------------------------------ */
/* Mission / vision pillars: one open at a time                        */
/* ------------------------------------------------------------------ */
const STEP_TOP = 130; // where the list is held on laptop+ (just under the floating nav)

/**
 * Pillars under a mission / vision statement. Only one is open at a time; the rest show just their title.
 * Laptop+: the list is held in place and scrolling walks through the pillars, opening each in turn and
 * swapping the held photo beside it (PhotoSwap `group`, slide i + 1). Phones: tap a title to open it.
 */
export function PillarSteps({ group, title, items, dark }: { group: string; title: string; items: { title: string; text?: string }[]; dark?: boolean }) {
  const [active, setActive] = useState(0);
  const outer = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const photo = useRef(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const o = outer.current;
      const p = panel.current;
      if (!o || !p || window.innerWidth < 1024) return;
      const r = o.getBoundingClientRect();
      const distance = Math.max(r.height - p.offsetHeight, 1);
      const progress = (STEP_TOP - r.top) / distance;
      const idx = Math.min(items.length - 1, Math.max(0, Math.floor(progress * items.length)));
      setActive(idx);
      const slide = r.top < window.innerHeight * 0.55 ? idx + 1 : 0;
      if (slide !== photo.current) {
        photo.current = slide;
        showPhoto(group, slide);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [group, items.length]);

  const open = (i: number) => {
    const o = outer.current;
    const p = panel.current;
    if (o && p && window.innerWidth >= 1024) {
      // laptop+: scroll to the middle of that pillar's stretch, the scroll handler opens it
      const r = o.getBoundingClientRect();
      const distance = Math.max(r.height - p.offsetHeight, 1);
      window.scrollTo({ top: window.scrollY + r.top - STEP_TOP + ((i + 0.5) / items.length) * distance, behavior: "smooth" });
    } else setActive(i);
  };

  return (
    <div ref={outer} className="mt-[90px] max-xl:mt-[64px] max-md:mt-[44px] lg:h-[calc(var(--steps)*55vh+min(620px,100vh-170px))]" style={{ "--steps": items.length } as CSSProperties}>
      <div ref={panel} className="lg:sticky lg:min-h-[min(620px,calc(100vh-170px))]" style={{ top: STEP_TOP }}>
        <h3 className={cx("pb-[18px] text-[13px] font-extrabold tracking-[1.4px] uppercase max-md:pb-[14px]", dark ? "text-[#c3d8ec]" : "text-royal")}>{title}</h3>
        <div className={cx("border-b", dark ? "border-white/15" : "border-line")}>
          {items.map((c, i) => {
            const on = i === active;
            return (
              <div key={i} className={cx("border-t", dark ? "border-white/15" : "border-line")}>
                <button
                  type="button"
                  onClick={() => open(i)}
                  aria-expanded={on}
                  className={cx(
                    "flex w-full cursor-pointer items-center justify-between gap-[20px] py-[24px] text-left transition-opacity duration-500 max-md:py-[18px]",
                    on ? "opacity-100" : "opacity-40 hover:opacity-70",
                  )}
                >
                  <span className={cx("t-h4", dark ? "text-white" : "text-brand")}>{c.title}</span>
                  <Chevron className={cx("shrink-0 transition-transform duration-500", on && "rotate-180", dark ? "text-white" : "text-brand")} />
                </button>
                <AnimatePresence initial={false}>
                  {on && c.text && (
                    <motion.div
                      key="text"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="flex min-h-[195px] flex-col justify-end pb-[30px] max-md:min-h-[135px] max-md:pb-[22px]">
                        <p className={cx("t-body max-w-[560px] !text-[17px] !leading-[28px] max-md:!text-[16px] max-md:!leading-[26px]", dark && "!text-white/75")}>{c.text}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Steps: stage cards light up one at a time as the section scrolls past.
   Up to five stages sit in a row on laptop+, where the row is held on screen while the page scrolls: the cards
   start as a staircase (each lower than the one before) and rise into line one by one, each lighting up as it
   lands; the page moves on once the last one is in. Otherwise, and on phones, they stack and light up in turn. */
/* ------------------------------------------------------------------ */
type Step = { title: string; text?: string; tag?: string; meta?: string[] };
const STAIR = 70; // px each later card starts below the one before (laptop+ row)
const PER_CARD = 260; // px of scrolling each card takes while the row is held
const HOLD_TOP = 120; // px from the top of the window where the held section sits (clear of the header)
export function StepsTrack({ steps, head }: { steps: Step[]; head?: ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const n = steps.length;
  const row = n <= 5;
  // Loose (phones, long lists): progress as the list passes through the viewport
  const loose = useScroll({ target: ref, offset: ["start 90%", "end 35%"] }).scrollYProgress;
  // Held (laptop+ row): progress over the scrolling done while the row is pinned
  const { scrollY } = useScroll();
  const held = useMotionValue(0);
  useMotionValueEvent(scrollY, "change", () => {
    const t = track.current;
    if (!t) return;
    const into = HOLD_TOP - t.getBoundingClientRect().top;
    held.set(Math.min(1, Math.max(0, into / (n * PER_CARD))));
  });
  const [active, setActive] = useState(-1);
  const light = (v: number) => setActive(v < 0.04 ? -1 : Math.min(n - 1, Math.floor(v * n)));
  // The staircase only on a laptop+ row, and not for people who ask for less motion
  const calm = useReducedMotion();
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const stair = row && wide && !calm;
  const progress = stair ? held : loose;
  useMotionValueEvent(progress, "change", light);
  const list = (
    <ol ref={ref} className={cx("relative flex flex-col gap-[16px]", row && "lg:grid lg:gap-[24px]")} style={row ? { gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` } : undefined}>
      {steps.map((st, i) => (
        <StepCard key={i} st={st} i={i} n={n} on={i <= active} row={row} stair={stair} progress={progress} />
      ))}
    </ol>
  );
  if (!stair)
    return (
      <>
        {head}
        {list}
      </>
    );
  // The track is the heading and row plus the scrolling they are held for; they stick at HOLD_TOP until it runs out
  return (
    <div ref={track} className="relative">
      <div className="sticky flex flex-col gap-[50px] max-xl:gap-[40px]" style={{ top: HOLD_TOP }}>
        {head}
        {list}
      </div>
      {/* the scroll the row is held for (a spacer, not padding: a sticky box cannot move into its parent's padding) */}
      <div style={{ height: n * PER_CARD + 120 }} aria-hidden />
    </div>
  );
}

function StepCard({ st, i, n, on, row, stair, progress }: { st: Step; i: number; n: number; on: boolean; row: boolean; stair: boolean; progress: MotionValue<number> }) {
  // card i waits in its stair step, then rises into line over its own stretch of the scroll ((i-1)/n → i/n)
  const from = Math.max(0, (i - 1) / n);
  const to = i / n;
  const y = useTransform(progress, [from, to], [i * STAIR, 0]);
  const opacity = useTransform(progress, [from, to], [i ? 0.45 : 1, 1]);
  return (
    <motion.li style={stair && i > 0 ? { y, opacity } : undefined}>
      <div
        className={cx(
          "step-card flex h-full flex-col gap-[14px] rounded-[10px] border p-[32px] transition-[background-color,border-color,box-shadow] duration-500 max-md:gap-[10px] max-md:p-[22px]",
          row && "lg:min-h-[280px]",
          on ? "border-brand bg-brand text-white shadow-[0_30px_60px_-30px_rgba(11,74,125,0.65)]" : "border-transparent bg-cream text-brand",
        )}
      >
        {st.tag && <p className={cx("text-[13px] leading-[16px] font-extrabold tracking-[1.2px] uppercase transition-colors duration-500", on ? "text-[#c3d8ec]" : "text-accent")}>{st.tag}</p>}
        <h3 className="step-title font-serif text-[26px] leading-[34px] font-bold [overflow-wrap:anywhere] max-xl:text-[23px] max-xl:leading-[31px] max-md:text-[20px] max-md:leading-[28px]">{st.title}</h3>
        {st.text && <p className={cx("text-[16px] leading-[26px] transition-colors duration-500 max-md:text-[15px] max-md:leading-[24px]", row && "lg:mt-auto", on ? "text-white/75" : "text-gray")}>{st.text}</p>}
        {st.meta && st.meta.length > 0 && (
          <ul className="flex flex-wrap gap-[8px] pt-[4px]">
            {st.meta.map((m) => (
              <li key={m} className={cx("rounded-[6px] px-[10px] py-[6px] text-[13px] leading-[14px] font-medium", on ? "bg-white/10 text-white" : "bg-cream text-brand")}>
                {m}
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.li>
  );
}

/**
 * Eduvera's big video title: each letter has a white-to-clear fill at 40% opacity, and while the title is on screen
 * a wave lights the letters to full opacity left to right, holds, then dims them right to left, rests, and repeats.
 * Timing measured on eduvera.framer.website: ~0.14s between letters, ~0.3s per letter fade.
 */
export function LetterWaveTitle({ text, className, maxSize = 135 }: { text: string; className?: string; maxSize?: number }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const line = useRef<HTMLSpanElement>(null);
  // One line, sized to the width it has (Eduvera's 135px at most)
  const [size, setSize] = useState(maxSize);
  useEffect(() => {
    const h = ref.current;
    const l = line.current;
    if (!h || !l) return;
    const fit = () => {
      l.style.fontSize = "400px";
      const natural = l.getBoundingClientRect().width;
      l.style.fontSize = "";
      if (natural > 0) setSize(Math.min(maxSize, Math.floor((4000 * 0.995 * h.clientWidth) / natural) / 10));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(h);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, [maxSize, text]);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const n = text.replace(/ /g, "").length;
  const STEP = 0.14;
  const FADE = 0.3;
  const HOLD = 0.25;
  const REST = 1.8;
  const lit = (n - 1) * STEP + FADE + HOLD; // when the dimming wave starts
  const period = lit + (n - 1) * STEP + FADE + REST;
  const fill: CSSProperties = {
    backgroundImage: "linear-gradient(180deg, #fff, rgba(0,0,0,0))",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    WebkitTextFillColor: "transparent",
  };
  const play = inView && !reduce;
  let i = -1;
  return (
    <h2 ref={ref} className={className} style={{ fontSize: size, lineHeight: 1 }} aria-label={text}>
      <span ref={line} className="inline-block whitespace-nowrap">
      {words.map((w, wi) => (
        <Fragment key={wi}>
          <span aria-hidden className="inline-block whitespace-nowrap">
            {[...w].map((ch) => {
              i += 1;
              const rise = i * STEP;
              const fall = lit + (n - 1 - i) * STEP;
              return (
                <motion.span
                  key={i}
                  className="inline-block"
                  style={fill}
                  initial={{ opacity: 0.4 }}
                  animate={play ? { opacity: [0.4, 0.4, 1, 1, 0.4, 0.4] } : { opacity: 0.4 }}
                  transition={
                    play
                      ? {
                          duration: period,
                          times: [0, rise / period, (rise + FADE) / period, fall / period, (fall + FADE) / period, 1],
                          ease: "linear",
                          repeat: Infinity,
                        }
                      : { duration: 0.3 }
                  }
                >
                  {ch}
                </motion.span>
              );
            })}
          </span>
          {wi < words.length - 1 && " "}
        </Fragment>
      ))}
      </span>
    </h2>
  );
}

/* Home admission block: photo left, stepped form right. On laptops and desktops (xl+) the photo
   cross-fades to the step's own photo as the form moves between steps; below xl it stays the first. */
export function InquiryBlock({ photos, form }: { photos: { src: string; alt: string }[]; form: { fields: Field[]; submit: string; steps?: string[]; consent?: string } }) {
  const [at, setAt] = useState(0);
  return (
    <div className="flex w-full justify-between gap-[40px] max-xl:flex-col max-md:gap-[32px]">
      <Reveal delay={0.4} className="relative min-h-[500px] w-[430px] shrink-0 self-stretch overflow-hidden rounded-[10px] max-xl:min-h-0 max-xl:h-[600px] max-xl:w-full max-md:h-[407px]">
        {photos.map((ph, i) => (
          <motion.div
            key={ph.src}
            className={cx("absolute inset-0", i > 0 && "max-xl:hidden", i === 0 && "max-xl:!opacity-100")}
            initial={false}
            animate={{ opacity: i === Math.min(at, photos.length - 1) ? 1 : 0, scale: i === Math.min(at, photos.length - 1) ? 1 : 1.04 }}
            transition={{ duration: 0.6, ease: [0.44, 0, 0.56, 1] }}
          >
            <Img src={ph.src} alt={ph.alt} sizes="(max-width: 1199px) 100vw, 430px" className="h-full w-full object-cover" />
          </motion.div>
        ))}
      </Reveal>
      <Reveal delay={0.6} className="w-[800px] max-w-full max-xl:w-full">
        <SiteForm {...form} onStep={setAt} />
      </Reveal>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section navigation for long pages (program pages)                    */
/* Laptop+: a sticky "Explore" card in the right column with the        */
/* page's sections and Apply / Contact. Below: a sticky row of pills.   */
/* The section being read is highlighted.                               */
/* ------------------------------------------------------------------ */
export function SectionNav({ links, apply, contact, variant }: { links: { label: string; href: string }[]; apply: { label: string; href: string }; contact: { label: string; href: string }; variant: "aside" | "bar" }) {
  const [on, setOn] = useState(links[0]?.href.slice(1) ?? "");
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // The highlighted link is the last section whose top has passed a third of the way down the screen,
    // so sub-sections without their own link (process, documents, merit) keep their parent highlighted
    const ids = links.map((l) => l.href.slice(1));
    const pick = () => {
      const line = window.innerHeight * 0.35;
      let cur = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) cur = id;
      }
      setOn(cur ?? "");
    };
    pick();
    window.addEventListener("scroll", pick, { passive: true });
    window.addEventListener("resize", pick);
    return () => {
      window.removeEventListener("scroll", pick);
      window.removeEventListener("resize", pick);
    };
  }, [links]);
  // Keep the highlighted pill in view on the phone bar
  useEffect(() => {
    if (variant !== "bar") return;
    const a = bar.current?.querySelector<HTMLElement>(`[data-id="${on}"]`);
    if (a && bar.current) bar.current.scrollTo({ left: a.offsetLeft - 20, behavior: "smooth" });
  }, [on, variant]);
  const [barOn, setBarOn] = useState(false);
  useEffect(() => {
    if (variant !== "bar") return;
    const check = () => {
      const end = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
      setBarOn(window.scrollY > window.innerHeight * 0.6 && end > 520);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [variant]);

  if (variant === "bar")
    return (
      // phones and tablets: a floating bar at the bottom, shown once past the hero and hidden again near the footer
      <div
        className={cx(
          "fixed inset-x-[12px] bottom-[12px] z-40 rounded-[12px] border border-line bg-white/92 shadow-[0_18px_40px_-18px_rgba(11,74,125,0.45)] backdrop-blur-[20px] transition-[transform,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)] xl:hidden",
          barOn ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[130%] opacity-0",
        )}
      >
        <div ref={bar} className="no-scrollbar flex gap-[6px] overflow-x-auto p-[7px]">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-id={l.href.slice(1)}
              className={cx("shrink-0 rounded-[8px] px-[14px] py-[9px] text-[13.5px] leading-[16px] font-medium whitespace-nowrap transition-colors", on === l.href.slice(1) ? "bg-brand text-white" : "bg-soft text-brand")}
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    );

  return (
    <nav aria-label="On this page" className="hairline flex flex-col rounded-[16px] bg-white p-[8px] shadow-[0_24px_48px_-24px_rgba(8,50,88,0.25)]">
      <p className="px-[16px] pt-[16px] pb-[10px] text-[12px] leading-[14px] font-semibold tracking-[1.4px] text-gray uppercase">Explore</p>
      <ul className="flex flex-col">
        {links.map((l) => {
          const active = on === l.href.slice(1);
          return (
            <li key={l.href}>
              <a
                href={l.href}
                className={cx(
                  "relative flex items-center rounded-[9px] px-[16px] py-[8px] text-[15px] leading-[20px] font-medium transition-colors",
                  active ? "bg-cream text-brand" : "text-brand/60 hover:bg-soft hover:text-brand",
                )}
              >
                <span className={cx("absolute top-[9px] bottom-[9px] left-[6px] w-[2px] rounded-full bg-accent transition-opacity", active ? "opacity-100" : "opacity-0")} />
                {l.label}
              </a>
            </li>
          );
        })}
      </ul>
      <div className="mt-[10px] flex flex-col gap-[8px] border-t border-line p-[8px] pt-[16px]">
        <p className="px-[8px] pb-[2px] text-[12px] leading-[14px] font-semibold tracking-[1.4px] text-gray uppercase">Get started</p>
        <ArrowButton href={apply.href} label={apply.label} variant="dark" full />
        <Link href={contact.href} className="flex h-[46px] items-center justify-center rounded-[10px] border border-line text-[14px] font-semibold text-brand transition-colors hover:border-brand">
          {contact.label}
        </Link>
      </div>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Program fees: pick a fee type (local, overseas, concessions), see    */
/* its summary and fee items, then open or save the official PDF.       */
/* ------------------------------------------------------------------ */
type FeeType = { key: string; title: string; text: string; rows: string[][]; note?: string };
export function FeePanel({ types, summary, pdf, note }: { types: FeeType[]; summary: string[][]; pdf: { label: string; url: string; size?: string }; note: string[] }) {
  const [pick, setPick] = useState(0);
  const t = types[pick] ?? types[0];
  return (
    <div className="hairline flex flex-col gap-[40px] rounded-[16px] bg-white p-[36px] max-md:gap-[30px] max-md:p-[20px]">
      <div className="flex flex-col gap-[18px]">
        <div className="flex flex-col gap-[8px]">
          <h3 className="text-[24px] leading-[30px] font-semibold tracking-[-0.4px] text-brand">Fee type</h3>
          <p className="t-body">What you pay depends on how you are admitted.</p>
        </div>
        <div role="radiogroup" aria-label="Fee type" className="grid gap-[12px] md:grid-cols-3">
          {types.map((x, i) => {
            const on = i === pick;
            return (
              <button
                key={x.key}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setPick(i)}
                className={cx(
                  "flex cursor-pointer flex-col gap-[8px] rounded-[12px] border p-[20px] text-left transition-[border-color,background-color,box-shadow] duration-300",
                  on ? "border-brand bg-cream shadow-[inset_0_0_0_1px_var(--color-brand)]" : "border-line bg-white hover:border-brand/40",
                )}
              >
                <span className="flex items-center justify-between gap-[10px]">
                  <span className="text-[17px] leading-[22px] font-semibold text-brand">{x.title}</span>
                  <span className={cx("flex size-[18px] shrink-0 items-center justify-center rounded-full border-2 transition-colors", on ? "border-brand" : "border-line")}>
                    <span className={cx("size-[8px] rounded-full bg-brand transition-opacity", on ? "opacity-100" : "opacity-0")} />
                  </span>
                </span>
                <span className="text-[14.5px] leading-[22px] text-gray">{x.text}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div key={t.key} className="flex flex-col gap-[22px] animate-[fade-up_.35s_ease-out]">
        <h3 className="text-[22px] leading-[28px] font-semibold tracking-[-0.3px] text-brand">{t.title} fee summary</h3>
        <dl className="grid gap-x-[24px] gap-y-[10px] sm:grid-cols-[200px_minmax(0,1fr)]">
          {summary.map(([k, v]) => (
            <Fragment key={k}>
              <dt className="text-[15px] leading-[22px] text-gray">{k}</dt>
              <dd className="text-[15px] leading-[22px] font-medium text-brand max-sm:mb-[6px]">{v}</dd>
            </Fragment>
          ))}
        </dl>
        <div className="overflow-hidden rounded-[12px] border border-line">
          <table className="w-full text-left text-[15px] leading-[22px]">
            <thead className="bg-soft text-[12.5px] font-semibold tracking-[0.8px] text-brand uppercase">
              <tr>
                {["Fee", "When it is paid", "Amount"].map((h) => (
                  <th key={h} className="px-[18px] py-[12px] max-md:px-[12px]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.rows.map((r) => (
                <tr key={r[0]} className="border-t border-line">
                  <td className="px-[18px] py-[13px] font-medium text-brand max-md:px-[12px]">{r[0]}</td>
                  <td className="px-[18px] py-[13px] text-gray max-md:px-[12px]">{r[1]}</td>
                  <td className="px-[18px] py-[13px] text-gray max-md:px-[12px]">{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {t.note && <p className="t-body">{t.note}</p>}
      </div>

      {/* Indicative note, then the official PDF to open or save */}
      <div className="flex gap-[14px] rounded-[12px] bg-cream p-[20px]">
        <span className="flex size-[24px] shrink-0 items-center justify-center rounded-full bg-brand text-[13px] font-bold text-white">i</span>
        <div className="flex flex-col gap-[6px]">
          <p className="text-[16px] leading-[24px] font-semibold text-brand">{note[0]}</p>
          {note[1] && <p className="text-[15px] leading-[23px] text-gray">{note[1]}</p>}
        </div>
      </div>
      <div className="flex items-center justify-between gap-[16px] rounded-[12px] border border-line py-[14px] pr-[14px] pl-[20px] max-sm:flex-col max-sm:items-stretch">
        <span className="flex items-center gap-[14px]">
          <span className="flex size-[42px] shrink-0 items-center justify-center rounded-[10px] bg-cream text-[11px] font-extrabold tracking-[0.6px] text-brand">PDF</span>
          <span className="flex flex-col gap-[2px]">
            <span className="text-[16px] leading-[22px] font-semibold text-brand">{pdf.label}</span>
            {pdf.size && <span className="text-[13px] leading-[18px] text-gray">PDF · {pdf.size}</span>}
          </span>
        </span>
        <span className="flex shrink-0 gap-[8px]">
          <a href={pdf.url} target="_blank" rel="noopener noreferrer" className="flex h-[40px] items-center gap-[6px] rounded-[10px] border border-line px-[16px] text-[14px] font-semibold text-brand transition-colors hover:border-brand max-sm:flex-1 max-sm:justify-center">
            View
            <ArrowRight className="size-[12px] -rotate-45" />
          </a>
          <a href={`/api/file?u=${encodeURIComponent(pdf.url)}`} download className="flex h-[40px] items-center gap-[6px] rounded-[10px] bg-brand px-[16px] text-[14px] font-semibold text-white transition-colors hover:bg-deep max-sm:flex-1 max-sm:justify-center">
            Download
            <ArrowRight className="size-[12px] rotate-90" />
          </a>
        </span>
      </div>
    </div>
  );
}

/** Photo carousel: cross-fades every few seconds (paused while hovered), with arrows and dots. */
export function ImageCarousel({ images, sizes, captions }: { images: { src: string; alt: string }[]; sizes?: string; captions?: boolean }) {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const n = images.length;
  const go = (d: number) => setI((v) => (v + d + n) % n);
  useEffect(() => {
    if (hold || n < 2) return;
    const t = setTimeout(() => setI((v) => (v + 1) % n), 4500);
    return () => clearTimeout(t);
  }, [i, hold, n]);
  return (
    <div className="group/car relative h-full w-full" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} aria-roledescription="carousel">
      {images.map((im, k) => (
        <Img key={im.src} src={im.src} alt={im.alt} sizes={sizes} className={cx("absolute inset-0 h-full w-full object-cover transition-opacity duration-700", k === i ? "opacity-100" : "opacity-0")} />
      ))}
      {n > 1 && (
        <>
          <span className={cx("pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent", captions ? "h-[140px]" : "h-[90px]")} aria-hidden />
          {[-1, 1].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => go(d)}
              aria-label={d < 0 ? "Previous photo" : "Next photo"}
              className={cx(
                "absolute top-1/2 flex size-[42px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-[10px] bg-white/90 text-brand opacity-0 shadow-md transition-[opacity,background-color] duration-300 group-hover/car:opacity-100 hover:bg-white focus-visible:opacity-100 max-md:opacity-100 max-md:size-[36px]",
                d < 0 ? "left-[14px]" : "right-[14px]",
              )}
            >
              <ArrowRight className={cx("size-[16px]", d < 0 && "rotate-180")} />
            </button>
          ))}
          {captions && (
            // the photo's name and where we are in the set, bottom left
            <div className="pointer-events-none absolute bottom-[18px] left-[22px] flex items-center gap-[12px] text-white max-md:bottom-[44px] max-md:left-[16px]">
              <span className="shrink-0 font-serif text-[15px] font-bold whitespace-nowrap tabular-nums">
                {String(i + 1).padStart(2, "0")} <span className="text-white/60">/ {String(n).padStart(2, "0")}</span>
              </span>
              <span className="h-[14px] w-px bg-white/40" aria-hidden />
              <span key={i} className="text-[15px] font-medium animate-[fade-up_.4s_ease-out]">{images[i].alt.replace(/ at PMCI$/, "")}</span>
            </div>
          )}
          <div className={cx("absolute bottom-[16px] flex gap-[8px]", captions ? "right-[22px] max-md:right-auto max-md:left-[16px] max-md:bottom-[18px]" : "left-1/2 -translate-x-1/2")}>
            {images.map((im, k) => (
              <button
                key={im.src}
                type="button"
                onClick={() => setI(k)}
                aria-label={`Photo ${k + 1} of ${n}`}
                aria-current={k === i}
                className={cx("h-[8px] cursor-pointer rounded-full transition-[width,background-color] duration-500", k === i ? "w-[26px] bg-white" : "w-[8px] bg-white/55 hover:bg-white/80")}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/** A section folded under a heading: click the heading to open or close it. */
export function Fold({ title, text, children, open: start = false }: { title: string; text?: string; children: ReactNode; open?: boolean }) {
  const [open, setOpen] = useState(start);
  const id = useId();
  return (
    <div className={cx("overflow-hidden rounded-[12px] border bg-white transition-colors duration-300", open ? "border-brand/30" : "border-line")}>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)} className="flex w-full cursor-pointer items-center justify-between gap-[16px] px-[24px] py-[20px] text-left max-md:px-[18px]">
        <span className="flex flex-col gap-[4px]">
          <span className="text-[20px] leading-[26px] font-semibold tracking-[-0.3px] text-brand max-md:text-[18px]">{title}</span>
          {text && <span className="text-[14.5px] leading-[21px] text-gray">{text}</span>}
        </span>
        <span className={cx("flex size-[36px] shrink-0 items-center justify-center rounded-[8px] transition-colors duration-300", open ? "bg-brand text-white" : "bg-cream text-brand")} aria-hidden>
          <svg viewBox="0 0 16 16" className={cx("size-[14px] transition-transform duration-300", open && "rotate-45")} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><path d="M8 2v12M2 8h12" /></svg>
        </span>
      </button>
      <div id={id} className={cx("grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,1,.36,1)]", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
        <div className="fold-body min-h-0 overflow-hidden">
          <div className="border-t border-line p-[24px] max-md:p-[16px]">{children}</div>
        </div>
      </div>
    </div>
  );
}

/** Tabs: a row of labels with an underline on the chosen one, its panel below (arrow keys move between tabs). */
export function Tabs({ tabs }: { tabs: { label: string; content: ReactNode }[] }) {
  const [on, setOnRaw] = useState(0);
  const [dir, setDir] = useState(0);
  const base = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const list = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const setOn = (n: number) => {
    setDir(n > on ? 1 : n < on ? -1 : 0);
    setOnRaw(n);
    // keep the chosen tab in view when the row scrolls (phones)
    const b = refs.current[n];
    if (b && list.current) list.current.scrollTo({ left: b.offsetLeft - 16, behavior: "smooth" });
  };
  const move = (d: number) => {
    const n = (on + d + tabs.length) % tabs.length;
    setOn(n);
    refs.current[n]?.focus();
  };
  return (
    <div className="flex flex-col gap-[28px] max-md:gap-[22px]">
      <div ref={list} role="tablist" className="no-scrollbar relative flex gap-[6px] overflow-x-auto border-b border-line">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${base}-t${i}`}
            aria-selected={i === on}
            aria-controls={`${base}-p${i}`}
            tabIndex={i === on ? 0 : -1}
            onClick={() => setOn(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") move(1);
              if (e.key === "ArrowLeft") move(-1);
            }}
            className={cx(
              "relative shrink-0 cursor-pointer px-[16px] pt-[6px] pb-[14px] text-[15.5px] leading-[20px] font-semibold whitespace-nowrap transition-colors duration-300 max-md:px-[12px] max-md:text-[14.5px]",
              i === on ? "text-brand" : "text-gray hover:text-brand",
            )}
          >
            {t.label}
            <span className={cx("absolute inset-x-0 -bottom-px h-[3px] rounded-full bg-brand transition-transform duration-300", i === on ? "scale-x-100" : "scale-x-0")} aria-hidden />
          </button>
        ))}
      </div>
      {/* swipe left / right on the panel to change tab */}
      <div
        className="overflow-hidden"
        onTouchStart={(e) => {
          touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }}
        onTouchEnd={(e) => {
          const t = touch.current;
          touch.current = null;
          if (!t) return;
          const dx = e.changedTouches[0].clientX - t.x;
          const dy = e.changedTouches[0].clientY - t.y;
          if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
          const n = on + (dx < 0 ? 1 : -1);
          if (n >= 0 && n < tabs.length) setOn(n);
        }}
      >
        {tabs.map((t, i) => (
          <div
            key={t.label}
            role="tabpanel"
            id={`${base}-p${i}`}
            aria-labelledby={`${base}-t${i}`}
            hidden={i !== on}
            className={dir > 0 ? "animate-[tab-in-right_.4s_cubic-bezier(.22,1,.36,1)]" : dir < 0 ? "animate-[tab-in-left_.4s_cubic-bezier(.22,1,.36,1)]" : "animate-[fade-up_.35s_ease-out]"}
          >
            {t.content}
          </div>
        ))}
      </div>
      {/* phones: where you are, and that you can swipe */}
      <div className="flex items-center justify-center gap-[6px] md:hidden" aria-hidden>
        {tabs.map((t, i) => (
          <button key={t.label} type="button" tabIndex={-1} onClick={() => setOn(i)} className={cx("h-[6px] cursor-pointer rounded-full transition-all duration-300", i === on ? "w-[22px] bg-brand" : "w-[6px] bg-line")} />
        ))}
      </div>
    </div>
  );
}

/** Folds with an "Expand all" switch; a fold whose id is in the address (#merit) opens and comes into view. */
export function FoldGroup({ title, items, expand, collapse }: { title: string; items: { id: string; title: string; text?: string; content: ReactNode }[]; expand: string; collapse: string }) {
  const [open, setOpen] = useState<string[]>([]);
  const all = open.length === items.length;
  useEffect(() => {
    const go = () => {
      const h = decodeURIComponent(location.hash.slice(1));
      if (!items.some((x) => x.id === h)) return;
      setOpen((o) => (o.includes(h) ? o : [...o, h]));
      setTimeout(() => document.getElementById(h)?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    };
    go();
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, [items]);
  return (
    <div className="flex flex-col gap-[18px]">
      <div className="flex items-end justify-between gap-[16px]">
        <h3 className="text-[24px] leading-[30px] font-semibold tracking-[-0.4px] text-brand max-md:text-[20px] max-md:leading-[26px]">{title}</h3>
        <button type="button" onClick={() => setOpen(all ? [] : items.map((x) => x.id))} className="flex shrink-0 cursor-pointer items-center gap-[8px] text-[14px] font-semibold text-brand hover:text-accent">
          {all ? collapse : expand}
          <span className={cx("flex size-[22px] items-center justify-center rounded-full bg-brand text-white transition-transform duration-300", all && "rotate-180")} aria-hidden>
            <svg viewBox="0 0 16 16" className="size-[11px]" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 6l4 4 4-4" /></svg>
          </span>
        </button>
      </div>
      <div className="flex flex-col gap-[12px]">
        {items.map((x) => {
          const isOpen = open.includes(x.id);
          return (
            <div key={x.id} id={x.id} className={cx("scroll-mt-[110px] overflow-hidden rounded-[12px] border bg-white transition-colors duration-300", isOpen ? "border-brand/30" : "border-line")}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${x.id}-body`}
                onClick={() => setOpen((o) => (o.includes(x.id) ? o.filter((k) => k !== x.id) : [...o, x.id]))}
                className="flex w-full cursor-pointer items-center justify-between gap-[16px] px-[24px] py-[18px] text-left max-md:px-[18px]"
              >
                <span className="flex flex-col gap-[3px]">
                  <span className="text-[18px] leading-[24px] font-semibold text-brand">{x.title}</span>
                  {x.text && <span className="text-[14px] leading-[20px] text-gray">{x.text}</span>}
                </span>
                <span className={cx("flex size-[34px] shrink-0 items-center justify-center rounded-[8px] transition-colors duration-300", isOpen ? "bg-brand text-white" : "bg-cream text-brand")} aria-hidden>
                  <svg viewBox="0 0 16 16" className={cx("size-[13px] transition-transform duration-300", isOpen && "rotate-180")} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 6l4 4 4-4" /></svg>
                </span>
              </button>
              <div id={`${x.id}-body`} className={cx("grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,1,.36,1)]", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                <div className="fold-body min-h-0 overflow-hidden">
                  <div className="border-t border-line p-[24px] max-md:p-[16px]">{x.content}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Licensing route: when it comes into view a line draws down through the steps, and each step lights up as the line
 * reaches it (the last one, the goal, gets a ring).
 */
export function RouteSteps({ title, steps }: { title: string; steps: string[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const [go, setGo] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setGo(true), io.disconnect()), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const each = 0.55;
  return (
    <div className="relative flex h-full flex-col gap-[24px] overflow-hidden rounded-[12px] bg-brand p-[30px] text-white max-md:p-[22px]">
      <span className="absolute -right-[70px] -bottom-[70px] size-[220px] rounded-full border-[26px] border-white/[0.04]" aria-hidden />
      <p className="text-[13px] leading-[16px] font-extrabold tracking-[1.2px] text-[#c3d8ec] uppercase">{title}</p>
      <ol ref={ref} className="relative flex flex-col gap-[26px]">
        <span className="absolute top-[15px] bottom-[15px] left-[15px] w-[2px] rounded-full bg-white/15" aria-hidden />
        <span
          className="absolute top-[15px] bottom-[15px] left-[15px] w-[2px] origin-top rounded-full bg-white"
          style={{ transform: `scaleY(${go ? 1 : 0})`, transition: `transform ${each * (steps.length - 1)}s linear 0.2s` }}
          aria-hidden
        />
        {steps.map((st, i) => {
          const last = i === steps.length - 1;
          const delay = `${0.2 + i * each}s`;
          return (
            <li key={st} className="relative flex items-center gap-[16px]">
              <span
                className={cx("relative flex size-[32px] shrink-0 items-center justify-center rounded-full border-2 text-[13px] font-bold transition-[background-color,color,border-color,box-shadow] duration-500", go ? "border-white bg-white text-brand" : "border-white/30 bg-brand text-white/50", go && last && "shadow-[0_0_0_6px_rgba(255,255,255,0.18)]")}
                style={{ transitionDelay: delay }}
              >
                {last ? (
                  <svg viewBox="0 0 20 20" className="size-[14px]" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4.5 10.5l3.5 3.5 7.5-8" /></svg>
                ) : (
                  i + 1
                )}
              </span>
              <span className={cx("text-[16.5px] leading-[22px] font-medium transition-[opacity,transform] duration-500", go ? "translate-x-0 opacity-100" : "translate-x-[-10px] opacity-40")} style={{ transitionDelay: delay }}>
                {st}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/**
 * Course map: the years as stops on one track (the line fills up to the chosen year), and under it the chosen year:
 * a simple calendar bar for that year (teaching then the professional exam, or its two semesters) beside its subjects.
 */
export function CourseMap({ years, character }: { years: MapYear[]; character?: string }) {
  const [on, setOn] = useState(0);
  const mapRef = useRef<HTMLDivElement>(null);
  // on narrow screens the map scrolls sideways: keep the chosen stop in view
  useEffect(() => {
    const box = mapRef.current;
    const pin = box?.querySelectorAll<HTMLElement>("button[aria-pressed]")[on];
    if (!box || !pin || box.scrollWidth <= box.clientWidth) return;
    box.scrollTo({ left: pin.offsetLeft - box.clientWidth / 2, behavior: "smooth" });
  }, [on]);
  const y = years[on];
  const n = years.length;
  // the road: stops spread across the map, alternating high and low, joined by smooth S-bends
  const W = 1000;
  const H = 400;
  const pts: [number, number][] = years.map((_, i) => [100 + (i * (W - 200)) / Math.max(1, n - 1), i % 2 ? 202 : 292]);
  const road = pts.reduce((d: string, [x, yy], i) => {
    if (i === 0) return `M ${x} ${yy}`;
    const [px, py] = pts[i - 1];
    const mx = (px + x) / 2;
    return `${d} C ${mx} ${py}, ${mx} ${yy}, ${x} ${yy}`;
  }, "");
  // the student walks the road: measure where each stop sits along it, then walk from stop to stop
  const roadRef = useRef<SVGPathElement>(null);
  const stops = useRef<number[]>([]);
  const [walk, setWalk] = useState<{ len: number; x: number; y: number; dir: number; moving: boolean; t: number } | null>(null);
  const cur = useRef(0);
  useEffect(() => {
    const p = roadRef.current;
    if (!p) return;
    const total = p.getTotalLength();
    stops.current = pts.map(([sx, sy]) => {
      let best = 0;
      let dist = Infinity;
      for (let l = 0; l <= total; l += total / 600) {
        const q = p.getPointAtLength(l);
        const d = (q.x - sx) ** 2 + (q.y - sy) ** 2;
        if (d < dist) {
          dist = d;
          best = l;
        }
      }
      return best;
    });
    const start = stops.current[on] ?? 0;
    const q = p.getPointAtLength(start);
    cur.current = start;
    setWalk({ len: start, x: q.x, y: q.y, dir: 1, moving: false, t: 0 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [road]);
  useEffect(() => {
    const p = roadRef.current;
    const to = stops.current[on];
    if (!p || to === undefined) return;
    const from = cur.current;
    if (Math.abs(to - from) < 1) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dur = reduce ? 1 : 700 + Math.abs(to - from) * 2.2;
    const dir = to > from ? 1 : -1;
    let raf = 0;
    const t0 = performance.now();
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / dur);
      const e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
      const len = from + (to - from) * e;
      const q = p.getPointAtLength(len);
      cur.current = len;
      setWalk({ len, x: q.x, y: q.y, dir, moving: k < 1, t: now });
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [on]);
  const total = roadRef.current?.getTotalLength() ?? 1;
  // outfit for the stop the student is at (or walking towards)
  // the outfit changes when the student reaches a stop, not when one is chosen
  const atStop = useRef(on);
  if (walk) {
    const near = stops.current.findIndex((l) => Math.abs(l - walk.len) < 22);
    if (near >= 0) atStop.current = near;
  }
  const stage = atStop.current === 0 ? 0 : atStop.current === n - 1 ? 3 : atStop.current === 1 ? 1 : 2;
  return (
    <>
    <CourseMapMobile years={years} character={character} />
    <div className="hairline flex flex-col overflow-hidden rounded-[14px] bg-white max-lg:hidden">
      {/* the map: a winding road over dotted map paper, a pin for each year, labels above and below the road */}
      <div ref={mapRef} className="no-scrollbar overflow-x-auto py-[6px] max-lg:py-[26px] bg-[radial-gradient(rgba(11,74,125,0.09)_1px,transparent_1px)] [background-size:18px_18px]">
        <div className="relative mx-auto min-w-[700px] px-[10px]" style={{ aspectRatio: `${W} / ${H}` }}>
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
            {/* a proper road: kerb, tarmac, the stretch already travelled in blue, white centre dashes */}
            <path ref={roadRef} d={road} fill="none" stroke="#cfdbe7" strokeWidth={34} strokeLinecap="round" />
            <path d={road} fill="none" stroke="#e8eff6" strokeWidth={28} strokeLinecap="round" />
            <path
              d={road}
              fill="none"
              stroke="var(--color-brand)"
              strokeWidth={28}
              strokeLinecap="round"
              strokeDasharray={`${walk ? walk.len : 0} ${total * 2}`}
            />
            <path d={road} fill="none" stroke="#fff" strokeWidth={2.5} strokeDasharray="14 14" strokeLinecap="round" opacity={0.9} />
            {walk && <Student x={walk.x} y={walk.y} dir={walk.dir} moving={walk.moving} t={walk.t} stage={stage} kind={character} />}
          </svg>
          {pts.map(([x, y], i) => {
            const done = i < on;
            const cur = i === on;
            const up = i % 2 === 1;
            const last = i === n - 1;
            const yr = years[i];
            return (
              <button
                key={i}
                type="button"
                onClick={() => setOn(i)}
                aria-pressed={cur}
                className="group absolute z-[1] flex w-[140px] cursor-pointer flex-col items-center gap-[10px] text-center transition-transform duration-500"
                style={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%`, transform: `translate(-50%, ${up ? (cur ? "calc(-100% - 84px)" : "calc(-100% + 22px)") : "-22px"})`, flexDirection: up ? "column-reverse" : "column" }}
              >
                <span
                  className={cx(
                    "relative z-[1] flex size-[44px] items-center justify-center rounded-full border-[3px] font-serif text-[16px] font-bold transition-all duration-500",
                    cur ? "scale-75 border-white bg-brand text-white opacity-0" : done ? "border-white bg-brand/85 text-white shadow-md" : "border-white bg-white text-gray shadow-[0_4px_14px_-6px_rgba(11,74,125,0.35)] group-hover:text-brand",
                  )}
                >
                  {last ? (
                    <svg viewBox="0 0 24 24" className="size-[20px]" fill="currentColor" aria-hidden><path d="M12 3 1 8.5 12 14l9-4.5V16h2V8.5z" /><path d="M5 12.2V16c0 1.9 3.1 3.5 7 3.5s7-1.6 7-3.5v-3.8L12 15.8z" /></svg>
                  ) : (
                    i + 1
                  )}
                </span>
                <span className="flex flex-col gap-[2px] rounded-[8px] bg-white/85 px-[8px] py-[4px] backdrop-blur-[2px]">
                  <span className={cx("text-[11.5px] font-semibold tracking-[0.8px] uppercase transition-colors", cur ? "text-accent" : "text-gray")}>{yr.tag ?? `Year ${i + 1}`}</span>
                  <span className={cx("line-clamp-2 text-[14px] leading-[18px] font-semibold transition-colors", cur ? "text-brand" : "text-brand/55 group-hover:text-brand")}>{yr.title}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* the chosen year: its months, phases and subjects as a planner */}
      <div key={on} className="flex flex-col gap-[22px] border-t border-line bg-soft p-[30px] animate-[fade-up_.4s_ease-out]">
        <div className="flex items-end justify-between gap-[24px]">
          <div className="flex flex-col gap-[8px]">
            <p className="flex items-center gap-[10px] text-[14px]">
              <span className="text-accent">{y.tag}</span>
              {y.footer && <span className="size-[5px] bg-line" aria-hidden />}
              {y.footer && <span className="text-gray">{y.footer}</span>}
            </p>
            <h3 className="text-[28px] leading-[34px] font-semibold tracking-[-0.6px] text-brand">{y.title}</h3>
          </div>
          <div className="flex shrink-0 gap-[8px]">
            {[-1, 1].map((d) => {
              const to = on + d;
              const off = to < 0 || to >= n;
              return (
                <button
                  key={d}
                  type="button"
                  disabled={off}
                  onClick={() => setOn(to)}
                  aria-label={d < 0 ? "Previous year" : "Next year"}
                  className="flex size-[40px] cursor-pointer items-center justify-center rounded-[10px] border border-line bg-white text-brand transition-colors hover:border-brand disabled:cursor-default disabled:opacity-35 disabled:hover:border-line"
                >
                  <ArrowRight className={cx("size-[14px]", d < 0 && "rotate-180")} />
                </button>
              );
            })}
          </div>
        </div>
        {/* the year's courses at a glance */}
        {(() => {
          const { main, other } = splitSubjects(y);
          return (
            <div className="hairline grid gap-[18px] rounded-[12px] bg-white px-[20px] py-[16px] md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:gap-[28px]">
              <div className="flex flex-col gap-[10px]">
                <p className="text-[11.5px] font-semibold tracking-[0.8px] text-gray uppercase">Main courses · {main.length}</p>
                <div className="flex flex-wrap gap-[6px]">
                  {main.map((it) => (
                    <span key={it} className="flex items-center gap-[8px] rounded-[8px] bg-cream px-[11px] py-[7px] text-[13.5px] leading-[17px] font-semibold text-brand">
                      <span className="size-[6px] bg-gold" aria-hidden />
                      {it}
                    </span>
                  ))}
                </div>
              </div>
              {other.length > 0 && (
                <div className="flex flex-col gap-[10px] md:border-l md:border-line md:pl-[28px]">
                  <p className="text-[11.5px] font-semibold tracking-[0.8px] text-gray uppercase">Also studied</p>
                  <div className="flex flex-wrap gap-[6px]">
                    {other.map((it) => (
                      <span key={it} className="rounded-[8px] border border-line px-[10px] py-[6px] text-[13px] leading-[17px] text-brand/80">{it}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })()}
        <YearPlan footer={y.footer} items={y.items ?? []} modules={y.modules} />
      </div>
    </div>
    </>
  );
}

type MapYear = { tag?: string; title: string; items?: string[]; footer?: string; modules?: { name: string; from: number; to: number; clinical?: boolean }[]; other?: string[] };

// Supporting subjects (taught and assessed, but not the year's main courses)
const OTHER_SUBJECT = /Islamiat|Pakistan Studies|English|Computer|Behavioural|Communication|Ethics|Research/i;
/** A year's main courses and its other subjects. */
function splitSubjects(y: MapYear) {
  const items = y.items ?? [];
  return { main: items.filter((s) => !OTHER_SUBJECT.test(s)), other: [...items.filter((s) => OTHER_SUBJECT.test(s)), ...(y.other ?? [])] };
}

/** The chosen year's courses, for the popover on the map (desktop) and the callout (phones). */
function YearCourses({ y, compact, side }: { y: MapYear; compact?: boolean; side?: boolean }) {
  const { main, other } = splitSubjects(y);
  return (
    <div className={cx("gap-[10px]", side ? "grid grid-cols-[1fr_1fr] gap-x-[18px]" : "flex flex-col")}>
      <div className="flex flex-col gap-[6px]">
        <p className="text-[11px] font-semibold tracking-[0.8px] text-gray uppercase">Main courses</p>
        <ul className={cx("grid gap-x-[14px] gap-y-[5px]", !compact && !side && main.length > 3 && "grid-cols-2")}>
          {main.map((it) => (
            <li key={it} className="flex items-start gap-[8px]">
              <span className="mt-[5px] size-[6px] shrink-0 bg-gold" aria-hidden />
              <span className="text-[13px] leading-[17px] font-medium text-brand">{it}</span>
            </li>
          ))}
        </ul>
      </div>
      {other.length > 0 && (
        <div className="flex flex-col gap-[6px]">
          <p className="text-[11px] font-semibold tracking-[0.8px] text-gray uppercase">Also studied</p>
          <div className="flex flex-wrap gap-[5px]">
            {other.map((it) => (
              <span key={it} className="rounded-[6px] bg-soft px-[8px] py-[3px] text-[12px] leading-[16px] text-brand/80">{it}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
type PhaseKind = "teach" | "clinical" | "break" | "test" | "exam";
type Phase = { label: string; short?: string; from: number; to: number; kind: PhaseKind };

/**
 * An indicative academic calendar for one year. Annual (MBBS, BDS): October start, two terms, send-ups, prep leave,
 * then the professional exam. Semester programs: September start, two semesters each ending in exams; the year's
 * subjects are shared between its two semesters.
 */
type PlanRow = { name: string; spans: number[][]; exam?: number[]; clinical?: boolean };
function yearCalendar(footer: string | undefined, items: string[], modules?: MapYear["modules"]): { months: string[]; phases: Phase[]; rows: PlanRow[]; byModule: boolean } {
  const sem = footer?.match(/Semesters?\s+(\d+)\s*[–-]\s*(\d+)/);
  if (sem) {
    const months = ["Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];
    const intern = /intern/i.test(footer ?? "");
    const phases: Phase[] = [
      { label: `Semester ${sem[1]}`, from: 0, to: 3, kind: "teach" },
      { label: "Semester exams", short: "Exams", from: 4, to: 4, kind: "exam" },
      { label: `Semester ${sem[2]}`, from: 5, to: 8, kind: "teach" },
      { label: "Semester exams", short: "Exams", from: 9, to: 9, kind: "exam" },
      intern ? { label: "Internship", from: 10, to: 11, kind: "clinical" } : { label: "Summer break", from: 10, to: 11, kind: "break" },
    ];
    const half = Math.ceil(items.length / 2);
    const rows = items.map((name, i) => (i < half ? { name, spans: [[0, 3]], exam: [4, 4] } : { name, spans: [[5, 8]], exam: [9, 9] }));
    return { months, phases, rows, byModule: false };
  }
  const months = ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"];
  const phases: Phase[] = [
    { label: "Term 1", from: 0, to: 2, kind: "teach" },
    { label: "Winter break", short: "Break", from: 3, to: 3, kind: "break" },
    { label: "Term 2", from: 4, to: 7, kind: "teach" },
    { label: "Send-up tests", short: "Tests", from: 8, to: 8, kind: "test" },
    { label: "Preparation leave", short: "Prep", from: 9, to: 9, kind: "break" },
    { label: footer ?? "Annual exam", short: "Prof. exam", from: 10, to: 11, kind: "exam" },
  ];
  // with modules, each module is a block of months (clinical rotations run alongside); otherwise subjects run all year
  if (modules?.some((m) => !m.clinical)) return { months, phases, rows: modules.map((m) => ({ name: m.name, spans: [[m.from, m.to]], clinical: m.clinical })), byModule: true };
  const rows: PlanRow[] = items.map((name) => ({ name, spans: [[0, 2], [4, 8]], exam: [10, 11] }));
  // rotations (clinics, skills labs) run alongside the subjects
  for (const m of modules ?? []) rows.push({ name: m.name, spans: [[m.from, m.to]], clinical: true });
  return { months, phases, rows, byModule: false };
}

const PHASE_TONE: Record<PhaseKind, string> = {
  teach: "bg-cream text-brand",
  clinical: "bg-[#cfdeec] text-brand",
  break: "bg-[repeating-linear-gradient(135deg,#f1f4f7_0_5px,#e4eaf0_5px_10px)] text-gray",
  test: "bg-[#c3d8ec] text-brand",
  exam: "bg-brand text-white",
};

/** The year as a planner: months across, the phases, then one row per subject (teaching bar, exam bar). */
function YearPlan({ footer, items, modules }: { footer?: string; items: string[]; modules?: MapYear["modules"] }) {
  const cal = yearCalendar(footer, items, modules);
  const cols = { gridTemplateColumns: "minmax(210px, 240px) repeat(12, minmax(0, 1fr))" };
  const at = (a: number, b: number) => ({ gridColumn: `${a + 2} / ${b + 3}`, gridRow: 1 });
  return (
    <div className="flex flex-col gap-[12px]">
      <div className="hairline no-scrollbar overflow-x-auto rounded-[12px] bg-white">
        <div className="relative min-w-[760px]">
          {/* month guide lines */}
          <div className="pointer-events-none absolute inset-0 grid" style={cols} aria-hidden>
            <span />
            {cal.months.map((m, i) => (
              <span key={m} className={cx(i > 0 && "border-l border-line/50")} />
            ))}
          </div>
          <div className="relative grid border-b border-line" style={cols}>
            <span className="px-[18px] py-[12px] text-[11.5px] font-semibold tracking-[0.8px] text-gray uppercase">Month</span>
            {cal.months.map((m) => (
              <span key={m} className="py-[12px] text-center text-[13px] font-semibold text-brand">{m}</span>
            ))}
          </div>
          <div className="relative grid items-center border-b border-line py-[10px]" style={cols}>
            <span className="px-[18px] text-[11.5px] font-semibold tracking-[0.8px] text-gray uppercase" style={{ gridColumn: 1, gridRow: 1 }}>Phase</span>
            {cal.phases.map((p) => (
              <span key={p.label + p.from} title={p.label} className={cx("mx-[3px] truncate rounded-[6px] px-[4px] py-[7px] text-center text-[12px] leading-[15px] font-semibold", PHASE_TONE[p.kind])} style={at(p.from, p.to)}>
                {p.short ?? p.label}
              </span>
            ))}
          </div>
          <div className="relative flex flex-col py-[6px]">
            <p className="px-[18px] pt-[8px] pb-[2px] text-[11.5px] font-semibold tracking-[0.8px] text-gray uppercase">{cal.byModule ? "Modules & rotations" : cal.rows.some((r) => r.clinical) ? "Subjects & rotations" : "Subjects"}</p>
            {cal.rows.map((r) => (
              <div key={r.name} className="grid min-h-[38px] items-center rounded-[8px] py-[6px] transition-colors hover:bg-soft" style={cols}>
                <span className="flex items-start gap-[10px] px-[18px] text-[14px] leading-[18px] font-semibold text-brand" style={{ gridColumn: 1, gridRow: 1 }}>
                  <span className={cx("mt-[6px] size-[7px] shrink-0", r.clinical ? "rounded-full bg-accent" : "bg-gold")} aria-hidden />
                  {r.name}
                </span>
                {r.spans.map(([a, b]) =>
                  cal.byModule || r.clinical ? (
                    // a module is a labelled block of months
                    <span
                      key={a}
                      className={cx("mx-[3px] flex h-[26px] items-center truncate rounded-[6px] px-[8px] text-[11.5px] font-semibold", r.clinical ? "border border-dashed border-accent/50 bg-white text-accent" : "bg-[#d3e1ee] text-brand")}
                      style={at(a, b)}
                    >
                      {b - a >= 1 ? r.name.replace(/\s*\(.*\)$/, "") : ""}
                    </span>
                  ) : (
                    <span key={a} className="mx-[4px] h-[8px] rounded-full bg-[#b9cde0]" style={at(a, b)} />
                  ),
                )}
                {r.exam && <span className="mx-[4px] h-[8px] rounded-full bg-brand" style={at(r.exam[0], r.exam[1])} />}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-[24px] gap-y-[8px] text-[12.5px] text-gray">
        <div className="flex flex-wrap gap-x-[18px] gap-y-[6px]">
          {cal.byModule ? (
            <>
              <span className="flex items-center gap-[7px]"><span className="h-[10px] w-[18px] rounded-[3px] bg-[#d3e1ee]" />Module</span>
              <span className="flex items-center gap-[7px]"><span className="h-[10px] w-[18px] rounded-[3px] border border-dashed border-accent/60" />Ward rotations</span>
              <span className="flex items-center gap-[7px]"><span className="h-[10px] w-[18px] rounded-[3px] bg-brand" />Professional exam</span>
            </>
          ) : (
            <>
              <span className="flex items-center gap-[7px]"><span className="h-[6px] w-[18px] rounded-full bg-[#b9cde0]" />Teaching & clinical</span>
              <span className="flex items-center gap-[7px]"><span className="h-[6px] w-[18px] rounded-full bg-brand" />Examined</span>
            </>
          )}
          <span className="flex items-center gap-[7px]"><span className="size-[10px] rounded-[2px] bg-[repeating-linear-gradient(135deg,#f1f4f7_0_3px,#dfe6ee_3px_6px)]" />Break</span>
        </div>
        <span>Indicative calendar. Exact dates are announced by PMCI each session.</span>
      </div>
    </div>
  );
}

/** The year's months as a thin strip with initials (for the phone map). */
function MonthStrip({ footer, items }: { footer?: string; items: string[] }) {
  const cal = yearCalendar(footer, items);
  const kindAt = (i: number) => cal.phases.find((p) => i >= p.from && i <= p.to)?.kind ?? "teach";
  const exam = cal.phases.filter((p) => p.kind === "exam");
  return (
    <div className="flex flex-col gap-[6px]">
      <div className="grid grid-cols-12 gap-[2px]">
        {cal.months.map((m, i) => (
          <span key={m} className="flex flex-col items-center gap-[3px]">
            <span className={cx("h-[8px] w-full rounded-[2px]", PHASE_TONE[kindAt(i)].split(" ")[0])} />
            <span className="text-[10px] text-gray">{m[0]}</span>
          </span>
        ))}
      </div>
      <p className="text-[12px] leading-[16px] text-gray">
        {exam.map((p) => (p.from === p.to ? cal.months[p.from] : `${cal.months[p.from]}–${cal.months[p.to]}`)).join(" & ")}: {exam.length > 1 ? "semester exams" : exam[0]?.label}
      </p>
    </div>
  );
}

/**
 * Phones: the same map, running down the page. A winding road on the left with a pin for each year; the year
 * nearest the middle of the screen opens as a callout beside its pin, the road fills down to it, the rest blur back.
 */
function CourseMapMobile({ years, character }: { years: MapYear[]; character?: string }) {
  const n = years.length;
  const STEP = 370;
  const TOP = 34;
  const [tail, setTail] = useState(300);
  const H = TOP + (n - 1) * STEP + tail;
  // the road winds in a band on the left; pins sit on it, alternating in and out
  const RW = 92;
  const pts: [number, number][] = years.map((_, i) => [i % 2 ? 66 : 26, TOP + i * STEP]);
  const road = pts.reduce((d: string, [x, yy], i) => {
    if (i === 0) return `M ${x} ${yy}`;
    const [px, py] = pts[i - 1];
    return `${d} C ${px} ${py + STEP * 0.55}, ${x} ${yy - STEP * 0.55}, ${x} ${yy}`;
  }, "");
  const [on, setOn] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  // the student walks down the road with the scroll: where the reading line meets the road
  const roadRef = useRef<SVGPathElement>(null);
  const table = useRef<{ l: number; y: number }[]>([]);
  const stopLens = useRef<number[]>([]);
  const [walk, setWalk] = useState<{ len: number; x: number; y: number; dir: number; moving: boolean } | null>(null);
  const still = useRef(0);
  useEffect(() => {
    const p = roadRef.current;
    if (p) {
      const total = p.getTotalLength();
      table.current = [];
      for (let l = 0; l <= total; l += 2) table.current.push({ l, y: p.getPointAtLength(l).y });
      stopLens.current = pts.map(([, sy]) => (table.current.find((r) => r.y >= sy - 0.5) ?? table.current[table.current.length - 1]).l);
    }
    let raf = 0;
    const pick = () => {
      raf = 0;
      const el = box.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top;
      const mid = window.innerHeight * 0.38;
      let best = 0;
      let dist = Infinity;
      for (let i = 0; i < n; i++) {
        const d = Math.abs(top + TOP + i * STEP - mid);
        if (d < dist) {
          dist = d;
          best = i;
        }
      }
      setOn(best);
      const p = roadRef.current;
      if (p && table.current.length) {
        const ty = Math.min(TOP + (n - 1) * STEP, Math.max(TOP, mid - top));
        const row = table.current.find((r) => r.y >= ty) ?? table.current[table.current.length - 1];
        const q = p.getPointAtLength(row.l);
        setWalk((w) => ({ len: row.l, x: q.x, y: q.y, dir: w && Math.abs(q.x - w.x) > 0.3 ? (q.x > w.x ? 1 : -1) : (w?.dir ?? 1), moving: !!w && Math.abs(row.l - w.len) > 0.5 }));
        window.clearTimeout(still.current);
        still.current = window.setTimeout(() => setWalk((w) => w && { ...w, moving: false }), 180);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(pick);
    };
    pick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      window.clearTimeout(still.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n, road]);
  // outfit: the last stop the student has reached
  let reached = 0;
  if (walk) stopLens.current.forEach((l, i) => {
    if (walk.len >= l - 14) reached = i;
  });
  const stage = reached === 0 ? 0 : reached === n - 1 ? 3 : reached === 1 ? 1 : 2;
  const callout = (y: MapYear, i: number) => (
    // a speech bubble from the student: its tail points back at them
    <div key={`c${i}`} className="relative origin-top-left animate-[bubble-in_.4s_cubic-bezier(.22,1,.36,1)] rounded-[18px] bg-white px-[15px] py-[14px] shadow-[0_24px_48px_-24px_rgba(11,74,125,0.5)] ring-1 ring-line">
      <span className="absolute top-[22px] -left-[8px] size-[16px] rotate-45 rounded-bl-[4px] border-b border-l border-line bg-white" aria-hidden />
      <p className="text-[11.5px] font-semibold tracking-[0.8px] text-accent uppercase">{y.tag ?? `Year ${i + 1}`}</p>
      <h3 className="mt-[2px] text-[18px] leading-[23px] font-semibold text-brand">{y.title}</h3>
      <div className="mt-[12px]">
        <MonthStrip footer={y.footer} items={y.items ?? []} />
      </div>
      <div className="mt-[11px] border-t border-line pt-[11px]">
        <YearCourses y={y} compact />
      </div>
    </div>
  );
  // measure the last year's callout off-screen, so the map ends right below it
  const measure = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = measure.current;
    if (!el) return;
    const fit = () => setTail(el.offsetHeight + 4);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const goTo = (i: number) => {
    const el = box.current;
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY + TOP + i * STEP - window.innerHeight * 0.38;
    window.scrollTo({ top: y, behavior: "smooth" });
  };
  return (
    <div ref={box} className="relative rounded-[14px] bg-white bg-[radial-gradient(rgba(11,74,125,0.09)_1px,transparent_1px)] [background-size:16px_16px] hairline lg:hidden" style={{ height: H }}>
      <svg viewBox={`0 0 ${RW} ${H}`} width={RW} height={H} className="absolute top-0 left-[8px]" aria-hidden>
        <path ref={roadRef} d={road} fill="none" stroke="#cfdbe7" strokeWidth={24} strokeLinecap="round" />
        <path d={road} fill="none" stroke="#e8eff6" strokeWidth={19} strokeLinecap="round" />
        <path d={road} fill="none" stroke="var(--color-brand)" strokeWidth={19} strokeLinecap="round" strokeDasharray={`${walk ? walk.len : 0} 99999`} />
        <path d={road} fill="none" stroke="#fff" strokeWidth={2} strokeDasharray="10 11" strokeLinecap="round" opacity={0.9} />
      </svg>
      <div ref={measure} className="pointer-events-none invisible absolute right-[12px] left-[112px] top-0" aria-hidden>
        {callout(years[n - 1], n - 1)}
      </div>
      {/* the student, above the pins */}
      <svg viewBox={`0 0 ${RW} ${H}`} width={RW} height={H} className="pointer-events-none absolute top-0 left-[8px] z-[3] overflow-visible" aria-hidden>
        {walk && <Student x={walk.x} y={walk.y} dir={walk.dir} moving={walk.moving} t={walk.len * 12} stage={stage} kind={character} size={1.05} />}
      </svg>
      {years.map((y, i) => {
        const [x, py] = pts[i];
        const cur = i === on;
        const done = i < on;
        // the pin steps aside while the student stands on it
        const here = !!walk && stopLens.current[i] !== undefined && Math.abs(walk.len - stopLens.current[i]) < 30;
        return (
          <Fragment key={i}>
            <button
              type="button"
              onClick={() => goTo(i)}
              aria-label={`${y.tag ?? `Year ${i + 1}`}: ${y.title}`}
              className={cx(
                "absolute z-[2] flex size-[40px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-[3px] border-white font-serif text-[15px] font-bold transition-all duration-500",
                here ? "scale-75 bg-brand text-white opacity-0" : cur ? "scale-110 bg-brand text-white shadow-[0_0_0_6px_rgba(11,74,125,0.15)]" : done ? "bg-brand/85 text-white" : "bg-white text-gray shadow-[0_4px_14px_-6px_rgba(11,74,125,0.35)]",
              )}
              style={{ left: x + 8, top: py }}
            >
              {i === n - 1 ? (
                <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor"><path d="M12 3 1 8.5 12 14l9-4.5V16h2V8.5z" /><path d="M5 12.2V16c0 1.9 3.1 3.5 7 3.5s7-1.6 7-3.5v-3.8L12 15.8z" /></svg>
              ) : (
                i + 1
              )}
            </button>
            {/* the stop's label, or (for the chosen year) its callout */}
            <div className="absolute right-[12px] left-[112px]" style={{ top: py - 24 }}>
              {cur ? (
                callout(y, i)
              ) : (
                <button type="button" onClick={() => goTo(i)} className="cursor-pointer pt-[6px] text-left opacity-60 blur-[0.6px] transition-all duration-500">
                  <p className="text-[11px] font-semibold tracking-[0.8px] text-accent uppercase">{y.tag ?? `Year ${i + 1}`}</p>
                  <p className="text-[15px] leading-[20px] font-semibold text-brand">{y.title}</p>
                </button>
              )}
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}

/**
 * The student on the course map, drawn at their feet (x, y). Every program starts in a shirt with a backpack and ends
 * in a graduation gown, cap and scroll; in between the outfit is the program's own (white coat and stethoscope for
 * MBBS, coat and mask for BDS, scrubs for nursing, a polo and clipboard for physiotherapy, a lab coat and goggles for
 * allied health, a field jacket for public health). Legs and arms swing while walking.
 */
type Outfit = { top: "shirt" | "coat" | "scrubs" | "polo" | "jacket" | "gown"; backpack?: boolean; steth?: boolean; mask?: boolean; goggles?: boolean; clipboard?: boolean; badge?: boolean };
function outfitFor(kind: string | undefined, stage: number): Outfit {
  if (stage <= 0) return { top: "shirt", backpack: true };
  if (stage >= 3) return { top: "gown" };
  const later = stage === 2;
  switch (kind) {
    case "bds":
      return { top: "coat", mask: later };
    case "bs-nursing":
      return { top: "scrubs", steth: later, badge: true };
    case "dpt":
      return { top: "polo", clipboard: later };
    case "allied-health-sciences":
      return { top: "coat", goggles: later };
    case "bsph":
      return { top: "jacket", badge: true, clipboard: later };
    default:
      return { top: "coat", steth: later };
  }
}
const TOP_FILL: Record<Outfit["top"], { fill: string; stroke?: string }> = {
  shirt: { fill: "#5f93c2" },
  coat: { fill: "#ffffff", stroke: "#c9d6e3" },
  scrubs: { fill: "#4d9cc4" },
  polo: { fill: "#1d5b8f" },
  jacket: { fill: "#6b8fb3" },
  gown: { fill: "#13284a" },
};

function Student({ x, y, dir, moving, t, stage, kind, size = 1.45 }: { x: number; y: number; dir: number; moving: boolean; t: number; stage: number; kind?: string; size?: number }) {
  const o = outfitFor(kind, stage);
  const swing = moving ? Math.sin(t / 70) * 24 : 0;
  const bob = moving ? Math.abs(Math.sin(t / 70)) * 2 : 0;
  const skin = "#f3c6a1";
  const shade = "#e2a983";
  const hair = "#2b211c";
  const top = TOP_FILL[o.top];
  const gown = o.top === "gown";
  const coat = o.top === "coat";
  const pants = o.top === "scrubs" ? "#3f8db8" : gown ? "#1f2a44" : "#24365c";
  const shoe = o.top === "scrubs" ? "#eef2f6" : "#1b1e24";
  const arm = (a: number, back: boolean, holding?: ReactNode) => (
    <g transform={`rotate(${a} 0 -63)`}>
      <rect x={-3.3} y={-64} width={6.6} height={24} rx={3.3} fill={top.fill} stroke={top.stroke ?? "none"} strokeWidth={1} opacity={back ? 0.92 : 1} />
      <circle cx={0} cy={-38.5} r={3.4} fill={back ? shade : skin} />
      {holding}
    </g>
  );
  const leg = (a: number, back: boolean) => (
    <g transform={`rotate(${a} 0 -36)`}>
      <path d="M -3.7 -37 L 3.7 -37 L 3.1 -6 L -3.1 -6 Z" fill={pants} opacity={back ? 0.85 : 1} />
      <path d="M -4 -6.5 L 3 -6.5 Q 9 -6.5 9 -2.2 L 9 -0.4 L -4 -0.4 Z" fill={shoe} />
      <rect x={-4} y={-1.6} width={13} height={1.4} rx={0.7} fill="#ffffff" opacity={0.35} />
    </g>
  );
  const scroll = (
    <g transform="translate(0 -37) rotate(62)">
      <rect x={-2.6} y={-10} width={5.2} height={20} rx={2.6} fill="#fbf6e8" stroke="#d9cfae" strokeWidth={0.8} />
      <rect x={-2.7} y={-1.6} width={5.4} height={3.2} fill="#b23b3b" />
    </g>
  );
  const clipboard = (
    <g transform="translate(0 -37) rotate(62)">
      <rect x={-6.5} y={-9} width={13} height={16} rx={1.6} fill="#c79a5b" />
      <rect x={-5} y={-6.5} width={10} height={12} rx={0.8} fill="#ffffff" />
      <line x1={-3.4} y1={-3} x2={3.4} y2={-3} stroke="#9fb4c8" strokeWidth={0.9} />
      <line x1={-3.4} y1={0} x2={3.4} y2={0} stroke="#9fb4c8" strokeWidth={0.9} />
      <line x1={-3.4} y1={3} x2={1.5} y2={3} stroke="#9fb4c8" strokeWidth={0.9} />
      <rect x={-2.8} y={-10.2} width={5.6} height={2.8} rx={1} fill="#6b7a8a" />
    </g>
  );
  const holding = !moving && (gown || o.clipboard);
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={1.5} rx={16 * size} ry={4 * size} fill="rgba(11,74,125,0.22)" />
      <g transform={`translate(0 ${-bob}) scale(${dir * size} ${size})`}>
        {o.backpack && (
          <>
            <path d="M -16 -62 Q -16 -66 -12 -66 L -9 -66 L -9 -39 L -14 -39 Q -16 -39 -16 -41.5 Z" fill="#0b4a7d" />
            <rect x={-15} y={-52} width={5} height={6} rx={1.2} fill="#3d78ad" />
          </>
        )}
        {leg(-swing, true)}
        {arm(swing * 0.75, true)}
        {leg(swing, false)}
        {/* body */}
        {gown ? (
          <>
            <path d="M -10.5 -63 Q -10.5 -68 -5.5 -68.5 L 5.5 -68.5 Q 10.5 -68 10.5 -63 L 14 -21 Q 0 -18 -14 -21 Z" fill={top.fill} />
            <path d="M -4.5 -68 L -2.5 -38 M 4.5 -68 L 2.5 -38" stroke="#e0b84b" strokeWidth={3} strokeLinecap="round" />
          </>
        ) : coat ? (
          <>
            <rect x={-9.5} y={-66} width={19} height={30} rx={5} fill="#5f93c2" />
            <path d="M -10.8 -62.5 Q -10.8 -68 -6 -68.3 L 6 -68.3 Q 10.8 -68 10.8 -62.5 L 12 -26 L -12 -26 Z" fill="#ffffff" stroke="#c9d6e3" strokeWidth={1.1} />
            <path d="M -4.2 -68.2 L 0 -55 L 4.2 -68.2" fill="#5f93c2" />
            <path d="M -4.2 -68.2 L -1.2 -50 M 4.2 -68.2 L 1.2 -50" stroke="#c9d6e3" strokeWidth={1} fill="none" />
            <line x1={0} y1={-50} x2={0} y2={-26.5} stroke="#c9d6e3" strokeWidth={0.9} />
            <rect x={3.4} y={-38} width={6} height={5} rx={1} fill="none" stroke="#c9d6e3" strokeWidth={0.9} />
            <rect x={-8.6} y={-53} width={4.6} height={4} rx={0.8} fill="none" stroke="#c9d6e3" strokeWidth={0.9} />
          </>
        ) : (
          <>
            <path d="M -10 -62.5 Q -10 -67.5 -5.5 -68 L 5.5 -68 Q 10 -67.5 10 -62.5 L 9.6 -35 Q 0 -33 -9.6 -35 Z" fill={top.fill} />
            {o.top === "shirt" && <path d="M -3.5 -68 L 0 -64 L 3.5 -68" fill="none" stroke="#3d78ad" strokeWidth={1.2} />}
            {o.top === "scrubs" && (
              <>
                <path d="M -4.5 -68 L 0 -60 L 4.5 -68" fill="#2f7aa3" />
                <rect x={2.5} y={-52} width={6} height={5} rx={1} fill="none" stroke="#2f7aa3" strokeWidth={0.9} />
              </>
            )}
            {o.top === "polo" && (
              <>
                <path d="M -6 -68 L -2 -63 L 0 -67 L 2 -63 L 6 -68 Z" fill="#ffffff" />
                <circle cx={0} cy={-61} r={0.7} fill="#ffffff" />
                <circle cx={0} cy={-58} r={0.7} fill="#ffffff" />
              </>
            )}
            {o.top === "jacket" && (
              <>
                <line x1={0} y1={-67} x2={0} y2={-34} stroke="#4f7598" strokeWidth={1.3} />
                <path d="M -5 -68 L 0 -63 L 5 -68" fill="#e9eef3" />
                <rect x={-8.5} y={-46} width={5.5} height={4.5} rx={1} fill="#4f7598" />
              </>
            )}
          </>
        )}
        {o.backpack && <path d="M -7.5 -67.5 L -5 -48" stroke="#0b4a7d" strokeWidth={2.2} strokeLinecap="round" />}
        {o.badge && (
          <>
            <line x1={4} y1={-60} x2={5.5} y2={-57} stroke="#0b4a7d" strokeWidth={0.8} />
            <rect x={3} y={-57} width={5.6} height={7} rx={1} fill="#ffffff" stroke="#0b4a7d" strokeWidth={0.8} />
            <rect x={4} y={-55.5} width={3.6} height={1.6} fill="#5f93c2" />
          </>
        )}
        {o.steth && (
          <>
            <path d="M -5.5 -67.5 Q -7.5 -52 1 -50 Q 8.5 -52 6 -67.5" fill="none" stroke="#1f2a44" strokeWidth={1.8} />
            <path d="M 1 -50 L 1 -44" stroke="#1f2a44" strokeWidth={1.8} />
            <circle cx={1} cy={-42.4} r={2.8} fill="#b8c7d6" stroke="#1f2a44" strokeWidth={1.2} />
          </>
        )}
        {/* neck, head and face (a three-quarter view, looking the way they walk) */}
        <rect x={-2.8} y={-72} width={5.6} height={5.5} rx={1.5} fill={shade} />
        <ellipse cx={1} cy={-81} rx={10.2} ry={10.6} fill={skin} />
        <path d="M -9.6 -81 Q -10.5 -93.5 1.5 -93.5 Q 12.5 -93.5 11.4 -83 Q 8 -87.5 2 -87 Q -2.5 -86.8 -4.8 -82.5 Q -6.6 -80 -9.6 -79 Z" fill={hair} />
        <circle cx={-6} cy={-80} r={2.7} fill={skin} />
        <circle cx={-6} cy={-80} r={1.2} fill={shade} />
        <path d="M 2.2 -84.6 L 4.6 -85.2 M 7.4 -85.2 L 9.6 -84.6" stroke={hair} strokeWidth={0.9} strokeLinecap="round" />
        <circle cx={3.6} cy={-81.4} r={1.25} fill="#2b211c" />
        <circle cx={8.4} cy={-81.4} r={1.25} fill="#2b211c" />
        <circle cx={3.9} cy={-81.8} r={0.4} fill="#ffffff" />
        <circle cx={8.7} cy={-81.8} r={0.4} fill="#ffffff" />
        <ellipse cx={9.4} cy={-77.4} rx={1.7} ry={1} fill="#f29c8f" opacity={0.55} />
        {o.mask ? (
          <>
            <path d="M 1.6 -78.6 L 11.2 -79 Q 11.4 -73.2 6.6 -72.2 Q 2.4 -72.6 1.6 -75.2 Z" fill="#a8d1e8" stroke="#7fb6d4" strokeWidth={0.6} />
            <path d="M 1.6 -78 L -5 -80" stroke="#7fb6d4" strokeWidth={0.7} />
          </>
        ) : (
          <path d="M 4.4 -76.6 Q 6.6 -74.8 8.8 -76.8" fill="none" stroke="#9b5a3c" strokeWidth={1} strokeLinecap="round" />
        )}
        {o.goggles && (
          <>
            <rect x={1.6} y={-84} width={9.6} height={5} rx={2.4} fill="rgba(170,210,235,0.7)" stroke="#1f2a44" strokeWidth={0.9} />
            <path d="M 1.6 -81.5 L -5 -82" stroke="#1f2a44" strokeWidth={0.9} />
          </>
        )}
        {gown && (
          <>
            <rect x={-6} y={-92} width={15} height={4.6} rx={1.2} fill="#13284a" />
            <path d="M -11.5 -92.2 L 1.5 -97.5 L 15.5 -92.2 L 1.5 -87 Z" fill="#13284a" />
            <path d="M 1.5 -92.2 L 11 -91 L 11 -83" fill="none" stroke="#e0b84b" strokeWidth={1.2} />
            <circle cx={11} cy={-82} r={1.5} fill="#e0b84b" />
          </>
        )}
        {arm(holding ? -62 : -swing * 0.75, false, gown ? scroll : o.clipboard ? clipboard : null)}
      </g>
    </g>
  );
}
