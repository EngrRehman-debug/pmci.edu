import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "./icons";
import { SectionLabel } from "./ui";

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
    <section className="hero-band relative flex min-h-[100svh] items-center overflow-hidden section-x pt-[190px] pb-[100px] text-brand max-md:pt-[150px] max-md:pb-[70px]">
      {/* Outlined code in the background */}
      <span
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[42%] font-serif text-[min(46vw,560px)] leading-none font-black text-transparent select-none [-webkit-text-stroke:1.5px_rgba(61,120,173,0.18)]"
      >
        {code}
      </span>

      <div className="relative mx-auto flex w-[720px] max-w-full flex-col items-center gap-[26px] text-center">
        <SectionLabel>{label}</SectionLabel>
        <h1 className="t-h1-sm text-balance">{title}</h1>
        <p className="max-w-[540px] text-[18px] leading-[29px] text-gray max-md:text-[16px] max-md:leading-[26px]">{text}</p>
        <div className="flex flex-wrap justify-center gap-[12px] pt-[6px]">{actions}</div>

        {links && links.length > 0 && (
          <div className="mt-[30px] w-full border-t border-brand/10 pt-[30px]">
            <p className="mb-[16px] text-[14px] text-gray uppercase">Or try one of these</p>
            <ul className="grid grid-cols-3 gap-[10px] max-md:grid-cols-2">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="group flex items-center justify-between gap-[10px] hairline rounded-[10px] bg-white px-[16px] py-[13px] text-left text-[14px] font-medium text-brand transition-colors hover:text-accent"
                  >
                    {l.label}
                    <ArrowRight className="size-[13px] shrink-0 text-accent transition-transform group-hover:translate-x-[3px]" />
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
