import Link from "next/link";
import type { FacultyMember, NewsItem } from "@/lib/content";
import { Dot, Img, cx } from "./ui";

/** Faculty card (clone "Team" card). */
export function TeamCard({ m }: { m: FacultyMember }) {
  return (
    <Link href={`/academics/faculty/${m.slug}`} className="hairline card-shadow group flex h-full flex-col gap-[30px] rounded-[18px] bg-white p-[30px] max-xl:gap-[20px] max-xl:p-[20px]">
      <div className="relative aspect-square w-full overflow-hidden rounded-[18px]">
        <Img src={m.image} alt={m.name} sizes="(max-width: 767px) 100vw, 420px" className="card-zoom absolute inset-0 h-full w-full object-cover" />
      </div>
      <div className="flex flex-1 flex-col justify-between gap-[20px]">
        <div className="flex flex-col gap-[10px]">
          <p className="text-[12px] leading-[15px] font-extrabold tracking-[0.8px] text-accent uppercase">{m.dept}</p>
          <h3 className="t-h5 text-brand">{m.name}</h3>
          <p className="t-body">{m.qualification}</p>
        </div>
        <div className="t-spring6 flex items-center gap-[10px] rounded-[40px] bg-cream py-[8px] pr-[10px] pl-[14px] transition-colors group-hover:bg-accent">
          <p className="t-spring6 flex-1 text-[14px] leading-[14px] font-medium text-brand transition-colors group-hover:text-white">{m.designation}</p>
          <span className="t-spring6 block size-[18px] shrink-0 rounded-full bg-accent transition-colors group-hover:bg-cream" />
        </div>
      </div>
    </Link>
  );
}

/** Facility card (clone "Event" card; the corner badge carries the facility tag). */
export function FacilityCard({ f }: { f: { title: string; badge?: string; text?: string; image: string; href: string; meta?: string } }) {
  return (
    <Link href={f.href} className="group flex flex-col gap-[30px] max-xl:gap-[20px]">
      <div className="relative aspect-square w-full overflow-hidden rounded-[18px]">
        <Img src={f.image} alt={f.title} sizes="(max-width: 767px) 100vw, 420px" className="card-zoom absolute inset-0 h-full w-full object-cover" />
        {f.badge && (
          <div className="t-spring6 absolute top-[20px] right-[20px] flex max-w-[60%] flex-col items-center rounded-[8px] bg-white px-[16px] py-[12px] text-center transition-[top,right] group-hover:top-[32px] group-hover:right-[32px]">
            <span className="text-[16px] leading-[18px] font-semibold text-brand">{f.badge}</span>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-[14px]">
        {f.meta && <p className="text-[14px] leading-[14px] text-brand uppercase opacity-70">{f.meta}</p>}
        <h3 className="t-spring6 t-h5 text-brand transition-colors group-hover:text-accent">{f.title}</h3>
        {f.text && <p className="t-body">{f.text}</p>}
      </div>
    </Link>
  );
}

/** News card (clone "Blog" card). */
export function NewsCard({ p, tall }: { p: NewsItem; tall?: boolean }) {
  return (
    <Link href={`/news/${p.slug}`} className="group flex flex-col gap-[30px] max-xl:gap-[20px]">
      <div className={cx("relative w-full overflow-hidden rounded-[18px] max-md:h-[250px]", tall ? "h-[400px] max-xl:h-[329px]" : "h-[300px] max-xl:h-[329px]")}>
        <Img src={p.image} alt={p.title} sizes="(max-width: 767px) 100vw, 420px" className="card-zoom absolute inset-0 h-full w-full object-cover" />
        <span
          className="hairline absolute top-[16px] right-[16px] rounded-[6px] bg-brand/[0.01] px-[12px] py-[8px] text-[14px] leading-[14px] text-white capitalize backdrop-blur-[20px]"
          style={{ ["--hl" as string]: "rgba(255,255,255,0.16)" }}
        >
          {p.category}
        </span>
      </div>
      <div className="flex flex-col gap-[14px]">
        <Meta author={p.label} date={p.category} />
        <h3 className="t-h5 text-brand">{p.title}</h3>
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
    <div className="hairline card-shadow flex h-full min-h-[300px] flex-col justify-between gap-[48px] rounded-[18px] bg-white p-[30px] max-lg:min-h-0 max-md:gap-[32px] max-md:p-[20px]">
      <h3 className="t-h4 max-w-[300px] text-brand max-lg:max-w-none">{title}</h3>
      {text && <p className="t-body">{text}</p>}
    </div>
  );
}
