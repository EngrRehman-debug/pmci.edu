import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "./icons";

type L = { label: string; href: string };

/** Full-height navy error screen shared by the 404 page and the runtime error boundary. */
export default function ErrorScreen({
  code,
  label,
  title,
  text,
  actions,
  links,
}: {
  code: string;
  label: string;
  title: string;
  text: string;
  actions: ReactNode;
  links?: L[];
}) {
  return (
    <section className="hero-band relative flex min-h-[100svh] items-center overflow-hidden section-x pt-[190px] pb-[100px] text-white max-md:pt-[150px] max-md:pb-[70px]">
      {/* Outlined code in the background */}
      <span
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[42%] font-serif text-[min(46vw,560px)] leading-none font-black text-transparent select-none [-webkit-text-stroke:1.5px_rgba(197,155,39,0.18)]"
      >
        {code}
      </span>

      <div className="relative mx-auto flex w-[720px] max-w-full flex-col items-center gap-[26px] text-center">
        <span className="rounded-[8px] border border-gold/40 bg-gold/10 px-[14px] py-[6px] text-[12px] font-extrabold tracking-[1.4px] text-gold-light uppercase">{label}</span>
        <h1 className="font-serif text-[64px] leading-[70px] font-black text-balance max-md:text-[40px] max-md:leading-[46px]">{title}</h1>
        <p className="max-w-[540px] text-[18px] leading-[29px] text-slate-300 max-md:text-[16px] max-md:leading-[26px]">{text}</p>
        <div className="flex flex-wrap justify-center gap-[12px] pt-[6px]">{actions}</div>

        {links && links.length > 0 && (
          <div className="mt-[30px] w-full border-t border-white/10 pt-[30px]">
            <p className="mb-[16px] text-[12px] font-extrabold tracking-[1.2px] text-slate-400 uppercase">Or try one of these</p>
            <ul className="grid grid-cols-3 gap-[10px] max-md:grid-cols-2">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="group flex items-center justify-between gap-[10px] rounded-[12px] border border-white/10 bg-white/[0.04] px-[16px] py-[13px] text-left text-[14px] font-semibold text-white transition-colors hover:border-gold/60 hover:bg-white/[0.08]"
                  >
                    {l.label}
                    <ArrowRight className="size-[13px] shrink-0 text-gold transition-transform group-hover:translate-x-[3px]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
