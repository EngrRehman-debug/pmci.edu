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
export default function NavSearch({ index, glass, popular }: { index: SearchEntry[]; glass: boolean; popular: { label: string; href: string }[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const id = useId();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const results = useMemo(() => rankSearch(index, q), [index, q]);
  const hasQuery = q.trim().length > 0;

  useEffect(() => {
    setOpen(false);
    setQ("");
  }, [pathname]);

  useEffect(() => setActive(0), [q]);

  useEffect(() => {
    const down = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => {
      const el = document.activeElement;
      if (e.key === "/" && !(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement)) {
        e.preventDefault();
        input.current?.focus();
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

  return (
    <div ref={box} className="relative w-full max-w-[560px]">
      <label
        className={cx(
          "flex h-[44px] items-center gap-[10px] rounded-[12px] border px-[14px] transition-colors",
          glass ? "border-white/25 bg-white/10 text-white focus-within:bg-white/15" : "border-line bg-soft text-brand focus-within:border-royal/40 focus-within:bg-white",
        )}
      >
        <SearchIcon className={cx("shrink-0", glass ? "text-white/80" : "text-gray")} />
        <span className="sr-only">Search PMCI</span>
        <input
          ref={input}
          type="search"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKey}
          placeholder="Search programs, departments, faculty, admissions…"
          autoComplete="off"
          role="combobox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-activedescendant={open && results[active] ? `${id}-${active}` : undefined}
          className={cx("min-w-0 flex-1 bg-transparent text-[14px] outline-none [&::-webkit-search-cancel-button]:hidden", glass ? "placeholder:text-white/65" : "placeholder:text-gray/80")}
        />
        {hasQuery ? (
          <button type="button" onClick={() => (setQ(""), input.current?.focus())} className="shrink-0 cursor-pointer text-[12px] font-bold opacity-70 hover:opacity-100" aria-label="Clear search">
            ✕
          </button>
        ) : (
          <kbd className={cx("shrink-0 rounded-[6px] border px-[6px] text-[11px] leading-[18px] font-bold max-lg:hidden", glass ? "border-white/25 text-white/70" : "border-line text-gray")}>/</kbd>
        )}
      </label>

      <div
        className={cx(
          "absolute top-full right-0 left-0 pt-[10px] transition-[opacity,translate,visibility] duration-200",
          open ? "visible translate-y-0 opacity-100" : "invisible translate-y-[6px] opacity-0",
        )}
      >
        <div className="overflow-hidden rounded-[16px] border border-line bg-white text-ink shadow-[0_24px_48px_-18px_rgba(12,35,64,0.35)]">
          {!hasQuery ? (
            <div className="p-[16px]">
              <p className="mb-[10px] text-[11.5px] font-extrabold tracking-[1px] text-royal uppercase">Popular searches</p>
              <div className="flex flex-wrap gap-[8px]">
                {popular.map((p) => (
                  <Link key={p.href} href={p.href} className="rounded-full border border-line px-[12px] py-[6px] text-[13px] font-semibold text-brand transition-colors hover:border-gold hover:bg-cream">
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
