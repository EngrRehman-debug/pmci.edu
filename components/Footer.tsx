import Link from "next/link";
import type { Site } from "@/lib/content";
import { Img, Squiggle } from "./ui";
import { Reveal } from "./motion";

export default function Footer({ site }: { site: Site }) {
  const f = site.footer;
  const c = site.contact;
  return (
    <footer className="relative overflow-hidden section-x pb-[32px]">
      <Squiggle className="top-[264px] left-[770px] hidden h-[641px] w-[735px] xl:block" />
      <Reveal className="hairline container-x relative flex flex-col gap-[120px] pt-[120px] max-md:gap-[64px] max-md:pt-[64px]" style={{ ["--hl" as string]: "transparent" }}>
        <span className="absolute inset-x-0 top-0 h-px bg-brand" />
        {/* Logo + contact */}
        <div className="flex justify-between gap-[40px] max-lg:flex-col">
          <Link href="/" className="block h-[127px] w-[600px] max-w-full shrink-0">
            <Img src={site.logos.footer} alt={site.name} className="h-full w-full object-contain object-left" />
          </Link>
          <div className="flex w-[580px] max-w-full flex-col gap-[50px] pl-[40px] max-lg:pl-0">
            <div className="flex items-center justify-between gap-[10px]">
              <h4 className="t-h4 text-brand capitalize">{f.contactTitle}</h4>
              <div className="flex flex-col items-end gap-[10px]">
                <a href={`tel:${c.phone}`} className="nav-link t-link18 text-brand">{c.phone}</a>
                <a href={`mailto:${c.email}`} className="nav-link t-link18 text-brand">{c.email}</a>
              </div>
            </div>
            <div className="flex items-center justify-between gap-[20px]">
              <h4 className="t-h4 text-brand capitalize">{f.addressTitle}</h4>
              <p className="w-[285px] text-right text-[18px] leading-[28.8px] font-medium text-brand capitalize">{c.address}</p>
            </div>
          </div>
        </div>

        {/* Menus */}
        <div className="flex w-[640px] max-w-full flex-col gap-[80px] max-md:gap-[48px]">
          {f.menus.map((m) => (
            <div key={m.title} className="flex gap-[10px]">
              <h4 className="t-h4 shrink-0 text-brand capitalize">{m.title}</h4>
              <div className="flex flex-1 flex-col items-end gap-[14px]">
                {m.links.map((l) => (
                  <Link key={l.label} href={l.href} className="nav-link t-link18 text-brand">
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="relative flex items-center justify-between gap-[16px] pt-[16px] max-md:flex-col max-md:items-start">
          <span className="absolute inset-x-0 top-0 h-px bg-line" />
          <p className="text-[16px] leading-[27.2px] text-brand">{f.copyright}</p>
          <div className="flex gap-[14px]">
            {f.legal.map((l) => (
              <Link key={l.label} href={l.href} className="nav-link t-link18 text-brand">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </Reveal>
    </footer>
  );
}
