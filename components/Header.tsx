"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Site } from "@/lib/content";
import { Img, cx } from "./ui";
import { ArrowRight, Calendar, Chevron, Close, Mail, MapPin, Menu, Phone } from "./icons";

const tel = (n: string) => `tel:+92${n.replace(/\D/g, "").replace(/^0/, "")}`;

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className={className} aria-hidden>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

/**
 * Framer-style floating nav (rounded, blurred bar) in PMCI colours.
 * A navy info bar sits above it and slides away on scroll; a Menu button on the right opens the full menu.
 */
export default function Header({ site }: { site: Site }) {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [open, setOpen] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sub, setSub] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const c = site.contact;
  const admissions = c.phones.find((p) => p.label === "Admissions")?.value;
  const glass = onHome && !scrolled && !menuOpen; // transparent over the home hero only

  useEffect(() => {
    setOpen(null);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setOpen(null);
      }
    };
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("keydown", esc);
    };
  }, []);

  const enter = (label: string | null) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(label);
  };
  const leave = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 160);
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));
  const utility = site.nav.utility.filter((u) => ["News", "Careers", "Downloads", "Gallery"].includes(u.label));
  const links = site.nav.links;

  return (
    <header className={cx("pointer-events-none fixed inset-x-0 top-0 z-50 [&>*]:pointer-events-auto", (scrolled || menuOpen) && "scrolled")}>
      {/* Info bar: hides on scroll */}
      <div className="topbar h-[36px] bg-[#0b2b57] text-[12px] leading-[16px] text-slate-200 section-x">
        <div className="container-x flex h-full items-center justify-between gap-[16px]">
          <div className="flex min-w-0 items-center gap-[18px]">
            <a href={tel(c.phone)} className="flex items-center gap-[6px] font-semibold whitespace-nowrap hover:text-gold-light">
              <Phone className="size-[13px] text-gold-light" />
              {c.phone}
              {admissions && <span className="max-sm:hidden"> / {admissions}</span>}
            </a>
            <a href={`mailto:${c.email}`} className="flex items-center gap-[6px] whitespace-nowrap hover:text-gold-light max-md:hidden">
              <Mail className="size-[13px] text-gold-light" />
              {c.email}
            </a>
            <span className="flex items-center gap-[6px] whitespace-nowrap max-lg:hidden">
              <Calendar className="size-[13px] text-gold-light" />
              {c.hoursShort}
            </span>
          </div>
          <div className="flex items-center gap-[16px]">
            {[...utility, { label: "Contact", href: "/contact" }].map((u) => (
              <Link key={u.href} href={u.href} className="font-bold whitespace-nowrap hover:text-gold-light max-lg:hidden">
                {u.label}
              </Link>
            ))}
            <a href={c.lms} target="_blank" rel="noopener" className="rounded-[6px] bg-white/10 px-[10px] py-[3px] font-bold whitespace-nowrap text-gold-light hover:bg-white/20">
              LMS Portal
            </a>
          </div>
        </div>
      </div>

      {/* Floating bar (Framer nav shape) */}
      <div className="!pointer-events-none section-x pt-[12px] max-md:pt-[10px] [&>nav]:pointer-events-auto">
        <nav
          aria-label="Main"
          className={cx(
            "hairline container-x relative rounded-[16px] p-[10px] backdrop-blur-[30px] transition-[background-color,box-shadow] duration-300",
            glass ? "bg-brand/[0.08]" : "bg-white/95 shadow-[0_12px_32px_-16px_rgba(12,35,64,0.35)]",
          )}
          style={{ ["--hl" as string]: glass ? "rgba(255,255,255,0.16)" : "#e2e8f0" }}
        >
          <div className="flex h-[52px] items-center justify-between gap-[12px] max-md:h-[44px]">
            <Link href="/" className="flex min-w-0 shrink-0 items-center gap-[10px] pl-[4px]" aria-label={`${site.name} home`}>
              <Img src={site.logos.crest} alt={site.logos.alt} sizes="46px" eager className="size-[46px] shrink-0 rounded-full bg-white object-contain max-md:size-[40px]" />
              <span className={cx("flex min-w-0 flex-col", glass ? "text-white" : "text-brand")}>
                <span className="font-serif text-[20px] leading-[22px] font-black tracking-[-0.3px] max-md:text-[18px]">{site.shortName}</span>
                <span className={cx("truncate text-[10.5px] leading-[14px] font-semibold tracking-[0.4px] uppercase max-[400px]:hidden min-[1360px]:max-[1599px]:hidden", glass ? "text-white/70" : "text-gray")}>
                  Prime Medical &amp; Dental College
                </span>
              </span>
            </Link>

            {/* Desktop links with hover dropdowns */}
            <ul className="hidden items-center gap-[2px] min-[1360px]:flex">
              {links
                .filter((l) => l.href !== "/contact")
                .map((l) => {
                  const active = isActive(l.href) || l.children?.some((ch) => isActive(ch.href));
                  const isOpen = open === l.label;
                  const linkCls = cx(
                    "relative flex items-center gap-[4px] rounded-[10px] px-[11px] py-[9px] text-[13.5px] leading-[16px] font-semibold whitespace-nowrap transition-colors duration-200",
                    glass ? "text-white hover:bg-white/10" : "text-brand hover:bg-cream",
                    (active || isOpen) && (glass ? "bg-white/10" : "bg-cream text-royal"),
                  );
                  return (
                    <li key={l.label} className="relative" onMouseEnter={() => enter(l.children ? l.label : null)} onMouseLeave={leave}>
                      {l.children ? (
                        <button type="button" onClick={() => setOpen((v) => (v === l.label ? null : l.label))} className={cx(linkCls, "cursor-pointer")} aria-expanded={isOpen}>
                          {l.label}
                          <Chevron className={cx("size-[14px] transition-transform duration-300", isOpen && "rotate-180")} />
                        </button>
                      ) : (
                        <Link href={l.href} className={linkCls}>
                          {l.label}
                        </Link>
                      )}
                      {l.children && (
                        <div
                          className={cx(
                            "absolute top-full left-1/2 w-[290px] -translate-x-1/2 pt-[14px] transition-[opacity,translate,visibility] duration-300 ease-[var(--spring)]",
                            isOpen ? "visible translate-y-0 opacity-100" : "invisible translate-y-[10px] opacity-0",
                          )}
                        >
                          {/* caret */}
                          <span className="absolute top-[8px] left-1/2 size-[12px] -translate-x-1/2 rotate-45 rounded-[2px] border-t border-l border-line bg-white" aria-hidden />
                          <div className="overflow-hidden rounded-[16px] border border-line bg-white shadow-[0_24px_48px_-18px_rgba(12,35,64,0.35)]">
                            <Link href={l.href} className="flex items-center justify-between border-b border-line bg-cream px-[18px] py-[12px] text-[12px] font-extrabold tracking-[0.8px] text-royal uppercase hover:text-brand">
                              {l.label}
                              <ArrowRight className="size-[13px]" />
                            </Link>
                            <ul className="p-[8px]">
                              {l.children.map((p) => (
                                <li key={p.href + p.label}>
                                  <Link
                                    href={p.href}
                                    className={cx(
                                      "group/item flex items-center justify-between gap-[10px] rounded-[10px] px-[12px] py-[10px] text-[14px] leading-[18px] font-medium transition-colors hover:bg-cream hover:text-royal",
                                      pathname === p.href ? "bg-cream text-royal" : "text-ink",
                                    )}
                                  >
                                    <span className="flex items-center gap-[10px]">
                                      <span className="block size-[6px] shrink-0 rounded-full bg-gold" />
                                      {p.label}
                                    </span>
                                    <ArrowRight className="size-[12px] -translate-x-[6px] opacity-0 transition-all duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-100" />
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}
                    </li>
                  );
                })}
            </ul>

            <div className="flex shrink-0 items-center gap-[8px]">
              <Link
                href="/search"
                aria-label="Search"
                className={cx("flex size-[42px] items-center justify-center rounded-[10px] transition-colors max-[400px]:hidden", glass ? "text-white hover:bg-white/10" : "text-brand hover:bg-cream")}
              >
                <SearchIcon />
              </Link>
              <Link
                href={site.nav.cta.href}
                className="rounded-[10px] bg-gold px-[16px] py-[13px] text-[12.5px] leading-[16px] font-extrabold tracking-[0.3px] whitespace-nowrap text-brand uppercase transition-colors hover:bg-[#d6ad3a] max-sm:hidden"
              >
                {site.nav.cta.label}
              </Link>
              <button
                type="button"
                className={cx(
                  "flex h-[42px] cursor-pointer items-center gap-[8px] rounded-[10px] px-[14px] text-[12.5px] font-extrabold tracking-[0.4px] uppercase transition-colors max-md:w-[42px] max-md:justify-center max-md:px-0 min-[1360px]:max-[1599px]:w-[42px] min-[1360px]:max-[1599px]:justify-center min-[1360px]:max-[1599px]:px-0",
                  menuOpen ? "bg-gold text-brand" : glass ? "bg-white text-brand" : "bg-brand text-white hover:bg-brand-2",
                )}
                onClick={() => setMenuOpen((v) => !v)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="site-menu"
              >
                <span className="max-md:hidden min-[1360px]:max-[1599px]:hidden">{menuOpen ? "Close" : "Menu"}</span>
                {menuOpen ? <Close className="size-[18px]" /> : <Menu className="size-[18px]" />}
              </button>
            </div>
          </div>
        </nav>
      </div>

      {/* Menu popup */}
      <div
        className={cx("fixed inset-0 -z-10 bg-deep/50 backdrop-blur-[2px] transition-opacity duration-300", menuOpen ? "opacity-100" : "!pointer-events-none opacity-0")}
        onClick={() => setMenuOpen(false)}
        aria-hidden
      />
      <div className={cx("section-x pt-[10px]", !menuOpen && "!pointer-events-none")}>
        <div
          id="site-menu"
          inert={!menuOpen}
          className={cx(
            "container-x overflow-hidden rounded-[20px] bg-white shadow-[0_30px_60px_-20px_rgba(8,23,44,0.5)] transition-[opacity,translate,visibility] duration-[450ms] ease-[var(--spring)]",
            menuOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-[12px] opacity-0",
          )}
        >
          <div className="grid max-h-[calc(100dvh-100px)] grid-cols-[1fr_320px] overflow-y-auto overscroll-contain max-lg:grid-cols-1" data-lenis-prevent>
            {/* Sections */}
            <div className="grid grid-cols-4 gap-x-[28px] gap-y-[28px] p-[32px] max-xl:grid-cols-3 max-lg:grid-cols-2 max-md:grid-cols-1 max-md:gap-y-0 max-md:px-[18px] max-md:py-[6px]">
              {links.map((l) => {
                const expanded = sub === l.label;
                return (
                  <div key={l.label} className="flex flex-col gap-[10px] max-md:gap-0 max-md:border-b max-md:border-line max-md:last:border-b-0">
                    <div className="flex items-center justify-between">
                      <Link href={l.href} className={cx("font-serif text-[16px] leading-[22px] font-bold hover:text-royal max-md:py-[14px]", isActive(l.href) ? "text-royal" : "text-brand")}>
                        {l.label}
                      </Link>
                      {l.children && (
                        <button
                          type="button"
                          className="flex size-[36px] items-center justify-center rounded-[8px] text-brand hover:bg-cream md:hidden"
                          onClick={() => setSub((v) => (v === l.label ? null : l.label))}
                          aria-label={`${expanded ? "Hide" : "Show"} ${l.label} links`}
                          aria-expanded={expanded}
                        >
                          <Chevron className={cx("size-[16px] transition-transform", expanded && "rotate-180")} />
                        </button>
                      )}
                    </div>
                    {l.children && (
                      <ul className={cx("flex flex-col gap-[2px] border-l-2 border-gold/60 pl-[12px] max-md:mb-[12px]", !expanded && "max-md:hidden")}>
                        {l.children
                          .filter((p) => p.href !== l.href)
                          .map((p) => (
                            <li key={p.href + p.label}>
                              <Link href={p.href} className={cx("block py-[5px] text-[14px] leading-[19px] transition-colors hover:text-royal", pathname === p.href ? "font-semibold text-royal" : "text-gray")}>
                                {p.label}
                              </Link>
                            </li>
                          ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Contact card */}
            <aside className="flex flex-col gap-[18px] bg-brand p-[28px] text-[14px] leading-[20px] text-slate-300 max-md:p-[20px]">
              <p className="text-[12px] font-extrabold tracking-[1px] text-gold-light uppercase">Quick Links</p>
              <div className="flex flex-wrap gap-[8px]">
                {site.nav.utility.map((u) => (
                  <Link key={u.href} href={u.href} className="rounded-full border border-white/15 px-[12px] py-[6px] text-[13px] font-semibold text-white transition-colors hover:border-gold hover:text-gold-light">
                    {u.label}
                  </Link>
                ))}
              </div>
              <div className="h-px bg-white/10" />
              <ul className="flex flex-col gap-[10px]">
                {c.phones.slice(0, 3).map((p) => (
                  <li key={p.value}>
                    <a href={tel(p.value)} className="flex items-center gap-[10px] hover:text-gold-light">
                      <Phone className="size-[14px] shrink-0 text-gold" />
                      <span>{p.label}:</span> <span className="font-semibold text-white">{p.value}</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${c.email}`} className="flex items-center gap-[10px] hover:text-gold-light">
                    <Mail className="size-[14px] shrink-0 text-gold" />
                    {c.email}
                  </a>
                </li>
                <li className="flex gap-[10px]">
                  <MapPin className="mt-[3px] size-[14px] shrink-0 text-gold" />
                  {c.address}
                </li>
              </ul>
              <Link href={site.nav.cta.href} className="mt-auto rounded-[10px] bg-gold px-[16px] py-[13px] text-center text-[13px] font-extrabold tracking-[0.3px] text-brand uppercase hover:bg-[#d6ad3a]">
                {site.nav.cta.label}
              </Link>
            </aside>
          </div>
        </div>
      </div>
    </header>
  );
}
