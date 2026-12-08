import Link from "next/link";
import type { Site } from "@/lib/content";
import { Img } from "./ui";
import { ArrowRight, Calendar, Mail, MapPin, Phone } from "./icons";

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
  const quick = site.nav.utility.filter((u) => !["Search", "LMS"].includes(u.label));

  return (
    <footer className="border-t-4 border-gold bg-deep text-[14px] leading-[22px] text-slate-300">
      <div className="section-x">
        {/* Brand + sections */}
        <div className="container-x grid grid-cols-[minmax(0,1.1fr)_minmax(0,3fr)] gap-[56px] py-[72px] max-xl:grid-cols-1 max-xl:gap-[48px] max-md:py-[52px]">
          <div className="flex flex-col gap-[22px]">
            <Link href="/" className="flex items-center gap-[12px]" aria-label={`${site.name} home`}>
              <Img src={site.logos.crest} alt={site.logos.alt} sizes="60px" className="size-[60px] shrink-0 rounded-full bg-white object-contain" />
              <span className="flex flex-col">
                <span className="font-serif text-[22px] leading-[26px] font-black text-white">{site.shortName}</span>
                <span className="text-[11px] leading-[15px] font-semibold tracking-[0.5px] text-slate-400 uppercase">{site.name}</span>
              </span>
            </Link>
            <p className="max-w-[400px] text-slate-400">{site.about}</p>
            <ul className="flex flex-col gap-[12px]">
              <li>
                <a href={c.mapUrl} target="_blank" rel="noopener" className="flex gap-[10px] hover:text-gold-light">
                  <MapPin className="mt-[3px] size-[15px] shrink-0 text-gold" />
                  {c.address}
                </a>
              </li>
              <li>
                <a href={`mailto:${c.email}`} className="flex gap-[10px] hover:text-gold-light">
                  <Mail className="mt-[3px] size-[15px] shrink-0 text-gold" />
                  {c.email}
                </a>
              </li>
            </ul>
            <div className="flex flex-wrap gap-[10px] pt-[4px]">
              <Link href={site.nav.cta.href} className="rounded-[10px] bg-gold px-[16px] py-[11px] text-[12.5px] font-extrabold tracking-[0.3px] text-brand uppercase transition-colors hover:bg-gold-light">
                {site.nav.cta.label}
              </Link>
              <a href={c.lms} target="_blank" rel="noopener" className="flex items-center gap-[6px] rounded-[10px] border border-white/20 px-[16px] py-[11px] text-[12.5px] font-extrabold tracking-[0.3px] text-white uppercase transition-colors hover:border-gold hover:text-gold-light">
                Portal Login
                <ArrowRight className="size-[12px] -rotate-45" />
              </a>
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-4 gap-x-[32px] gap-y-[36px] max-lg:grid-cols-2 max-md:gap-x-[20px]">
            {columns.map((col, i) => (
              <div key={i} className="flex flex-col gap-[34px]">
                {col.map((g) => (
                  <div key={g.label} className="flex flex-col gap-[14px]">
                    <Link href={g.href} className="w-fit border-l-2 border-gold pl-[10px] font-serif text-[15px] leading-[20px] font-bold text-white transition-colors hover:text-gold-light">
                      {g.label}
                    </Link>
                    <ul className="flex flex-col gap-[9px]">
                      {g.links.map((l) => (
                        <li key={l.href + l.label}>
                          <Link href={l.href} className="group inline-flex items-center gap-[6px] text-[14px] leading-[19px] text-slate-400 transition-colors hover:text-gold-light">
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
        <div className="container-x grid grid-cols-[minmax(0,1fr)_auto] items-center gap-[28px] rounded-[18px] border border-white/10 bg-white/[0.03] p-[24px] max-lg:grid-cols-1 max-md:p-[18px]">
          <ul className="grid grid-cols-5 gap-[12px] max-xl:grid-cols-3 max-md:grid-cols-2">
            {c.phones.map((p) => (
              <li key={p.value}>
                <a href={tel(p.value)} className="group flex flex-col gap-[3px] rounded-[12px] px-[12px] py-[8px] transition-colors hover:bg-white/[0.06]">
                  <span className="flex items-center gap-[6px] text-[11.5px] font-bold tracking-[0.6px] text-slate-400 uppercase">
                    <Phone className="size-[12px] text-gold" />
                    {p.label}
                  </span>
                  <span className="text-[16px] font-bold text-white transition-colors group-hover:text-gold-light">{p.value}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="flex gap-[10px] border-l border-white/10 pl-[24px] max-lg:border-0 max-lg:border-t max-lg:pt-[18px] max-lg:pl-0">
            <Calendar className="mt-[3px] size-[14px] shrink-0 text-gold" />
            <ul className="flex flex-col gap-[2px] text-[13px] leading-[19px] text-slate-400">
              {f.hours.map((h) => (
                <li key={h} className="whitespace-nowrap">
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Quick links */}
        <nav aria-label="Quick links" className="container-x flex flex-wrap items-center gap-x-[8px] gap-y-[10px] pt-[28px] pb-[22px]">
          <span className="mr-[8px] text-[12px] font-extrabold tracking-[1px] text-gold-light uppercase">Quick Links</span>
          {quick.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-full border border-white/12 px-[14px] py-[6px] text-[13px] font-semibold text-slate-200 transition-colors hover:border-gold hover:text-gold-light">
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Copyright */}
        <div className="container-x flex items-center justify-between gap-[16px] border-t border-white/10 py-[20px] text-[12.5px] text-slate-400 max-md:flex-col max-md:items-start max-md:gap-[10px]">
          <p>{f.copyright}</p>
          <div className="flex flex-wrap gap-x-[18px] gap-y-[6px]">
            <a href={c.whatsapp} target="_blank" rel="noopener" className="hover:text-gold-light">
              WhatsApp
            </a>
            {f.legal.map((l) => (
              <Link key={l.label} href={l.href} className="hover:text-gold-light">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
