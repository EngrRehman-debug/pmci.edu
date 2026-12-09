import Link from "next/link";
import type { ReactNode } from "react";
import type { FacultyMember, NewsItem } from "@/lib/content";
import { ArrowRight } from "./icons";
import { Dot, Img, Square, cx } from "./ui";

/** Event card (Eduvera "Events"): square photo with a day/month badge, then location · category and the title. */
export function EventCard({ e }: { e: { title: string; day: string; month: string; location: string; category: string; image: string; href: string } }) {
  const external = /^https?:/.test(e.href);
  return (
    <Link href={e.href} {...(external ? { target: "_blank", rel: "noopener" } : {})} className="group flex flex-col gap-[30px] max-xl:gap-[20px]">
      <div className="relative aspect-square w-full overflow-hidden rounded-[10px]">
        <Img src={e.image} alt={e.title} sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw" className="card-zoom absolute inset-0 h-full w-full object-cover" />
        <div className="t-spring6 absolute top-[20px] right-[20px] flex w-[75px] flex-col items-center rounded-[8px] bg-white px-[20px] py-[14px] transition-[top,right] group-hover:top-[32px] group-hover:right-[32px]">
          <span className="t-h4 text-brand">{e.day}</span>
          <span className="text-[14px] leading-[14px] text-gray capitalize">{e.month}</span>
        </div>
      </div>
      <div className="flex flex-col gap-[14px]">
        <div className="flex items-center gap-[14px] text-[14px] leading-[14px] text-brand uppercase">
          <span>{e.location}</span>
          <Dot />
          <span className="opacity-70">{e.category}</span>
        </div>
        <h3 className="t-spring6 t-h5 text-brand capitalize transition-colors group-hover:text-accent">{e.title}</h3>
      </div>
    </Link>
  );
}

/** Faculty card (clone "Team" card). */
export function TeamCard({ m }: { m: FacultyMember }) {
  return (
    <Link href={`/academics/faculty/${m.slug}`} className="hairline card-shadow group flex h-full flex-col gap-[30px] rounded-[10px] bg-white p-[30px] max-xl:gap-[20px] max-xl:p-[20px]">
      <div className="relative aspect-square w-full overflow-hidden rounded-[10px]">
        <Img src={m.image} alt={m.name} sizes="(max-width: 767px) 100vw, 420px" className="card-zoom absolute inset-0 h-full w-full object-cover" />
      </div>
      <div className="flex flex-1 flex-col gap-[10px]">
        <p className="text-[12px] leading-[15px] font-extrabold tracking-[0.8px] text-accent uppercase">{m.dept}</p>
        <div className="flex flex-col gap-[6px]">
          <h3 className="t-h5 text-brand">{m.name}</h3>
          {m.designation && <p className="text-[13px] leading-[16px] font-medium text-gray">{m.designation}</p>}
        </div>
        <div className="flex items-center justify-between gap-[12px]">
          <p className="t-body">{m.qualification}</p>
          <ArrowRight className="t-spring6 size-[20px] shrink-0 text-accent transition-transform group-hover:translate-x-[4px]" />
        </div>
      </div>
    </Link>
  );
}

/** Facility card (clone "Event" card; the corner badge carries the facility tag). */
/** Facility card (home): photo with its badge, then the title on at most two lines. */
export function FacilityCard({ f }: { f: { title: string; badge?: string; image: string; href: string; meta?: string } }) {
  return (
    <Link href={f.href} className="group flex flex-col gap-[30px] max-xl:gap-[20px]">
      <div className="relative aspect-square w-full overflow-hidden rounded-[10px]">
        <Img src={f.image} alt={f.title} sizes="(max-width: 767px) 100vw, 420px" className="card-zoom absolute inset-0 h-full w-full object-cover" />
        {f.badge && (
          <div className="t-spring6 absolute top-[20px] right-[20px] flex max-w-[60%] flex-col items-center rounded-[8px] bg-white px-[16px] py-[12px] text-center transition-[top,right] group-hover:top-[32px] group-hover:right-[32px]">
            <span className="text-[16px] leading-[18px] font-semibold text-brand">{f.badge}</span>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-[14px]">
        {f.meta && <p className="text-[14px] leading-[14px] text-brand uppercase opacity-70">{f.meta}</p>}
        <h3 className="t-spring6 t-h5 line-clamp-2 text-brand transition-colors group-hover:text-accent">{f.title}</h3>
      </div>
    </Link>
  );
}

/** News card (clone "Blog" card). */
export function NewsCard({ p, tall }: { p: NewsItem; tall?: boolean }) {
  // Eduvera blog card: photo with a frosted category tag top-right, then author · date and the title
  return (
    <Link href={`/news/${p.slug}`} className="group flex flex-col gap-[30px] max-xl:gap-[20px]">
      <div className={cx("relative w-full overflow-hidden rounded-[10px] max-md:h-[250px]", tall ? "h-[400px] max-xl:h-[329px]" : "h-[300px] max-xl:h-[329px]")}>
        <Img src={p.image} alt={p.title} sizes="(max-width: 767px) 100vw, 420px" className="card-zoom absolute inset-0 h-full w-full object-cover" />
        <span
          className="hairline !absolute top-[16px] right-[16px] rounded-[6px] bg-black/25 px-[12px] py-[8px] text-[14px] leading-[14px] text-white capitalize backdrop-blur-[20px]"
          style={{ ["--hl" as string]: "rgba(255,255,255,0.16)" }}
        >
          {p.category}
        </span>
      </div>
      <div className="flex flex-col gap-[14px]">
        <Meta author={p.author} date={p.date} />
        <h3 className="t-h5 text-brand capitalize">{p.title}</h3>
      </div>
    </Link>
  );
}
export function Meta({ author, date, className }: { author: string; date: string; className?: string }) {
  return (
    <div className={cx("flex items-center gap-[14px] text-[14px] leading-[14px] text-brand capitalize", className)}>
      <span>{author}</span>
      <Dot />
      <span>{date}</span>
    </div>
  );
}

/**
 * Title + text card used on every content page (the home page keeps its own stepped set): white, tall,
 * title on top and text settled at the bottom. It fills its grid cell, so a row of them lines up at the
 * top and the bottom.
 */
export function TextCard({ title, text }: { title: string; text?: string }) {
  return (
    <div className="hairline card-shadow flex h-full min-h-[300px] flex-col justify-between gap-[48px] rounded-[10px] bg-white p-[30px] max-lg:min-h-0 max-md:gap-[32px] max-md:p-[20px]">
      <h3 className="t-h4 max-w-[300px] text-brand max-lg:max-w-none">{title}</h3>
      {text && <p className="t-body">{text}</p>}
    </div>
  );
}

/**
 * Photo card (programs list, campus facilities): photo inset in the card with a short line on it,
 * a two-line title, optional two-line text, and a link row at the bottom.
 */
export function PhotoCard({ href, image, title, meta, text, linkLabel, sizes, heading = "h3" }: { href: string; image: { src: string; alt: string }; title: string; meta?: string; text?: string; linkLabel: string; sizes?: string; heading?: "h2" | "h3" }) {
  const H = heading;
  return (
    <Link
      href={href}
      className="group relative flex h-full flex-col overflow-hidden rounded-[10px] border border-line bg-white transition-[transform,box-shadow,border-color] duration-500 ease-[var(--spring)] hover:-translate-y-[6px] hover:border-gold/50 hover:shadow-[0_28px_50px_-24px_rgba(11,74,125,0.4)]"
    >
      <div className="relative m-[14px] mb-0 aspect-[16/10] overflow-hidden rounded-[10px] max-md:m-[12px] max-md:mb-0">
        <Img src={image.src} alt={image.alt} sizes={sizes ?? "(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 420px"} className="card-zoom absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,50,88,0.05)_30%,rgba(8,50,88,0.75))]" />
        {meta && (
          <span className="absolute right-[16px] bottom-[14px] left-[16px] flex items-center gap-[8px] text-[13px] leading-[18px] font-semibold text-white">
            <span className="block size-[6px] rounded-full bg-gold" />
            {meta}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-[14px] px-[24px] pt-[20px] pb-[24px] max-md:p-[20px]">
        <H className="line-clamp-2 min-h-[56px] font-serif text-[20px] leading-[28px] font-bold text-brand transition-colors group-hover:text-royal max-md:min-h-0">{title}</H>
        {text && <p className="t-body line-clamp-2 !text-[15px] !leading-[24px]">{text}</p>}
        <div className="mt-auto flex items-center justify-between pt-[14px]">
          <span className="text-[13px] font-bold text-royal">{linkLabel}</span>
          <span className="flex size-[34px] items-center justify-center rounded-full bg-cream text-royal transition-all duration-500 ease-[var(--spring)] group-hover:translate-x-[3px] group-hover:bg-gold group-hover:text-white">
            <ArrowRight className="size-[14px]" />
          </span>
        </div>
      </div>
    </Link>
  );
}

/* Line icons for the course-structure cards (one per year, in order) */
const yearIcons = [
  // open book
  <g key="b"><path d="M8 18c10-4 20-4 28 2v38c-8-6-18-6-28-2z" /><path d="M64 18c-10-4-20-4-28 2v38c8-6 18-6 28-2z" /></g>,
  // microscope
  <g key="m"><path d="M30 12l10 6-12 20-10-6z" /><path d="M34 34a16 16 0 0 1 4 28" /><path d="M14 62h40" /><path d="M24 62v-8h18" /><path d="M22 44l6 4" /></g>,
  // stethoscope
  <g key="s"><path d="M18 10v16a12 12 0 0 0 24 0V10" /><path d="M30 38v8a12 12 0 0 0 24 0v-6" /><circle cx="54" cy="34" r="6" /><path d="M14 10h8M38 10h8" /></g>,
  // hospital
  <g key="h"><path d="M12 62V22h48v40" /><path d="M8 62h56" /><path d="M36 30v14M29 37h14" /><path d="M30 62V52h12v10" /></g>,
  // graduation cap
  <g key="c"><path d="M6 28l30-14 30 14-30 14z" /><path d="M18 34v14c10 8 26 8 36 0V34" /><path d="M62 30v16" /></g>,
];

/** Eduvera-style course card: year · exam on top, big title, a line icon, the subjects as square bullets at the bottom */
export function CourseCard({ tag, meta, title, items, index }: { tag?: string; meta?: string; title: string; items: string[]; index: number }) {
  return (
    <div className="hairline card-shadow flex h-full min-h-[360px] flex-col justify-between gap-[40px] rounded-[10px] bg-white p-[30px] max-md:min-h-0 max-md:gap-[28px] max-md:p-[22px]">
      <div className="flex items-start justify-between gap-[20px]">
        <div className="flex flex-col gap-[12px]">
          <p className="flex flex-wrap items-center gap-[10px] text-[15px] leading-[20px]">
            {tag && <span className="text-accent">{tag}</span>}
            {tag && meta && <span className="size-[6px] bg-line" aria-hidden />}
            {meta && <span className="text-gray">{meta}</span>}
          </p>
          <h3 className="text-[30px] leading-[36px] font-semibold tracking-[-0.6px] text-brand max-md:text-[24px] max-md:leading-[30px]">{title}</h3>
        </div>
        <svg viewBox="0 0 72 72" className="size-[72px] shrink-0 text-accent max-md:size-[56px]" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          {yearIcons[index % yearIcons.length]}
        </svg>
      </div>
      <ul className="grid gap-x-[24px] gap-y-[14px] sm:grid-cols-2">
        {items.map((it) => (
          <li key={it} className="flex gap-[10px]">
            <Square />
            <span className="text-[17px] leading-[22px] text-brand">{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Line icons for scholarship and pathway cards */
const lineIcons: Record<string, ReactNode> = {
  award: <g><circle cx="24" cy="18" r="11" /><path d="M17 27l-4 15 11-6 11 6-4-15" /><path d="M24 12l2 4 4 .5-3 3 .8 4-3.8-2-3.8 2 .8-4-3-3 4-.5z" /></g>,
  hand: <g><path d="M6 30h7l9 3h8a3 3 0 0 0 0-6h-7" /><path d="M13 40h16l13-8a3 3 0 0 0-3-5l-10 5" /><path d="M30 8c-2-3-7-2-7 2 0 4 7 8 7 8s7-4 7-8c0-4-5-5-7-2z" /></g>,
  bank: <g><path d="M6 18L24 8l18 10z" /><path d="M10 22v14M19 22v14M29 22v14M38 22v14" /><path d="M6 40h36" /></g>,
  percent: <g><circle cx="15" cy="15" r="5" /><circle cx="33" cy="33" r="5" /><path d="M36 12L12 36" /></g>,
  cap: <g><path d="M4 18l20-9 20 9-20 9z" /><path d="M12 22v10c6 5 18 5 24 0V22" /><path d="M42 20v10" /></g>,
  book: <g><path d="M6 12c7-3 13-3 18 1v26c-5-4-11-4-18-1z" /><path d="M42 12c-7-3-13-3-18 1v26c5-4 11-4 18-1z" /></g>,
  flask: <g><path d="M19 6h10M21 6v12L10 38a3 3 0 0 0 3 4h22a3 3 0 0 0 3-4L27 18V6" /><path d="M14 30h20" /></g>,
  globe: <g><circle cx="24" cy="24" r="17" /><path d="M7 24h34M24 7c5 5 7 11 7 17s-2 12-7 17c-5-5-7-11-7-17s2-12 7-17z" /></g>,
};
export function LineIcon({ name, className }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {lineIcons[name] ?? lineIcons.award}
    </svg>
  );
}

/** Scholarship card: icon tile and type on top, the award and who it is for below */
export function AidCard({ tag, title, text, icon }: { tag?: string; title: string; text?: string; icon: string }) {
  return (
    <div className="hairline card-shadow group flex h-full flex-col gap-[64px] rounded-[10px] bg-white p-[30px] max-lg:gap-[40px] max-md:gap-[22px] max-md:p-[22px]">
      <div className="flex items-center justify-between gap-[16px]">
        <span className="flex size-[56px] items-center justify-center rounded-[10px] bg-cream text-accent transition-colors duration-500 group-hover:bg-brand group-hover:text-white">
          <LineIcon name={icon} className="size-[30px]" />
        </span>
        {tag && <span className="rounded-[6px] border border-line px-[10px] py-[4px] text-[12.5px] leading-[16px] font-semibold text-brand">{tag}</span>}
      </div>
      <div className="flex flex-col gap-[8px]">
        <h3 className="text-[22px] leading-[28px] font-semibold tracking-[-0.4px] text-brand max-md:text-[19px] max-md:leading-[25px]">{title}</h3>
        {text && <p className="text-[15px] leading-[23px] text-gray">{text}</p>}
      </div>
    </div>
  );
}

/** Further-study card: "Pathway 01" on top, a line icon, the qualification and what it leads to */
export function PathCard({ title, text, index }: { title: string; text?: string; index: number }) {
  const icons = ["cap", "book", "flask", "globe"];
  return (
    <div className="hairline card-shadow flex h-full flex-col justify-between gap-[64px] rounded-[10px] bg-white p-[30px] max-lg:gap-[40px] max-md:gap-[28px] max-md:p-[22px]">
      <div className="flex items-start justify-between gap-[16px]">
        <p className="flex items-center gap-[10px] text-[15px] leading-[20px]">
          <span className="text-accent">Pathway {String(index + 1).padStart(2, "0")}</span>
        </p>
        <LineIcon name={icons[index % icons.length]} className="size-[48px] shrink-0 text-accent" />
      </div>
      <div className="flex flex-col gap-[8px]">
        <h3 className="text-[26px] leading-[32px] font-semibold tracking-[-0.5px] text-brand max-md:text-[21px] max-md:leading-[27px]">{title}</h3>
        {text && <p className="text-[15px] leading-[23px] text-gray">{text}</p>}
      </div>
    </div>
  );
}
