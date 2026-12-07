"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Site } from "@/lib/content";
import { ArrowButton, Img, cx } from "./ui";
import { Chevron, Close, Menu } from "./icons";

export default function Header({ site }: { site: Site }) {
  const pathname = usePathname();
  const overHero = pathname === "/"; // home page sits on a dark hero image
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSub, setMobileSub] = useState<string | null>(null);

  useEffect(() => {
    setOpen(null);
    setMobileOpen(false);
  }, [pathname]);

  const text = overHero ? "text-white" : "text-brand";
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));

  return (
    <header className="absolute inset-x-0 top-0 z-50 section-x pt-[24px]">
      <nav
        aria-label="Main"
        className={cx("hairline container-x relative rounded-[16px] p-[10px] backdrop-blur-[30px]", overHero ? "bg-brand/[0.01]" : "bg-white")}
        style={{ ["--hl" as string]: overHero ? "rgba(255,255,255,0.13)" : "#e2e2e2" }}
      >
        <div className="flex h-[52px] items-center justify-between gap-[16px]">
          <Link href="/" className="flex shrink-0 items-center gap-[10px]" aria-label={`${site.name} home`}>
            <Img src={site.logos.crest} alt={site.logos.alt} sizes="44px" eager className="size-[44px] rounded-full bg-white object-contain" />
            <span className={cx("flex flex-col leading-none", text)}>
              <span className="text-[20px] leading-[20px] font-semibold tracking-[-0.4px]">{site.shortName}</span>
              <span className="text-[11px] leading-[14px] font-medium uppercase opacity-80 max-sm:hidden min-[1360px]:hidden">{site.tagline}</span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden items-center gap-[14px] min-[1360px]:flex min-[1600px]:gap-[20px]" onMouseLeave={() => setOpen(null)}>
            {site.nav.links.map((l) =>
              l.children ? (
                <div key={l.label} className="relative py-[20px]" onMouseEnter={() => setOpen(l.label)}>
                  <button
                    type="button"
                    onClick={() => setOpen((v) => (v === l.label ? null : l.label))}
                    className={cx(
                      "nav-link flex cursor-pointer items-center gap-[4px] text-[13px] leading-[14px] font-medium whitespace-nowrap uppercase",
                      open === l.label || isActive(l.href) ? "text-accent" : text,
                    )}
                    aria-expanded={open === l.label}
                  >
                    {l.label}
                    <Chevron className={cx("size-[14px] transition-transform duration-[400ms] ease-[var(--spring-b2)]", open === l.label && "rotate-180")} />
                  </button>
                  {/* Framer overlay: {opacity:0, y:30} -> {opacity:1, y:0}, spring damping 100 / stiffness 400 */}
                  <div
                    className={cx(
                      "absolute top-[46px] left-[-20px] flex w-[260px] flex-col gap-[16px] rounded-[10px] bg-brand p-[20px] transition-[opacity,transform,visibility] duration-[990ms] ease-[var(--spring-overlay)]",
                      open === l.label ? "visible translate-y-0 opacity-100" : "invisible translate-y-[30px] opacity-0",
                    )}
                  >
                    {l.children.map((p) => (
                      <Link key={p.href + p.label} href={p.href} className="nav-link text-[14px] leading-[16px] font-medium text-white uppercase">
                        {p.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link key={l.label} href={l.href} className={cx("nav-link text-[13px] leading-[14px] font-medium whitespace-nowrap uppercase", isActive(l.href) ? "text-accent" : text)}>
                  {l.label}
                </Link>
              ),
            )}
          </div>

          <div className="flex items-center gap-[16px]">
            <ArrowButton href={site.nav.cta.href} label={site.nav.cta.label} variant={overHero ? "light" : "dark"} className="hidden sm:inline-flex" />
            <button
              type="button"
              className={cx("flex size-10 items-center justify-center min-[1360px]:hidden", text)}
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <Close /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile menu: Framer animates the header height with a 0.4s tween, ease [.44,0,.56,1] */}
        <div
          className={cx("grid transition-[grid-template-rows] duration-[400ms] ease-[var(--ease-framer)] min-[1360px]:hidden", mobileOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
          inert={!mobileOpen}
        >
          <div className="overflow-hidden">
            <div className="mt-[10px] flex max-h-[70vh] flex-col gap-[16px] overflow-y-auto rounded-[10px] bg-brand p-[20px]" data-lenis-prevent>
              {site.nav.links.map((l) =>
                l.children ? (
                  <div key={l.label} className="flex flex-col gap-[12px]">
                    <button
                      type="button"
                      onClick={() => setMobileSub((v) => (v === l.label ? null : l.label))}
                      className="flex items-center justify-between text-[14px] font-medium text-white uppercase"
                      aria-expanded={mobileSub === l.label}
                    >
                      {l.label}
                      <Chevron className={cx("size-[14px] transition-transform", mobileSub === l.label && "rotate-180")} />
                    </button>
                    {mobileSub === l.label && (
                      <div className="flex flex-col gap-[12px] pl-[14px]">
                        {l.children.map((p) => (
                          <Link key={p.href + p.label} href={p.href} className="nav-link text-[13px] font-medium text-white/80 uppercase">
                            {p.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link key={l.label} href={l.href} className="nav-link text-[14px] font-medium text-white uppercase">
                    {l.label}
                  </Link>
                ),
              )}
              <div className="h-px bg-white/20" />
              <div className="flex flex-wrap gap-x-[20px] gap-y-[12px]">
                {site.nav.utility.map((p) => (
                  <Link key={p.href} href={p.href} className="nav-link text-[13px] font-medium text-white/80 uppercase">
                    {p.label}
                  </Link>
                ))}
              </div>
              <ArrowButton href={site.nav.cta.href} label={site.nav.cta.label} variant="light" className="mt-[8px] sm:hidden" />
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
