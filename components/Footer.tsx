import Link from "next/link";
import type { Site } from "@/lib/content";
import { Img, Squiggle } from "./ui";
import { Reveal } from "./motion";

const tel = (n: string) => `tel:+92${n.replace(/\D/g, "").replace(/^0/, "")}`;

export default function Footer({ site }: { site: Site }) {
  const f = site.footer;
  const c = site.contact;
  return (
    <footer className="relative overflow-hidden section-x pb-[32px] max-xl:pb-[80px] max-md:pb-[60px]">
      <Squiggle className="top-[264px] left-[770px] hidden h-[641px] w-[735px] xl:block" />
      <Reveal className="hairline container-x relative flex flex-col gap-[100px] pt-[120px] max-xl:gap-[40px] max-xl:pt-[80px] max-md:gap-[32px] max-md:pt-[60px]" style={{ ["--hl" as string]: "transparent" }}>
        <span className="absolute inset-x-0 top-0 h-px bg-brand" />
        {/* Crest + contact */}
        <div className="flex justify-between gap-[40px] max-xl:flex-col max-xl:gap-[32px] max-md:gap-[24px]">
          <div className="flex w-[560px] max-w-full shrink-0 flex-col gap-[24px]">
            <Link href="/" className="flex items-center gap-[20px]" aria-label={`${site.name} home`}>
              <Img src={site.logos.crest} alt={site.logos.alt} sizes="110px" className="size-[110px] shrink-0 object-contain max-md:size-[72px]" />
              <span className="t-h3 text-brand">{site.name}</span>
            </Link>
            <p className="t-body max-w-[520px]">{site.about}</p>
          </div>
          <div className="flex w-[580px] max-w-full flex-col gap-[40px] pl-[40px] max-xl:w-full max-xl:gap-[24px] max-xl:pl-0 max-md:gap-[20px]">
            <div className="flex justify-between gap-[10px] max-md:flex-col">
              <h2 className="t-h4 text-brand capitalize">{f.contactTitle}</h2>
              <div className="flex flex-col items-end gap-[10px] max-md:items-start">
                {c.phones.map((p) => (
                  <a key={p.value} href={tel(p.value)} className="foot-link text-[16px] leading-[20px] font-medium text-brand">
                    {p.label}: {p.value}
                  </a>
                ))}
                <a href={`mailto:${c.email}`} className="foot-link t-link18 text-brand">
                  {c.email}
                </a>
              </div>
            </div>
            <div className="flex justify-between gap-[20px] max-md:flex-col max-md:gap-[10px]">
              <h2 className="t-h4 text-brand capitalize">{f.addressTitle}</h2>
              <address className="w-[285px] text-right text-[18px] leading-[28.8px] font-medium text-brand not-italic max-md:text-left">
                <a href={c.mapUrl} target="_blank" rel="noopener" className="foot-link">
                  {c.address}
                </a>
              </address>
            </div>
            <div className="flex justify-between gap-[20px] max-md:flex-col max-md:gap-[10px]">
              <h2 className="t-h4 text-brand capitalize">{f.hoursTitle.replace(/:$/, "")}</h2>
              <ul className="flex flex-col items-end gap-[8px] text-[16px] leading-[20px] font-medium text-brand max-md:items-start">
                {f.hours.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Menus */}
        <nav aria-label="Footer" className="grid grid-cols-3 gap-[40px] max-xl:grid-cols-2 max-md:grid-cols-1 max-md:gap-[28px]">
          {f.menus.map((m) => (
            <div key={m.title} className="flex flex-col gap-[20px]">
              <h2 className="t-h5 text-brand">{m.title}</h2>
              <ul className="flex flex-col gap-[14px]">
                {m.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="foot-link text-[16px] leading-[20px] font-medium text-brand">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* Copyright */}
        <div className="relative flex items-center justify-between gap-[16px] pt-[16px] max-md:flex-col max-md:items-start max-md:gap-[10px]">
          <span className="absolute inset-x-0 top-0 h-px bg-line" />
          <p className="text-[16px] leading-[27.2px] text-brand">{f.copyright}</p>
          <div className="flex flex-wrap gap-[14px]">
            <a href={c.whatsapp} target="_blank" rel="noopener" className="foot-link t-link18 text-brand">
              WhatsApp
            </a>
            <a href={c.lms} target="_blank" rel="noopener" className="foot-link t-link18 text-brand">
              LMS
            </a>
            {f.legal.map((l) => (
              <Link key={l.label} href={l.href} className="foot-link t-link18 text-brand">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </Reveal>
    </footer>
  );
}
