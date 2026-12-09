"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { SearchEntry, Site } from "@/lib/content";
import NavSearch from "./NavSearch";
import { ArrowButton, Img, cx } from "./ui";
import { ArrowRight, Chevron, Close, Mail, MapPin, Menu, Phone } from "./icons";

const tel = (n: string) => `tel:+92${n.replace(/\D/g, "").replace(/^0/, "")}`;

/**
 * Framer-style floating nav (rounded, blurred bar) in PMCI colours.
 * A navy info bar sits above it and slides away on scroll; a Menu button on the right opens the full menu.
 */
export default function Header({ site, searchIndex }: { site: Site; searchIndex: SearchEntry[] }) {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [sub, setSub] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const c = site.contact;
  const glass = onHome && !scrolled && !menuOpen; // transparent over the home hero only

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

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
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("keydown", esc);
    };
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));
  const links = site.nav.links;
  const popular = ["School of Medicine", "School of Dentistry", "Fee Structure", "Merit Calculator", "Hostels", "Faculty"]
    .map((label) => links.flatMap((l) => l.children ?? []).find((ch) => ch.label === label))
    .filter((l): l is { label: string; href: string } => !!l);
  const quick = [...site.nav.utility.filter((u) => !["Search", "LMS"].includes(u.label)), { label: "Contact", href: "/contact" }].slice(0, 6);

  return (
    <header className={cx("pointer-events-none fixed inset-x-0 top-0 z-50 [&>*]:pointer-events-auto", (scrolled || menuOpen) && "scrolled")}>
      {/* Eduvera floating bar: glass over the home hero, white everywhere else */}
      <div
        className={cx(
          "!pointer-events-none section-x pt-[24px] transition-transform duration-[450ms] ease-[var(--ease-framer)] max-md:pt-[16px] [&>nav]:pointer-events-auto",
          hidden && !menuOpen && "-translate-y-[130%]",
        )}
      >
        <nav
          aria-label="Main"
          className={cx(
            "hairline container-x relative rounded-[16px] p-[10px] backdrop-blur-[30px] transition-[background-color,box-shadow] duration-300",
            glass ? "bg-brand/[0.01]" : "bg-white shadow-[0_20px_40px_rgba(0,0,0,0.06)]",
          )}
          style={{ ["--hl" as string]: glass ? "rgba(255,255,255,0.13)" : "#e2e2e2" }}
        >
          <div className="flex h-[52px] items-center justify-between gap-[12px] max-md:h-[34px]">
            <Link href="/" className="flex min-w-0 shrink-0 items-center gap-[10px] pl-[4px]" aria-label={`${site.name} home`}>
              <Img src={site.logos.crest} alt={site.logos.alt} sizes="40px" eager className="size-[40px] shrink-0 rounded-full bg-white object-contain max-md:size-[34px]" />
              <span className={cx("flex min-w-0 flex-col", glass ? "text-white" : "text-brand")}>
                <span className="text-[22px] leading-[24px] font-semibold tracking-[-0.44px]">{site.shortName}</span>
                <span className={cx("truncate text-[11px] leading-[14px] font-medium tracking-[0.2px] uppercase max-[420px]:hidden", glass ? "text-white/70" : "text-gray")}>
                  {site.name}
                </span>
              </span>
            </Link>

            <div className="flex min-w-0 flex-1 items-center justify-end gap-[10px]">
              <NavSearch index={searchIndex} glass={glass} popular={popular} />
              <ArrowButton href={site.nav.cta.href} label={site.nav.cta.label} variant={glass ? "light" : "dark"} className="max-sm:hidden" />
              <button
                type="button"
                className={cx(
                  "flex size-[52px] cursor-pointer items-center justify-center rounded-[10px] transition-colors max-md:size-[34px]",
                  menuOpen ? "bg-accent text-white" : glass ? "text-white hover:text-accent" : "text-brand hover:text-accent",
                )}
                onClick={() => setMenuOpen((v) => !v)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="site-menu"
              >
                {menuOpen ? <Close className="size-[22px]" /> : <Menu className="size-[28px] max-md:size-[32px]" />}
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
            "container-x overflow-hidden rounded-[16px] bg-white shadow-[0_30px_60px_-20px_rgba(79,37,35,0.5)] transition-[opacity,translate,visibility] duration-[450ms] ease-[var(--spring)]",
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
                      <Link href={l.href} className={cx("nav-link text-[14px] leading-[18px] font-medium uppercase max-md:py-[14px]", isActive(l.href) ? "text-accent" : "text-brand")}>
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
                      <ul className={cx("flex flex-col gap-[2px] border-l border-line pl-[12px] max-md:mb-[12px]", !expanded && "max-md:hidden")}>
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
            <aside className="flex flex-col gap-[18px] bg-brand p-[28px] text-[14px] leading-[20px] text-white/75 max-md:p-[20px]">
              {/* Phones keep only the Admissions button here */}
              <p className="text-[14px] leading-[14px] text-white uppercase max-md:hidden">Quick Links</p>
              <div className="grid grid-cols-2 gap-[8px] max-md:hidden">
                {quick.map((u) => (
                  <Link
                    key={u.href}
                    href={u.href}
                    className="group/q flex items-center justify-between gap-[8px] rounded-[10px] bg-white/[0.06] px-[12px] py-[10px] text-[13.5px] font-semibold text-white ring-1 ring-white/10 transition-all hover:bg-white/[0.12] hover:ring-gold/60"
                  >
                    <span>{u.label}</span>
                    <ArrowRight className="size-[12px] text-gold-light opacity-50 transition-all group-hover/q:translate-x-[2px] group-hover/q:opacity-100" />
                  </Link>
                ))}
              </div>
              <div className="h-px bg-white/10 max-md:hidden" />
              <ul className="flex flex-col gap-[10px] max-md:hidden">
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
              <div className="mt-auto flex flex-col gap-[10px] pt-[6px] max-md:pt-0">
                <ArrowButton href={site.nav.cta.href} label={site.nav.cta.label} variant="accent" full />
                <a
                  href={c.lms}
                  target="_blank"
                  rel="noopener"
                  className="flex h-[50px] items-center justify-center gap-[8px] rounded-[10px] border border-white/25 max-md:hidden text-[13px] font-bold tracking-[0.3px] text-white uppercase transition-colors hover:border-gold hover:text-gold-light"
                >
                  Portal Login
                  <ArrowRight className="size-[13px] -rotate-45" />
                </a>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </header>
  );
}
