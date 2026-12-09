"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { SearchEntry, Site } from "@/lib/content";
import NavSearch from "./NavSearch";
import { ArrowButton, Img, cx } from "./ui";
import { ArrowRight, Chevron, Close, Mail, Menu, Phone } from "./icons";

const tel = (n: string) => `tel:+92${n.replace(/\D/g, "").replace(/^0/, "")}`;

type Leaf = { label: string; href: string };
type Col = { title: string; links: Leaf[] };
type Group = { label: string; href: string; links?: Leaf[]; cols?: Col[]; foot?: Leaf };

/**
 * Floating blurred bar. Laptop and up: logo left, a center pill with six regrouped sections
 * (small dropdowns, never a big popup), search and Apply on the right.
 * Below 1200px: a Menu button opens a full-screen menu that slides into each section.
 */
export default function Header({ site, searchIndex }: { site: Site; searchIndex: SearchEntry[] }) {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [pane, setPane] = useState<string | null>(null);
  const [drop, setDrop] = useState<string | null>(null);
  const [searching, setSearching] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const c = site.contact;
  const glass = (onHome && !scrolled) || menuOpen; // see-through over the home hero and over the open menu
  const onSearch = useCallback((o: boolean) => setSearching(o), []);

  useEffect(() => {
    setMenuOpen(false);
    setDrop(null);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) {
      const t = setTimeout(() => setPane(null), 600);
      return () => clearTimeout(t);
    }
  }, [menuOpen]);

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    // Hide the bar while scrolling down, bring it back on any scroll up
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y < 120) setHidden(false);
      else if (y > last + 6) setHidden(true);
      else if (y < last - 6) setHidden(false);
      if (Math.abs(y - last) > 6) last = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setDrop(null);
      }
    };
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("keydown", esc);
    };
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));
  const links = site.nav.links;
  const sec = (label: string) => links.find((l) => l.label === label);
  const kids = (label: string): Leaf[] => sec(label)?.children ?? [];

  // The site's eight sections regrouped into six, the way visitors look for them
  const groups: Group[] = [
    { label: "About", href: "/about", links: [...kids("About"), { label: "News & Events", href: "/news" }] },
    {
      label: "Study",
      href: "/programs",
      cols: [
        { title: "Programs", links: kids("Programs").filter((l) => l.href !== "/programs") },
        { title: "Academics", links: kids("Academics") },
      ],
      foot: { label: "All programs", href: "/programs" },
    },
    { label: "Admissions", href: "/admissions", links: kids("Admissions") },
    {
      label: "Hospital & Research",
      href: "/hospital",
      cols: [
        { title: "Hospital", links: kids("Hospital") },
        { title: "Research & quality", links: kids("Research & Quality") },
      ],
    },
    { label: "Campus Life", href: "/campus-life", links: kids("Campus Life") },
    { label: "Contact", href: "/contact" },
  ];
  const leaves = (g: Group) => (g.cols ? g.cols.flatMap((col) => col.links) : g.links ?? []);
  const groupActive = (g: Group) => isActive(g.href) || leaves(g).some((l) => isActive(l.href));

  const popular = ["School of Medicine", "School of Dentistry", "Fee Structure", "Merit Calculator", "Hostels", "Faculty"]
    .map((label) => links.flatMap((l) => l.children ?? []).find((ch) => ch.label === label))
    .filter((l): l is Leaf => !!l);

  const hover = (label: string | null, wait: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setDrop(label), wait);
  };

  const ddLink = (l: Leaf) => (
    <Link
      key={l.href + l.label}
      href={l.href}
      onClick={() => setDrop(null)}
      className={cx(
        "block rounded-[8px] px-[12px] py-[8px] text-[14.5px] leading-[19px] font-medium transition-colors hover:bg-soft hover:text-accent",
        pathname === l.href ? "text-accent" : "text-brand",
      )}
    >
      {l.label}
    </Link>
  );

  return (
    <header className={cx("pointer-events-none fixed inset-x-0 top-0 z-50 [&>*]:pointer-events-auto", (scrolled || menuOpen) && "scrolled")}>
      <div
        className={cx(
          // A floating rounded bar at every size, like Eduvera's (the box is on the <nav>):
          // over the home hero no box at all (only the center pill is frosted); white with a soft shadow once scrolled or on inner pages.
          "!pointer-events-none relative z-20 section-x pt-[24px] transition-transform duration-[450ms] ease-[var(--ease-framer)] [&>nav]:pointer-events-auto max-xl:pt-[20px] max-md:pt-[14px]",
          hidden && !menuOpen && "-translate-y-[130%]",
        )}
      >
        <nav
          aria-label="Main"
          className={cx(
            "container-nav relative rounded-[16px] border p-[10px] transition-[background-color,border-color,box-shadow] duration-300",
            glass ? "border-transparent bg-transparent" : "border-line bg-white shadow-[0_20px_40px_rgba(0,0,0,0.06)] backdrop-blur-[30px]",
          )}
        >
          <div className="flex h-[52px] items-center gap-[12px] max-md:h-[40px]">
            <Link href="/" className="flex min-w-0 shrink-0 items-center gap-[10px] pl-[4px]" aria-label={`${site.name} home`}>
              <Img src={site.logos.crest} alt={site.logos.alt} sizes="40px" eager className="size-[40px] shrink-0 rounded-full bg-white object-contain max-md:size-[34px]" />
              <span className={cx("text-[22px] leading-[24px] font-semibold tracking-[-0.44px]", glass ? "text-white" : "text-brand")}>{site.shortName}</span>
            </Link>

            {/* Center pill (laptop and up); steps aside while the search field is open */}
            <div className={cx("min-w-0 flex-1 justify-center max-xl:hidden", searching ? "hidden" : "flex")} onMouseLeave={() => hover(null, 180)}>
              <ul className={cx("flex items-center gap-[2px] rounded-[12px] p-[4px] transition-colors duration-300", glass ? "border border-white/[0.16] bg-white/[0.1] backdrop-blur-[24px]" : "border border-transparent bg-transparent")}>
                {groups.map((g) => {
                  const open = drop === g.label;
                  const on = groupActive(g);
                  const tone = cx(
                    "flex h-[40px] items-center gap-[5px] rounded-[9px] px-[14px] text-[15px] leading-[15px] font-medium whitespace-nowrap transition-colors duration-200 max-[1360px]:px-[11px] max-[1360px]:text-[14px]",
                    open ? (glass ? "bg-white text-brand shadow-[0_2px_8px_rgba(0,0,0,0.06)]" : "bg-soft text-brand") : glass ? "text-white hover:bg-white/15" : "text-brand hover:bg-soft",
                    on && !open && (glass ? "bg-white/15" : "bg-cream text-brand"),
                  );
                  if (!g.links && !g.cols)
                    return (
                      <li key={g.label} onMouseEnter={() => hover(null, 80)}>
                        <Link href={g.href} className={tone}>
                          {g.label}
                        </Link>
                      </li>
                    );
                  return (
                    <li key={g.label} className="relative" onMouseEnter={() => hover(g.label, 80)}>
                      <button type="button" className={cx(tone, "cursor-pointer")} aria-expanded={open} onClick={() => setDrop(open ? null : g.label)}>
                        {g.label}
                        <Chevron className={cx("size-[11px] opacity-70 transition-transform duration-300", open && "rotate-180")} />
                      </button>
                      {/* Small dropdown; the top padding is an invisible bridge so the pointer can travel down to it */}
                      <div
                        className={cx(
                          "absolute top-full left-1/2 -translate-x-1/2 pt-[22px] transition-[opacity,translate,visibility] duration-200",
                          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-[6px] opacity-0",
                        )}
                      >
                        <div className={cx("rounded-[14px] bg-white p-[8px] shadow-[0_24px_48px_-16px_rgba(11,74,125,0.28),0_0_0_1px_rgba(0,0,0,0.04)]", g.cols ? "grid w-[520px] grid-cols-2 gap-x-[4px]" : "w-[250px]")}>
                          {g.cols
                            ? g.cols.map((col) => (
                                <div key={col.title}>
                                  <p className="px-[12px] pt-[8px] pb-[6px] text-[11.5px] leading-[14px] font-semibold tracking-[0.8px] text-gray uppercase">{col.title}</p>
                                  {col.links.map(ddLink)}
                                </div>
                              ))
                            : g.links!.map(ddLink)}
                          {g.foot && (
                            <Link href={g.foot.href} onClick={() => setDrop(null)} className="col-span-2 mt-[6px] flex items-center justify-between rounded-[9px] bg-soft px-[12px] py-[10px] text-[14px] font-semibold text-accent hover:text-brand">
                              {g.foot.label}
                              <ArrowRight className="size-[12px]" />
                            </Link>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className={cx("flex min-w-0 items-center justify-end gap-[10px]", searching ? "flex-1" : "max-xl:flex-1")}>
              <NavSearch index={searchIndex} glass={glass} popular={popular} onOpenChange={onSearch} />
              <ArrowButton href={site.nav.cta.href} label={site.nav.cta.label} variant={glass ? "light" : "dark"} className="max-xl:hidden" />
              <button
                type="button"
                className={cx(
                  // Tablet: a "Menu" button with its own background. Phone: just the icon, no box (like Eduvera's toggle).
                  "flex h-[52px] cursor-pointer items-center gap-[10px] rounded-[10px] px-[16px] text-[15px] font-semibold transition-colors xl:hidden max-md:h-[40px] max-md:rounded-none max-md:!bg-transparent max-md:px-[4px]",
                  menuOpen ? "bg-accent text-white" : glass ? "bg-white/[0.12] text-white hover:bg-white/20" : "bg-soft text-brand hover:bg-cream",
                )}
                onClick={() => setMenuOpen((v) => !v)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="site-menu"
              >
                <span className="max-md:hidden">Menu</span>
                {menuOpen ? <Close className="size-[24px]" /> : <Menu className="size-[30px]" />}
              </button>
            </div>
          </div>
        </nav>
      </div>

      {/* Tablet and phone: full-screen menu that slides into each section */}
      <div
        id="site-menu"
        inert={!menuOpen}
        data-lenis-prevent
        className={cx(
          "fixed inset-0 z-10 overflow-hidden bg-brand text-white transition-[clip-path] duration-[650ms] ease-[cubic-bezier(.76,0,.24,1)] xl:hidden",
          menuOpen ? "[clip-path:inset(0_0_0_0)]" : "!pointer-events-none [clip-path:inset(0_0_100%_0)]",
        )}
      >
        <div
          className={cx(
            "section-x absolute inset-x-0 top-[112px] bottom-0 flex flex-col overflow-y-auto overscroll-contain pb-[24px] transition-[translate,opacity] duration-500 ease-[var(--ease-framer)] max-md:top-[84px]",
            pane ? "pointer-events-none -translate-x-1/4 opacity-0" : "translate-x-0 opacity-100",
          )}
        >
          <ul className="container-x w-full">
            {groups.map((g, i) => {
              const row = (
                <>
                  <span className="flex items-baseline gap-[12px]">
                    <sup className="text-[12px] font-medium text-white/45">{String(i + 1).padStart(2, "0")}</sup>
                    {g.label}
                  </span>
                  <ArrowRight className="size-[18px] text-white/55" />
                </>
              );
              const cls = "flex w-full items-center justify-between border-b border-white/10 py-[14px] text-left text-[30px] leading-[36px] font-medium tracking-[-0.6px] max-md:text-[25px] max-md:leading-[30px]";
              return (
                <li key={g.label}>
                  {g.links || g.cols ? (
                    <button type="button" className={cx(cls, "cursor-pointer")} onClick={() => setPane(g.label)}>
                      {row}
                    </button>
                  ) : (
                    <Link href={g.href} className={cls}>
                      {row}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="container-x mt-auto flex w-full flex-col gap-[16px] pt-[28px]">
            <ul className="flex flex-col gap-[8px] text-[14px] text-white/75">
              {c.phones.slice(0, 2).map((p) => (
                <li key={p.value}>
                  <a href={tel(p.value)} className="flex items-center gap-[10px]">
                    <Phone className="size-[14px] shrink-0 text-white/60" />
                    <span>{p.label}:</span> <span className="font-semibold text-white">{p.value}</span>
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${c.email}`} className="flex items-center gap-[10px]">
                  <Mail className="size-[14px] shrink-0 text-white/60" />
                  {c.email}
                </a>
              </li>
            </ul>
            <ArrowButton href={site.nav.cta.href} label={site.nav.cta.label} variant="light" full />
          </div>
        </div>

        {groups
          .filter((g) => g.links || g.cols)
          .map((g) => (
            <div
              key={g.label}
              className={cx(
                "section-x absolute inset-x-0 top-[112px] bottom-0 flex flex-col overflow-y-auto overscroll-contain pb-[24px] transition-[translate] duration-500 ease-[var(--ease-framer)] max-md:top-[84px]",
                pane === g.label ? "translate-x-0" : "pointer-events-none translate-x-full",
              )}
            >
              <div className="container-x w-full">
                <button type="button" onClick={() => setPane(null)} className="mb-[10px] flex cursor-pointer items-center gap-[8px] text-[15px] text-white/70">
                  <ArrowRight className="size-[14px] rotate-180" />
                  All sections
                </button>
                <p className="mb-[8px] text-[36px] leading-[42px] font-medium tracking-[-0.72px] max-md:text-[30px]">{g.label}</p>
                {(g.cols ?? [{ title: "", links: g.links! }]).map((col) => (
                  <div key={col.title || g.label} className="mt-[10px]">
                    {col.title && <p className="pt-[10px] pb-[4px] text-[12px] font-semibold tracking-[0.8px] text-white/50 uppercase">{col.title}</p>}
                    {col.links.map((l) => (
                      <Link
                        key={l.href + l.label}
                        href={l.href}
                        className={cx("block border-b border-white/10 py-[13px] text-[19px] leading-[24px]", pathname === l.href ? "text-white" : "text-white/85")}
                      >
                        {l.label}
                      </Link>
                    ))}
                  </div>
                ))}
                {g.foot && (
                  <Link href={g.foot.href} className="mt-[16px] flex items-center gap-[8px] text-[16px] font-semibold">
                    {g.foot.label}
                    <ArrowRight className="size-[13px]" />
                  </Link>
                )}
              </div>
              <div className="container-x mt-auto w-full pt-[28px]">
                <ArrowButton href={site.nav.cta.href} label={site.nav.cta.label} variant="light" full />
              </div>
            </div>
          ))}
      </div>
    </header>
  );
}
