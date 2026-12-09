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
                isOpen ? "border-line bg-white shadow-[0_24px_48px_-28px_rgba(11,74,125,0.35)]" : "border-transparent bg-cream hover:border-line",
              )}
            >
              <h3>
                <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)} className="flex w-full cursor-pointer items-center gap-[16px] p-[22px] text-left max-md:p-[18px]">
                  <span className="flex-1 font-serif text-[18px] leading-[26px] font-bold text-brand max-md:text-[16px] max-md:leading-[24px]">{it.q}</span>
                  <span className={cx("flex size-[34px] shrink-0 items-center justify-center rounded-[10px] transition-colors duration-300", isOpen ? "bg-gold text-brand" : "bg-white text-brand")}>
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
                <span className={cx("rounded-[5px] px-[7px] py-[1px] text-[11px] font-bold", value === i ? "bg-gold text-brand" : "bg-white text-gray")}>{counts[i]}</span>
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
type Field = { label: string; name: string; placeholder?: string; type?: string; options?: string[]; textarea?: boolean; wide?: boolean; step?: number; param?: string; values?: Record<string, string> };
const underline = "relative after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-line";

function FormField({ f }: { f: Field }) {
  // A select with `param` takes its starting choice from the address (e.g. ?program=mbbs from a program page)
  const sel = useRef<HTMLSelectElement>(null);
  useEffect(() => {
    if (!f.param || !sel.current) return;
    const v = f.values?.[new URLSearchParams(window.location.search).get(f.param) ?? ""];
    if (v) sel.current.value = v;
  }, [f.param, f.values]);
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
}: {
  parts: { label: string; weight: number; total: number }[];
  obtained: string;
  totalLabel: string;
  button: string;
  result: string;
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
        <p className="text-[13px] leading-[16px] font-extrabold tracking-[1.2px] text-gold-light uppercase">{result}</p>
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
          className="flex h-[54px] items-center justify-between rounded-[10px] bg-gold pr-[6px] pl-[20px] text-[14px] font-extrabold tracking-[0.4px] text-brand uppercase transition-colors hover:bg-gold-light"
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
        <h3 className={cx("pb-[18px] text-[13px] font-extrabold tracking-[1.4px] uppercase max-md:pb-[14px]", dark ? "text-gold-light" : "text-royal")}>{title}</h3>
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
          "flex h-full flex-col gap-[14px] rounded-[10px] border p-[32px] transition-[background-color,border-color,box-shadow] duration-500 max-md:gap-[10px] max-md:p-[22px]",
          row && "lg:min-h-[280px]",
          on ? "border-brand bg-brand text-white shadow-[0_30px_60px_-30px_rgba(11,74,125,0.65)]" : "border-transparent bg-cream text-brand",
        )}
      >
        {st.tag && <p className={cx("text-[13px] leading-[16px] font-extrabold tracking-[1.2px] uppercase transition-colors duration-500", on ? "text-gold-light" : "text-accent")}>{st.tag}</p>}
        <h3 className="font-serif text-[26px] leading-[34px] font-bold max-xl:text-[23px] max-xl:leading-[31px] max-md:text-[20px] max-md:leading-[28px]">{st.title}</h3>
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
