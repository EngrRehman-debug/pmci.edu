"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { SearchEntry } from "@/lib/content";
import { cx } from "./ui";
import { ArrowRight } from "./icons";

const MAX = 7;

/** Rank entries for a query: every term must match; title hits beat body hits. */
export function rankSearch(index: SearchEntry[], q: string, limit = MAX): SearchEntry[] {
  const query = q.trim().toLowerCase();
  const terms = query.split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  const scored: { e: SearchEntry; s: number }[] = [];
  for (const e of index) {
    const title = e.title.toLowerCase();
    const hay = `${title} ${e.text.toLowerCase()} ${e.tag.toLowerCase()}`;
    if (!terms.every((t) => hay.includes(t))) continue;
    let s = 0;
    if (title.startsWith(query)) s += 6;
    else if (title.includes(query)) s += 4;
    for (const t of terms) {
      if (title.includes(t)) s += 2;
      if (new RegExp(`\\b${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`).test(title)) s += 1;
    }
    if (e.tag === "Program") s += 1;
    scored.push({ e, s });
  }
  return scored.sort((a, b) => b.s - a.s || a.e.title.length - b.e.title.length).slice(0, limit).map((x) => x.e);
}

function Highlight({ text, q }: { text: string; q: string }) {
  const terms = q.trim().split(/\s+/).filter(Boolean).map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (!terms.length) return <>{text}</>;
  const parts = text.split(new RegExp(`(${terms.join("|")})`, "gi"));
  return (
    <>
      {parts.map((p, i) =>
        i % 2 ? (
          <mark key={i} className="rounded-[3px] bg-gold-light/50 px-[1px] text-inherit">
            {p}
          </mark>
        ) : (
          p
        ),
      )}
    </>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className={className} aria-hidden>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

/** Search field in the floating nav with live suggestions (keyboard: ↑ ↓ Enter Esc, "/" to focus). */
export default function NavSearch({
  index,
  glass,
  popular,
  onOpenChange,
}: {
  index: SearchEntry[];
  glass: boolean;
  popular: { label: string; href: string }[];
  /** Lets the header make room (the center menu steps aside while the field is open). */
  onOpenChange?: (open: boolean) => void;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const id = useId();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [wide, setWide] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const results = useMemo(() => rankSearch(index, q), [index, q]);
  const hasQuery = q.trim().length > 0;

  useEffect(() => {
    setOpen(false);
    setQ("");
  }, [pathname]);

  useEffect(() => setActive(0), [q]);

  useEffect(() => onOpenChange?.(open), [open, onOpenChange]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    const down = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => {
      const el = document.activeElement;
      if (e.key === "/" && !(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement)) {
        e.preventDefault();
        setOpen(true);
        setTimeout(() => input.current?.focus(), 60);
      }
    };
    document.addEventListener("mousedown", down);
    window.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("mousedown", down);
      window.removeEventListener("keydown", key);
    };
  }, []);

  const go = (href: string) => {
    setOpen(false);
    input.current?.blur();
    router.push(href);
  };
  const all = `/search?q=${encodeURIComponent(q.trim())}`;

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (results[active]) go(results[active].href);
      else if (hasQuery) go(all);
    } else if (e.key === "Escape") {
      setOpen(false);
      input.current?.blur();
    }
  };

  const toggle = () => {
    setOpen((v) => {
      if (!v) setTimeout(() => input.current?.focus(), 60);
      return !v;
    });
  };

  const field = (
    <input
      ref={input}
      type="search"
      value={q}
      onChange={(e) => setQ(e.target.value)}
      onKeyDown={onKey}
      placeholder="Search programs, departments, faculty…"
      autoComplete="off"
      role="combobox"
      aria-label="Search PMCI"
      aria-expanded={open}
      aria-controls={`${id}-list`}
      aria-activedescendant={open && results[active] ? `${id}-${active}` : undefined}
      className="min-w-0 flex-1 bg-transparent text-[15px] text-brand outline-none placeholder:text-gray/80 [&::-webkit-search-cancel-button]:hidden"
    />
  );
  const clear = hasQuery ? (
    <button type="button" onClick={() => (setQ(""), input.current?.focus())} className="shrink-0 cursor-pointer px-[6px] text-[12px] font-bold text-gray hover:text-brand" aria-label="Clear search">
      ✕
    </button>
  ) : null;
  const inline = wide && open;
  // Laptop+: suggestions only drop once typing starts, joined to the field's bottom edge
  const showPanel = wide ? open && hasQuery : open;

  return (
    <div ref={box} className={cx("flex min-w-0 justify-end", open && "flex-1", wide && "relative")}>
      {/* Laptop and up: the field opens inside the nav bar itself */}
      <div
        className={cx(
          "flex h-[42px] min-w-0 items-center rounded-[10px] border transition-[background-color,border-color] duration-200",
          inline ? "w-full max-w-[680px] border-line bg-white pl-[16px]" : "border-transparent",
          inline && showPanel && "rounded-b-none border-b-line/60 shadow-[0_-8px_24px_-14px_rgba(11,74,125,0.3)]",
        )}
      >
        {inline && (
          <>
            {field}
            {clear}
          </>
        )}
        <button
          type="button"
          onClick={toggle}
          aria-label={open ? "Close search" : "Search"}
          aria-expanded={open}
          className={cx(
            "flex size-[40px] shrink-0 cursor-pointer items-center justify-center rounded-[9px] transition-colors",
            open ? "text-brand" : glass ? "text-white hover:bg-white/10" : "text-brand hover:bg-cream",
            open && !inline && "bg-cream",
          )}
        >
          <SearchIcon className="size-[24px]" />
        </button>
      </div>

      {/* Panel anchored to the nav bar (the nav is position: relative) */}
      <div
        className={cx(
          "absolute top-full transition-[opacity,translate,visibility] duration-200",
          wide ? "right-0 w-full max-w-[680px]" : "right-[10px] w-[600px] max-w-[calc(100%-20px)] pt-[10px] max-md:left-[10px] max-md:w-auto",
          showPanel ? "visible translate-y-0 opacity-100" : cx("invisible opacity-0", !wide && "translate-y-[6px]"),
        )}
      >
        <div
          className={cx(
            "overflow-hidden border border-line bg-white text-ink shadow-[0_24px_48px_-18px_rgba(11,74,125,0.35)]",
            wide ? "rounded-b-[10px] border-t-0" : "rounded-[16px]",
          )}
        >
          {!wide && (
            <label className="flex h-[56px] items-center gap-[10px] border-b border-line px-[18px] text-brand">
              <SearchIcon className="shrink-0 text-royal" />
              {field}
              {clear}
            </label>
          )}
          {!hasQuery ? (
            <div className="p-[16px]">
              <p className="mb-[10px] text-[11.5px] font-extrabold tracking-[1px] text-royal uppercase">Popular searches</p>
              <div className="flex flex-wrap gap-[8px]">
                {popular.map((p) => (
                  <Link key={p.href} href={p.href} className="rounded-[10px] border border-line px-[12px] py-[6px] text-[13px] font-semibold text-brand transition-colors hover:border-gold hover:bg-cream">
                    {p.label}
                  </Link>
                ))}
              </div>
            </div>
          ) : results.length ? (
            <>
              <ul id={`${id}-list`} role="listbox" className="max-h-[min(440px,calc(100dvh-160px))] overflow-y-auto p-[6px]" data-lenis-prevent>
                {results.map((r, i) => (
                  <li key={r.href} id={`${id}-${i}`} role="option" aria-selected={i === active}>
                    <Link
                      href={r.href}
                      onMouseEnter={() => setActive(i)}
                      onClick={() => setOpen(false)}
                      className={cx("flex items-start gap-[12px] rounded-[10px] px-[12px] py-[10px] transition-colors", i === active && "bg-cream")}
                    >
                      <span className="mt-[2px] shrink-0 rounded-[6px] bg-brand/5 px-[7px] py-[2px] text-[10.5px] leading-[15px] font-extrabold tracking-[0.5px] text-royal uppercase">{r.tag}</span>
                      <span className="flex min-w-0 flex-1 flex-col gap-[2px]">
                        <span className="truncate text-[14px] leading-[19px] font-semibold text-brand">
                          <Highlight text={r.title} q={q} />
                        </span>
                        <span className="line-clamp-1 text-[12.5px] leading-[17px] text-gray">{r.text}</span>
                      </span>
                      <ArrowRight className={cx("mt-[4px] size-[13px] shrink-0 text-royal transition-opacity", i === active ? "opacity-100" : "opacity-0")} />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={all} onClick={() => setOpen(false)} className="flex items-center justify-between border-t border-line bg-soft px-[18px] py-[11px] text-[12.5px] font-bold text-royal hover:text-brand">
                See all results for “{q.trim()}”
                <ArrowRight className="size-[13px]" />
              </Link>
            </>
          ) : (
            <p className="p-[18px] text-[14px] text-gray">
              No matches for “{q.trim()}”. Try “MBBS”, “fee” or “hostel”.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
