import Link from "next/link";
import type { FacultyMember, NewsItem } from "@/lib/content";
import { ArrowRight } from "./icons";
import { Dot, Img, cx } from "./ui";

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
      className="group relative flex h-full flex-col overflow-hidden rounded-[10px] border border-line bg-white transition-[transform,box-shadow,border-color] duration-500 ease-[var(--spring)] hover:-translate-y-[6px] hover:border-gold/50 hover:shadow-[0_28px_50px_-24px_rgba(111,53,51,0.4)]"
    >
      <div className="relative m-[14px] mb-0 aspect-[16/10] overflow-hidden rounded-[10px] max-md:m-[12px] max-md:mb-0">
        <Img src={image.src} alt={image.alt} sizes={sizes ?? "(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 420px"} className="card-zoom absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(79,37,35,0.05)_30%,rgba(79,37,35,0.75))]" />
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
          <span className="flex size-[34px] items-center justify-center rounded-full bg-cream text-royal transition-all duration-500 ease-[var(--spring)] group-hover:translate-x-[3px] group-hover:bg-gold group-hover:text-brand">
            <ArrowRight className="size-[14px]" />
          </span>
        </div>
      </div>
    </Link>
  );
}
