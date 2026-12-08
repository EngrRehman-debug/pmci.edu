import Link from "next/link";
import type { Site } from "@/lib/content";
import { Img } from "./ui";
import { Calendar, Mail, MapPin, Phone } from "./icons";

const tel = (n: string) => `tel:+92${n.replace(/\D/g, "").replace(/^0/, "")}`;

/** PMCI footer (style of pmci.edu.pk): navy, gold top rule, three link columns and the helplines. */
export default function Footer({ site }: { site: Site }) {
  const f = site.footer;
  const c = site.contact;
  return (
    <footer className="bg-deep text-[14px] leading-[22px] text-slate-300 border-t-4 border-gold">
      <div className="section-x">
        <div className="container-x grid grid-cols-[1.4fr_1fr_1fr_1.1fr] gap-[40px] py-[64px] max-xl:grid-cols-2 max-xl:py-[56px] max-md:grid-cols-1 max-md:gap-[32px] max-md:py-[44px]">
          {/* Crest + about + contact */}
          <div className="flex flex-col gap-[18px]">
            <Link href="/" className="flex items-center gap-[12px]" aria-label={`${site.name} home`}>
              <Img src={site.logos.crest} alt={site.logos.alt} sizes="56px" className="size-[56px] shrink-0 rounded-full bg-white object-contain" />
              <span className="font-serif text-[16px] leading-[22px] font-bold text-white">{site.name}</span>
            </Link>
            <p className="max-w-[380px] text-slate-400">{site.about}</p>
            <ul className="flex flex-col gap-[10px]">
              <li className="flex gap-[10px]">
                <MapPin className="mt-[3px] size-[15px] shrink-0 text-gold" />
                <a href={c.mapUrl} target="_blank" rel="noopener" className="hover:text-gold-light">
                  {c.address}
                </a>
              </li>
              <li className="flex gap-[10px]">
                <Mail className="mt-[3px] size-[15px] shrink-0 text-gold" />
                <a href={`mailto:${c.email}`} className="hover:text-gold-light">
                  {c.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Two link menus */}
          {f.menus.slice(0, 2).map((m) => (
            <FooterMenu key={m.title} title={m.title} links={m.links} />
          ))}

          {/* Helplines + hours */}
          <div className="flex flex-col gap-[14px]">
            <h2 className="border-l-2 border-gold pl-[8px] font-serif text-[12px] leading-[16px] font-bold tracking-[0.6px] text-white uppercase">{f.contactTitle}</h2>
            <ul className="flex flex-col gap-[8px]">
              {c.phones.map((p) => (
                <li key={p.value}>
                  <a href={tel(p.value)} className="flex items-center gap-[8px] hover:text-gold-light">
                    <Phone className="size-[13px] shrink-0 text-gold" />
                    <span className="text-slate-400">{p.label}:</span> <span className="font-semibold text-white">{p.value}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex gap-[8px] pt-[4px]">
              <Calendar className="mt-[3px] size-[13px] shrink-0 text-gold" />
              <ul className="flex flex-col gap-[2px] text-slate-400">
                {f.hours.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Quick links row (third menu) */}
        {f.menus[2] && (
          <nav aria-label={f.menus[2].title} className="container-x flex flex-wrap gap-x-[22px] gap-y-[8px] border-t border-white/10 py-[18px]">
            {f.menus[2].links.map((l) => (
              <Link key={l.label} href={l.href} className="text-[13px] font-semibold text-slate-300 hover:text-gold-light">
                {l.label}
              </Link>
            ))}
          </nav>
        )}

        {/* Copyright */}
        <div className="container-x flex items-center justify-between gap-[16px] border-t border-white/10 py-[18px] text-[12.5px] text-slate-400 max-md:flex-col max-md:items-start max-md:gap-[10px]">
          <p>{f.copyright}</p>
          <div className="flex flex-wrap gap-x-[18px] gap-y-[6px]">
            <a href={c.whatsapp} target="_blank" rel="noopener" className="hover:text-gold-light">
              WhatsApp
            </a>
            <a href={c.lms} target="_blank" rel="noopener" className="hover:text-gold-light">
              LMS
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

function FooterMenu({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div className="flex flex-col gap-[14px]">
      <h2 className="border-l-2 border-gold pl-[8px] font-serif text-[12px] leading-[16px] font-bold tracking-[0.6px] text-white uppercase">{title}</h2>
      <ul className="flex flex-col gap-[8px]">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="transition-colors hover:text-gold-light">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
