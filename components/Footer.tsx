import Link from "next/link";
import type { Site } from "@/lib/content";
import { ArrowButton, Img } from "./ui";
import { ArrowRight, Mail, MapPin, Phone } from "./icons";

const tel = (n: string) => `tel:+92${n.replace(/\D/g, "").replace(/^0/, "")}`;

type L = { label: string; href: string };
type Group = { label: string; href: string; links: L[] };

// Footer columns: two site sections stacked per column so the four columns come out even.
const COLUMNS = [
  ["About", "Hospital"],
  ["Programs", "Research & Quality"],
  ["Admissions", "Contact"],
  ["Academics", "Campus Life"],
];

/** PMCI footer: brand + contact, every site section with its pages, helplines strip, quick links, legal. */
export default function Footer({ site }: { site: Site }) {
  const f = site.footer;
  const c = site.contact;
  const groups: Group[] = site.nav.links.map((l) => ({
    label: l.label,
    href: l.href,
    links: (l.children ?? []).filter((ch) => ch.href !== l.href),
  }));
  const byLabel = (label: string) => groups.find((g) => g.label === label);
  const placed = new Set(COLUMNS.flat());
  const columns = COLUMNS.map((col) => col.map(byLabel).filter((g): g is Group => !!g));
  // Any section not in the plan joins the shortest column
  for (const g of groups.filter((g) => !placed.has(g.label))) columns.sort((a, b) => a.length - b.length)[0].push(g);

  return (
    <footer className="dark-foot relative overflow-hidden bg-deep text-[16px] leading-[27.2px] text-white/65">
      <div className="relative section-x">
        {/* Brand + sections */}
        <div className="container-nav grid grid-cols-[minmax(0,1.1fr)_minmax(0,3fr)] gap-[56px] py-[120px] max-xl:grid-cols-1 max-xl:gap-[48px] max-xl:py-[80px] max-md:py-[60px]">
          <div className="flex flex-col gap-[22px]">
            <Link href="/" className="flex items-center gap-[12px]" aria-label={`${site.name} home`}>
              <Img src={site.logos.crest} alt={site.logos.alt} sizes="60px" className="size-[60px] shrink-0 rounded-full bg-white object-contain" />
              <span className="flex flex-col">
                <span className="text-[32px] leading-[34px] font-semibold tracking-[-0.64px] text-white">{site.shortName}</span>
                <span className="text-[12px] leading-[15px] font-medium tracking-[0.3px] text-white/55 uppercase">{site.name}</span>
              </span>
            </Link>
            <p className="max-w-[400px] text-white/65">{site.about}</p>
            <ul className="flex flex-col gap-[12px]">
              <li>
                <a href={c.mapUrl} target="_blank" rel="noopener" className="flex gap-[10px] foot-link font-medium text-white/85">
                  <MapPin className="mt-[5px] size-[15px] shrink-0 text-gold-light" />
                  {c.address}
                </a>
              </li>
              <li>
                <a href={`mailto:${c.email}`} className="flex gap-[10px] foot-link font-medium text-white/85">
                  <Mail className="mt-[5px] size-[15px] shrink-0 text-gold-light" />
                  {c.email}
                </a>
              </li>
            </ul>
            <div className="flex flex-wrap gap-[10px] pt-[4px]">
              <ArrowButton href={site.nav.cta.href} label={site.nav.cta.label} variant="light" />
              <a href={c.lms} target="_blank" rel="noopener" className="foot-link hairline flex h-[52px] items-center gap-[8px] rounded-[10px] px-[20px] text-[14px] font-semibold text-white uppercase" style={{ ["--hl" as string]: "rgba(255,255,255,0.22)" }}>
                Portal Login
                <ArrowRight className="size-[12px] -rotate-45" />
              </a>
            </div>
          </div>

          {/* Laptop: four columns on two shared rows, so the second headings (Hospital, Research & Quality, Contact, Campus Life) line up.
              Tablet and phone: the sections flow into two balanced columns, so no column is left with a gap */}
          <nav aria-label="Footer" className="grid grid-flow-col grid-cols-4 grid-rows-[auto_auto] gap-x-[32px] gap-y-[38px] max-lg:block max-lg:columns-2 max-lg:gap-x-[32px] max-md:gap-x-[20px]">
            {columns.map((col, i) => (
              <div key={i} className="contents">
                {col.map((g) => (
                  <div key={g.label} className="flex flex-col gap-[14px] max-lg:mb-[34px] max-lg:break-inside-avoid">
                    <Link href={g.href} className="foot-link w-fit text-[20px] leading-[24px] font-semibold tracking-[-0.4px] text-white">
                      {g.label}
                    </Link>
                    <ul className="flex flex-col gap-[9px]">
                      {g.links.map((l) => (
                        <li key={l.href + l.label}>
                          <Link href={l.href} className="group inline-flex items-center gap-[6px] foot-link text-[15px] leading-[20px] font-medium text-white/65">
                            <ArrowRight className="size-[11px] -ml-[17px] opacity-0 transition-all duration-300 group-hover:ml-0 group-hover:opacity-100" />
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </nav>
        </div>

        {/* Helplines + hours */}
        <div className="container-nav flex items-start justify-between gap-[32px] border-t border-white/[0.12] py-[28px] max-lg:flex-col max-lg:gap-[18px]">
          <ul className="flex flex-wrap gap-x-[40px] gap-y-[14px] max-md:grid max-md:grid-cols-2 max-md:gap-x-[20px]">
            {c.phones.map((p) => (
              <li key={p.value}>
                <a href={tel(p.value)} className="group flex flex-col gap-[2px]">
                  <span className="text-[12px] tracking-[0.3px] text-white/50 uppercase">{p.label}</span>
                  <span className="flex items-center gap-[7px] t-link18 text-white transition-colors group-hover:text-gold-light">
                    <Phone className="size-[13px] text-gold-light" />
                    {p.value}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <ul className="flex flex-col gap-[2px] text-[14px] leading-[22px] text-white/55 lg:text-right">
            {f.hours.map((h) => (
              <li key={h} className="whitespace-nowrap">
                {h}
              </li>
            ))}
          </ul>
        </div>

        {/* Copyright */}
        <div className="container-nav flex items-center justify-between gap-[16px] border-t border-white/[0.12] py-[20px] text-[16px] text-white/70 max-md:flex-col max-md:items-start max-md:gap-[10px]">
          <p>{f.copyright}</p>
          <div className="flex flex-wrap gap-x-[18px] gap-y-[6px]">
            <a href={c.whatsapp} target="_blank" rel="noopener" className="foot-link">
              WhatsApp
            </a>
            {f.legal.map((l) => (
              <Link key={l.label} href={l.href} className="foot-link">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
