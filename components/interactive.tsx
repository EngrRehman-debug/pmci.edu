"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { TeamMember } from "@/lib/content";
import { ArrowRight, Chevron, Cross, Plus } from "./icons";
import { ArrowButton, Img, SectionLabel, Square, cx, GuideLines } from "./ui";
import { TeamCard } from "./cards";
import { PopTag, Reveal } from "./motion";

/* ------------------------------------------------------------------ */
/* Home → Featured programs accordion tabs                             */
/* ------------------------------------------------------------------ */
type Tab = { title: string; count: string; text: string; items: string[]; link: { label: string; href: string } };

export function FeatureTabs({ tabs }: { tabs: Tab[] }) {
  const [open, setOpen] = useState(0);
  // Framer's phone variant opens the third program by default
  useEffect(() => {
    if (window.innerWidth < 768 && tabs.length > 2) setOpen(2);
  }, [tabs.length]);
  return (
    <div className="relative flex w-full flex-col gap-[32px] pt-[32px] max-md:gap-[20px] max-md:pt-[20px]">
      <span className="absolute inset-x-0 top-0 h-px bg-line" />
      {tabs.map((t, i) => {
        const isOpen = i === open;
        return (
          <div key={t.title} className="relative flex flex-col pb-[32px] max-md:pb-[20px]">
            <span className={cx("absolute inset-x-0 bottom-0 h-px transition-colors duration-[400ms] ease-[var(--ease-framer)]", isOpen ? "bg-accent" : "bg-line")} />
            <button type="button" onClick={() => setOpen(i)} className="flex w-full cursor-pointer items-start gap-[30px] text-left max-md:gap-[12px]">
              <span className="flex flex-1 items-center gap-[12px]">
                <span className="t-h4 flex-1 text-brand capitalize">{t.title}</span>
                <span className="text-[18px] leading-[30.6px] whitespace-nowrap text-gray">{t.count}</span>
              </span>
              {/* Framer "Icon Area": a plus on closed rows, empty while open */}
              <span className="flex h-[28px] w-[16px] shrink-0 items-end justify-center text-brand">
                {isOpen ? null : <Plus className="size-[16px]" />}
              </span>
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
                          <p className="text-[18px] leading-[18px] font-medium text-brand">{it}</p>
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
type QTag = { label: string; variant: string; x: number; y: number; rotate: number; damping: number; duration: number };

// Tag positions on the tablet layout (720px wide headline), measured from the original.
const TABLET_POS = [
  { x: -4, y: -30 },
  { x: 250, y: 125 },
  { x: 590, y: 45 },
  { x: 430, y: 330 },
];

export function QualitySection({ label, title, tags }: { label: string; title: string; tags: QTag[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(-1e9);
  const [bp, setBp] = useState<"desktop" | "tablet" | "phone">("desktop");
  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      setScrolled(-el.getBoundingClientRect().top);
      const w = window.innerWidth;
      setBp(w >= 1200 ? "desktop" : w >= 768 ? "tablet" : "phone");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  // Framer: each tag is tied to a 900px scroll marker (first one 596px / 484px into the section, then every 910px)
  const first = bp === "desktop" ? 596 : 484;

  return (
    <section className="relative bg-cream section-x">
      <div ref={ref} className="container-x relative h-[4346px] py-[120px] max-xl:h-[4194px] max-xl:py-[80px] max-md:h-auto max-md:py-[60px]">
        <GuideLines />
        <Reveal delay={0.2} once={false} className="sticky top-[120px] flex flex-col items-center gap-[20px] max-xl:top-[80px] max-md:static max-md:gap-[16px]">
          <SectionLabel>{label}</SectionLabel>
          <div className="relative w-full max-w-[1200px] max-xl:max-w-[720px]">
            <h2 className="t-quality text-center text-[90px] leading-[108px] font-semibold tracking-[-1.8px] text-brand">{title}</h2>
            <div className="max-md:mt-[16px] max-md:flex max-md:flex-col max-md:gap-[16px]">
              {tags.map((t, i) => {
                const shown = bp === "phone" || scrolled >= first + 910 * i - 120;
                const pos = bp === "tablet" ? TABLET_POS[i] ?? { x: t.x, y: t.y } : { x: t.x, y: t.y };
                return (
                  <PopTag
                    key={t.label}
                    shown={shown}
                    rotate={bp === "phone" ? 0 : t.rotate}
                    damping={t.damping}
                    duration={t.duration}
                    className={cx(
                      "absolute rounded-[6px] px-[20px] py-[14px] text-[14px] leading-[14px] font-semibold whitespace-nowrap capitalize backdrop-blur-[20px] max-md:static max-md:block",
                      t.variant === "accent" ? "bg-accent text-white" : "bg-white text-brand",
                    )}
                    style={bp === "phone" ? undefined : { left: pos.x, top: pos.y }}
                  >
                    {t.label}
                  </PopTag>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ accordion                                                       */
/* ------------------------------------------------------------------ */
export function FaqList({ items, initial = 1 }: { items: { q: string; a: string }[]; initial?: number }) {
  const [open, setOpen] = useState<number | null>(initial);
  return (
    <div className="flex w-full flex-col gap-[30px] pt-[30px]">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q} className="relative flex flex-col pb-[30px]">
            <span className="absolute inset-x-0 bottom-0 h-px bg-line" />
            <button type="button" onClick={() => setOpen(isOpen ? null : i)} className="flex cursor-pointer gap-[16px] text-left">
              <span className="t-h4 flex-1 text-brand capitalize">{it.q}</span>
              <span className="pt-[2px] text-brand">
                {isOpen ? (
                  <Cross className={cx("opacity-30 transition-opacity", "duration-[400ms] ease-[var(--ease-framer)]")} />
                ) : (
                  <Plus className="transition-opacity duration-[400ms] ease-[var(--ease-framer)]" />
                )}
              </span>
            </button>
            <div className={cx("grid", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
              <div className="overflow-hidden">
                <p className="t-body max-w-[750px] pt-[30px]">{it.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Pricing plans with monthly / yearly toggle                          */
/* ------------------------------------------------------------------ */
type Plan = { name: string; text: string; monthly: number; yearly: number; features: string[]; featured: boolean };

export function PricingPlans({ plans }: { plans: Plan[] }) {
  const [yearly, setYearly] = useState(false);
  return (
    <div className="flex w-full flex-col items-center gap-[30px] max-md:gap-[24px]">
      <div className="flex items-center gap-[10px]">
        <span className="text-[16px] leading-[16px] font-medium text-brand uppercase">Monthly</span>
        <button
          type="button"
          aria-label="Toggle yearly pricing"
          onClick={() => setYearly((v) => !v)}
          className="hairline flex h-[26px] w-[55px] cursor-pointer items-center rounded-[50px] p-[3px]"
          style={{ ["--hl" as string]: "#6f3533" }}
        >
          <span className={cx("block size-[20px] rounded-full bg-brand transition-transform duration-[400ms] ease-[var(--ease-framer)]", yearly && "translate-x-[29px]")} />
        </button>
        <span className="text-[16px] leading-[16px] font-medium text-brand uppercase">Yearly</span>
      </div>
      <div className="grid w-full grid-cols-3 gap-[20px] max-xl:grid-cols-2 max-md:grid-cols-1">
        {plans.map((p, i) => {
          const dark = p.featured;
          return (
            <div
              key={p.name}
              className={cx("hairline flex flex-col gap-[50px] rounded-[10px] p-[30px] max-xl:gap-[40px] max-xl:p-[20px] max-md:gap-[32px]", i === plans.length - 1 && plans.length % 2 === 1 && "max-xl:col-span-2 max-md:col-span-1", dark ? "bg-brand" : "card-shadow bg-white")}
              style={{ ["--hl" as string]: dark ? "transparent" : "#e2e2e2" }}
            >
              <div className="flex flex-col gap-[40px] max-xl:gap-[32px] max-md:gap-[24px]">
                <div className="flex flex-col gap-[10px]">
                  <h5 className={cx("t-h5 capitalize", dark ? "text-white" : "text-brand")}>{p.name}</h5>
                  <p className={cx("t-body", dark && "!text-white opacity-70")}>{p.text}</p>
                </div>
                <div className="flex items-end gap-[8px]">
                  <span className={cx("text-[64px] leading-[64px] font-semibold tracking-[-1.28px] max-xl:text-[48px] max-xl:leading-[48px] max-xl:tracking-[-0.96px] max-md:text-[36px] max-md:leading-[36px] max-md:tracking-[-0.72px]", dark ? "text-white" : "text-brand")}>
                    ${yearly ? p.yearly : p.monthly}
                  </span>
                  <span className={cx("text-[20px] leading-[20px] font-medium", dark ? "text-white" : "text-brand")}>/ {yearly ? "year" : "month"}</span>
                </div>
              </div>
              <ArrowButton href="/contact" label="Choose this plan" variant={dark ? "accent" : "ghost"} full />
              <div className="flex flex-col gap-[16px]">
                {p.features.map((f) => (
                  <div key={f} className="flex gap-[10px]">
                    <Square />
                    <p className={cx("text-[16px] leading-[16px]", dark ? "text-white" : "text-brand")}>{f}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Team page → search + department filter                              */
/* ------------------------------------------------------------------ */
export function TeamDirectory({
  title,
  placeholder,
  departments,
  members,
}: {
  title: string;
  placeholder: string;
  departments: string[];
  members: TeamMember[];
}) {
  const [q, setQ] = useState("");
  const [dep, setDep] = useState("");
  const list = useMemo(
    () => members.filter((m) => (!dep || m.role === dep) && m.name.toLowerCase().includes(q.trim().toLowerCase())),
    [members, q, dep],
  );
  return (
    <div className="flex flex-col gap-[50px] max-xl:gap-[40px] max-md:gap-[32px]">
      <Reveal y={30} transition={{ type: "spring", damping: 30, stiffness: 400, mass: 1, delay: 0.2 }} className="flex items-start justify-between gap-[20px] max-md:flex-col">
        <h4 className="t-h4 text-brand capitalize">{title}</h4>
        <div className="flex items-center gap-[10px] max-md:w-full max-md:flex-col">
          <label className="hairline flex h-[49px] w-[262px] items-center rounded-[10px] bg-white px-[24px] max-xl:w-[250px] max-md:w-full">
            <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="#6f3533" strokeWidth={2} strokeLinecap="round" className="mr-[8px] shrink-0">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={placeholder.toUpperCase()}
              className="w-full bg-transparent text-[14px] leading-[14px] font-medium text-brand placeholder:text-brand"
            />
          </label>
          <label className="hairline relative flex h-[49px] w-[210px] items-center rounded-[10px] bg-white max-md:w-full">
            <select value={dep} onChange={(e) => setDep(e.target.value)} className="h-full w-full cursor-pointer px-[24px] text-[14px] text-brand uppercase">
              <option value="">All Departments</option>
              {departments.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            <Chevron className="pointer-events-none absolute right-[24px] size-[16px] text-brand" />
          </label>
        </div>
      </Reveal>
      <div className="grid grid-cols-3 gap-[20px] max-xl:grid-cols-2 max-md:grid-cols-1">
        {list.map((m, i) => (
          <Reveal key={m.slug} delay={i * 0.4}>
            <TeamCard m={m} />
          </Reveal>
        ))}
        {list.length === 0 && <p className="t-body col-span-full">No team members found.</p>}
      </div>
    </div>
  );
}

/* Spinning badge used on the video section */
export function SpinBadge({ icon, ring }: { icon: string; ring: string }) {
  return (
    <div
      className="hairline absolute flex size-[135px] items-center justify-center rounded-full bg-black/[0.01] backdrop-blur-[30px]"
      style={{ ["--hl" as string]: "rgba(255,255,255,0.1)" }}
    >
      <Img src={ring} alt="" className="absolute size-[100px] animate-[spin_15s_linear_infinite_reverse]" />
      <Img src={icon} alt="" className="absolute size-[54px]" />
    </div>
  );
}
