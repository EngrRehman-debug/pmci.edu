import Link from "next/link";
import type { BlogPost, EventItem, TeamMember } from "@/lib/content";
import { Dot, Img, cx } from "./ui";

export function TeamCard({ m }: { m: TeamMember }) {
  return (
    <Link href={`/team/${m.slug}`} className="hairline card-shadow group flex flex-col gap-[30px] rounded-[10px] bg-white p-[30px] max-xl:gap-[20px] max-xl:p-[20px]">
      <div className="relative aspect-square w-full overflow-hidden rounded-[10px]">
        <Img src={m.image} alt={m.name} className="card-zoom absolute inset-0 h-full w-full object-cover" />
      </div>
      <div className="flex flex-col gap-[20px]">
        <h5 className="t-h5 text-brand capitalize">{m.name}</h5>
        <div className="t-spring6 flex items-center gap-[10px] rounded-[40px] bg-cream py-[8px] pr-[10px] pl-[14px] transition-colors group-hover:bg-accent">
          <p className="t-spring6 flex-1 text-[14px] leading-[14px] font-medium text-brand transition-colors group-hover:text-white">{m.role}</p>
          <span className="t-spring6 block size-[18px] rounded-full bg-accent transition-colors group-hover:bg-cream" />
        </div>
      </div>
    </Link>
  );
}

export function EventCard({ e }: { e: EventItem }) {
  return (
    <Link href={`/event/${e.slug}`} className="group flex flex-col gap-[30px] max-xl:gap-[20px]">
      <div className="relative aspect-square w-full overflow-hidden rounded-[10px]">
        <Img src={e.image} alt={e.title} className="card-zoom absolute inset-0 h-full w-full object-cover" />
        <div className="t-spring6 absolute top-[20px] right-[20px] flex w-[75px] flex-col items-center rounded-[8px] bg-white px-[20px] py-[14px] transition-[top,right] group-hover:top-[32px] group-hover:right-[32px]">
          <span className="t-h4 text-brand capitalize">{e.day}</span>
          <span className="text-[14px] leading-[14px] text-gray capitalize">{e.month}</span>
        </div>
      </div>
      <div className="flex flex-col gap-[14px]">
        <div className="flex items-center gap-[14px] text-[14px] leading-[14px] text-brand uppercase">
          <span>{e.location}</span>
          <Dot />
          <span className="opacity-70">{e.category}</span>
        </div>
        <h5 className="t-spring6 t-h5 text-brand capitalize transition-colors group-hover:text-accent">{e.title}</h5>
      </div>
    </Link>
  );
}

export function BlogCard({ p, tall }: { p: BlogPost; tall?: boolean }) {
  return (
    <Link href={`/blog/${p.slug}`} className="group flex flex-col gap-[30px] max-xl:gap-[20px]">
      <div className={cx("relative w-full overflow-hidden rounded-[10px] max-md:h-[250px]", tall ? "h-[400px] max-xl:h-[329px]" : "h-[300px] max-xl:h-[329px]")}>
        <Img src={p.image} alt={p.title} className="card-zoom absolute inset-0 h-full w-full object-cover" />
        <span
          className="hairline absolute top-[16px] right-[16px] rounded-[6px] bg-brand/[0.01] px-[12px] py-[8px] text-[14px] leading-[14px] text-white capitalize backdrop-blur-[20px]"
          style={{ ["--hl" as string]: "rgba(255,255,255,0.16)" }}
        >
          {p.category}
        </span>
      </div>
      <div className="flex flex-col gap-[14px]">
        <Meta author={p.author} date={p.date} />
        <h5 className="t-h5 text-brand capitalize">{p.title}</h5>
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

export function SocialIcons({ socials }: { socials: { label: string; href: string; icon?: string; iconHover?: string }[] }) {
  return (
    <div className="flex items-center gap-[20px]">
      <p className="text-[14px] leading-[14px] font-semibold text-brand capitalize">Follow:</p>
      <div className="flex gap-[10px]">
        {socials
          .filter((s) => s.icon)
          .map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              className="t-spring6 group relative flex size-[56px] items-center justify-center overflow-hidden rounded-full bg-brand/10 transition-colors hover:bg-brand"
            >
              <Img src={s.icon!} alt="" className="t-spring6 size-[24px] transition-transform group-hover:-translate-y-[46px]" />
              <Img src={s.iconHover ?? s.icon!} alt="" className="t-spring6 absolute size-[24px] translate-y-[46px] transition-transform group-hover:translate-y-0" />
            </a>
          ))}
      </div>
    </div>
  );
}
