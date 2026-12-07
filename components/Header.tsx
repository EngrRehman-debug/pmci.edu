"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Site } from "@/lib/content";
import { ArrowButton, Img, cx } from "./ui";
import { Chevron, Close, Menu } from "./icons";

export default function Header({ site }: { site: Site }) {
  const pathname = usePathname();
  const overHero = pathname === "/"; // home page sits on a dark hero image
  const [pagesOpen, setPagesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const text = overHero ? "text-white" : "text-brand";

  return (
    <header className="absolute inset-x-0 top-0 z-50 section-x pt-[24px]">
      <nav
        className={cx(
          "hairline container-x relative rounded-[16px] p-[10px] backdrop-blur-[30px]",
          overHero ? "bg-brand/[0.01]" : "bg-white",
        )}
        style={{ ["--hl" as string]: overHero ? "rgba(255,255,255,0.13)" : "#e2e2e2" }}
      >
        <div className="flex h-[52px] items-center justify-between">
          <Link href="/" className="block h-[34px] w-[144px]" aria-label={site.name}>
            <Img src={overHero ? site.logos.light : site.logos.dark} alt={site.name} className="h-full w-full object-cover" eager />
          </Link>

          {/* Desktop links */}
          <div className="relative hidden items-center gap-[40px] xl:flex" onMouseLeave={() => setPagesOpen(false)}>
            {site.nav.links.map((l) =>
              l.children ? (
                <div key={l.label} className="relative py-[20px]" onMouseEnter={() => setPagesOpen(true)}>
                  <button
                    type="button"
                    onClick={() => setPagesOpen((v) => !v)}
                    className={cx("nav-link flex cursor-pointer items-center gap-[6px] text-[14px] leading-[14px] font-medium uppercase", pagesOpen ? "text-accent" : text)}
                    aria-expanded={pagesOpen}
                  >
                    {l.label}
                    <Chevron className={cx("size-[14px] transition-transform duration-[400ms] ease-[var(--spring-b2)]", pagesOpen && "rotate-180")} />
                  </button>
                  {/* Framer overlay: {opacity:0, y:30} -> {opacity:1, y:0}, spring damping 100 / stiffness 400 */}
                  <div
                    className={cx(
                      "absolute top-[46px] left-[-159px] grid w-[500px] grid-cols-2 gap-[24px] rounded-[10px] bg-brand p-[20px] transition-[opacity,transform,visibility] duration-[990ms] ease-[var(--spring-overlay)]",
                      pagesOpen ? "visible translate-y-0 opacity-100" : "invisible translate-y-[30px] opacity-0",
                    )}
                    style={{ transitionDelay: pagesOpen ? "0s" : "0s, 0s, 990ms" }}
                  >
                    {site.nav.pages.map((col, ci) => (
                      <div key={ci} className="flex flex-col gap-[16px]">
                        {col.map((p) => (
                          <Link
                            key={p.href + p.label}
                            href={p.href}
                            onClick={() => setPagesOpen(false)}
                            className="nav-link text-[14px] leading-[14px] font-medium text-white uppercase"
                          >
                            {p.label}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <Link key={l.label} href={l.href!} className={cx("nav-link text-[14px] leading-[14px] font-medium uppercase", text)}>
                  {l.label}
                </Link>
              ),
            )}
          </div>

          <div className="flex items-center gap-[16px]">
            <ArrowButton href={site.nav.cta.href} label={site.nav.cta.label} variant={overHero ? "light" : "dark"} className="hidden sm:inline-flex" />
            <button
              type="button"
              className={cx("flex size-10 items-center justify-center xl:hidden", text)}
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <Close /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile menu: Framer animates the header height with a 0.4s tween, ease [.44,0,.56,1] */}
        <div
          className={cx(
            "grid transition-[grid-template-rows] duration-[400ms] ease-[var(--ease-framer)] xl:hidden",
            mobileOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
          )}
          inert={!mobileOpen}
        >
          <div className="overflow-hidden">
            <div className="mt-[10px] flex flex-col gap-[16px] rounded-[10px] bg-brand p-[20px]">
              {site.nav.links
                .filter((l) => !l.children)
                .map((l) => (
                  <Link key={l.label} href={l.href!} onClick={() => setMobileOpen(false)} className="nav-link text-[14px] font-medium text-white uppercase">
                    {l.label}
                  </Link>
                ))}
              <div className="h-px bg-white/20" />
              {site.nav.pages.flat().map((p) => (
                <Link key={p.href + p.label} href={p.href} onClick={() => setMobileOpen(false)} className="nav-link text-[13px] font-medium text-white/80 uppercase">
                  {p.label}
                </Link>
              ))}
              <ArrowButton href={site.nav.cta.href} label={site.nav.cta.label} variant="light" className="mt-[8px] sm:hidden" />
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
