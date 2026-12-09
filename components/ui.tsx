import Image from "next/image";
import Link from "next/link";
import { mediaInfo } from "@/lib/media";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, Bracket } from "./icons";

export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

/* ------------------------------------------------------------------ */
/* Arrow button (every CTA in the design uses this shape)              */
/* ------------------------------------------------------------------ */

type Variant = "primary" | "secondary" | "light" | "dark" | "accent" | "ghost" | "submit" | "outline";

const W = "#ffffff";
const BRAND = "#6f3533";
const ACCENT = "#ff6c48";
const INK = "#060606";
const GLASS = "rgba(255,255,255,0.01)";

/**
 * Colours of each Eduvera (Framer) button variant at rest and on hover.
 * bg = fill, tx = label, ic = icon box, hl = 1px border.
 */
const variants: Record<Variant, { bg: [string, string]; tx: [string, string]; ic: [string, string]; hl: [string, string]; blur?: boolean; tween?: boolean }> = {
  // "Primary": hero button — only the arrows move
  primary: { bg: [GLASS, GLASS], tx: [W, W], ic: [ACCENT, ACCENT], hl: ["rgba(255,255,255,0.3)", "rgba(255,255,255,0.3)"], blur: true },
  // "Secondary": default on light backgrounds
  secondary: { bg: [W, BRAND], tx: [BRAND, W], ic: [BRAND, ACCENT], hl: [BRAND, BRAND], blur: true },
  // "Header": header CTA on the home hero
  light: { bg: [W, ACCENT], tx: [BRAND, W], ic: [BRAND, INK], hl: [W, ACCENT], blur: true },
  // "Button 03": header CTA on inner pages
  dark: { bg: [BRAND, ACCENT], tx: [W, W], ic: [ACCENT, BRAND], hl: [BRAND, ACCENT], blur: true },
  // "Button 04": featured pricing plan
  accent: { bg: [ACCENT, W], tx: [W, BRAND], ic: [BRAND, ACCENT], hl: [ACCENT, W], blur: true },
  // "Button 05": other pricing plans
  ghost: { bg: [GLASS, ACCENT], tx: [BRAND, W], ic: [BRAND, BRAND], hl: [ACCENT, ACCENT], blur: true },
  // Form submit (separate Framer component: tween 0.6s ease [.44,0,.56,1])
  submit: { bg: [W, ACCENT], tx: [INK, W], ic: [BRAND, BRAND], hl: [BRAND, BRAND], tween: true },
  // "Button 01": white with accent outline
  outline: { bg: [W, BRAND], tx: [BRAND, W], ic: [BRAND, ACCENT], hl: [ACCENT, BRAND], blur: true },
};

/** Rendered by server and client components; onClick only works from client components. */
export function ArrowButton({
  href,
  label,
  variant = "secondary",
  full,
  className,
  type,
  onClick,
  span,
}: {
  href?: string;
  label: string;
  variant?: Variant;
  full?: boolean;
  className?: string;
  type?: "submit" | "button";
  onClick?: () => void;
  /** Just the look, for a button drawn inside a card that is itself the link (hover follows a .btn-host parent). */
  span?: boolean;
}) {
  const v = variants[variant];
  const inner = (
    <>
      <span className="ab-label min-w-0 text-[14px] leading-[14px] font-semibold uppercase md:whitespace-nowrap">{label}</span>
      <span className="ab-icon relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-[8px] text-white">
        <ArrowRight className="arrow-a" />
        <ArrowRight className="arrow-b" />
      </span>
    </>
  );
  const cls = cx(
    "arrow-btn hairline inline-flex min-h-[52px] max-w-full items-center rounded-[10px] py-[6px] pr-[6px] pl-[24px]",
    full ? "w-full justify-between" : "gap-[24px]",
    v.blur && "backdrop-blur-[20px]",
    className,
  );
  const style = {
    "--bg": v.bg[0],
    "--bg-h": v.bg[1],
    "--tx": v.tx[0],
    "--tx-h": v.tx[1],
    "--ic": v.ic[0],
    "--ic-h": v.ic[1],
    "--hl": v.hl[0],
    "--hl-h": v.hl[1],
    ...(v.tween ? { "--bd": "0.6s", "--be": "var(--ease-framer)" } : null),
  } as CSSProperties;
  if (span) {
    return (
      <span className={cls} style={style}>
        {inner}
      </span>
    );
  }
  if (href) {
    return (
      <Link href={href} className={cls} style={style}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type ?? "button"} onClick={onClick} className={cx(cls, "cursor-pointer")} style={style}>
      {inner}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* [ SECTION LABEL ]                                                   */
/* ------------------------------------------------------------------ */
export function SectionLabel({ children, className, light }: { children: ReactNode; className?: string; light?: boolean }) {
  return (
    <div className={cx("flex w-fit items-center gap-[5px]", className)}>
      <Bracket className="shrink-0 text-accent" />
      <span className={cx("text-[14px] leading-[14px] uppercase", light ? "text-white" : "text-brand")}>{children}</span>
      <Bracket flip className="shrink-0 text-accent" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Image: next/image for local media (size from the media manifest),   */
/* plain <img> for anything else                                       */
/* ------------------------------------------------------------------ */
export function Img({
  src,
  alt,
  className,
  style,
  eager,
  sizes = "(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 660px",
}: {
  src: string;
  alt?: string;
  className?: string;
  style?: CSSProperties;
  eager?: boolean;
  sizes?: string;
}) {
  const info = src.startsWith("/") ? mediaInfo(src) : undefined;
  const text = alt ?? info?.alt ?? "";
  if (info) {
    return (
      <Image
        src={src}
        alt={text}
        width={info.width}
        height={info.height}
        sizes={sizes}
        className={className}
        style={style}
        priority={eager}
      />
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={text} className={className} style={style} loading={eager ? "eager" : "lazy"} decoding="async" />;
}

/** Dot separator used in meta rows */
export function Dot({ className }: { className?: string }) {
  return <span className={cx("block size-[6px] shrink-0 rounded-full bg-accent", className)} />;
}

/** Bullet square used in feature lists */
export function Square() {
  return (
    <span className="flex h-[14px] w-[10px] shrink-0 items-start pt-[4px]">
      <span className="block size-[10px] bg-accent" />
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Decorative brush squiggle (animated stroke)                         */
/* ------------------------------------------------------------------ */
const HOME_PATH =
  "M 0 304.888 C 62.858 357.616 165.046 485.468 196.601 532.926 C 199.867 537.839 205.833 536.626 205.844 530.971 C 205.93 488.545 209.188 386.61 236.133 308.618 C 239.741 298.173 384.369 532.527 391.07 528.014 C 400.519 521.649 346.108 360.771 395.555 262.869 C 397.019 259.972 400.963 258.817 403.907 260.711 C 444.102 286.567 537.352 412.93 547.24 412.252 C 560.212 411.362 458.259 200.153 658 0";

/** Path used by the About page "Who we are" section. */
export const ABOUT_SQUIGGLE = {
  d: "M 79.566 0 C 71.095 107.666 21.877 321.007 0.578 391.417 C -1.529 398.38 2.478 402.588 6.849 397.932 C 41.284 361.242 128.313 273.17 208.677 229.817 C 219.332 224.069 106.55 569.457 114.032 571.905 C 124.597 575.363 227.37 380.845 336.135 342.279 C 339.141 341.213 342.098 343.79 342.198 347.988 C 343.642 408.702 291.052 610.737 297.166 619.65 C 305.164 631.31 422.702 347.269 700 362.4",
  viewBox: "0 0 786 693",
  translate: "translate(43 37)",
  length: 2148,
};

export function Squiggle({
  className,
  style,
  color = "#ff6c48",
  d = HOME_PATH,
  viewBox = "0 0 735 641",
  translate = "translate(39 52.41)",
  length = 1748,
}: {
  className?: string;
  style?: CSSProperties;
  color?: string;
  d?: string;
  viewBox?: string;
  translate?: string;
  length?: number;
}) {
  return (
    <svg
      viewBox={viewBox}
      className={cx("squiggle pointer-events-none absolute", className)}
      style={{ ...style, ["--len" as string]: length }}
      aria-hidden
    >
      <path d={d} fill="none" stroke={color} strokeWidth={76} strokeLinecap="round" transform={translate} />
    </svg>
  );
}

/** Four faint vertical guide lines (Quality / About sections) */
export function GuideLines({ className }: { className?: string }) {
  return (
    <div className={cx("pointer-events-none absolute inset-0 flex justify-between", className)} aria-hidden>
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className="block h-full w-px bg-brand/10" />
      ))}
    </div>
  );
}
