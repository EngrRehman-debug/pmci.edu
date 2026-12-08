import Image from "next/image";
import Link from "next/link";
import { mediaInfo } from "@/lib/media";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight } from "./icons";

export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

/* ------------------------------------------------------------------ */
/* Arrow button (every CTA in the design uses this shape)              */
/* ------------------------------------------------------------------ */

type Variant = "primary" | "secondary" | "light" | "dark" | "accent" | "ghost" | "submit" | "outline";

const W = "#ffffff";
const BRAND = "#0c2340";
const ACCENT = "#c59b27"; // PMCI gold
const ROYAL = "#1e40af";
const GLASS = "rgba(255,255,255,0.01)";

/**
 * Colours of each Framer button variant at rest and on hover (read from the original with
 * getComputedStyle before/after hover). bg = fill, tx = label, ic = icon box, hl = 1px border.
 */
const variants: Record<Variant, { bg: [string, string]; tx: [string, string]; ic: [string, string]; hl: [string, string]; blur?: boolean; tween?: boolean }> = {
  // "Primary": hero button — only the arrows move
  primary: { bg: [GLASS, "rgba(255,255,255,0.12)"], tx: [W, W], ic: [ROYAL, ROYAL], hl: ["rgba(255,255,255,0.3)", "rgba(255,255,255,0.3)"], blur: true },
  // "Secondary": default on light backgrounds
  secondary: { bg: [W, BRAND], tx: [BRAND, W], ic: [BRAND, ACCENT], hl: ["#cbd5e1", BRAND], blur: true },
  // "Header": header CTA on the home hero
  light: { bg: [W, ACCENT], tx: [BRAND, BRAND], ic: [BRAND, BRAND], hl: [W, ACCENT], blur: true },
  // "Button 03": header CTA on inner pages
  dark: { bg: [BRAND, ROYAL], tx: [W, W], ic: [ACCENT, BRAND], hl: [BRAND, ROYAL], blur: true },
  // "Button 04": featured pricing plan
  accent: { bg: [ACCENT, W], tx: [BRAND, BRAND], ic: [BRAND, ACCENT], hl: [ACCENT, W], blur: true },
  // "Button 05": other pricing plans
  ghost: { bg: [GLASS, ACCENT], tx: [BRAND, BRAND], ic: [BRAND, BRAND], hl: [ACCENT, ACCENT], blur: true },
  // Form submit (separate Framer component: tween 0.6s ease [.44,0,.56,1])
  submit: { bg: [BRAND, ROYAL], tx: [W, W], ic: [ACCENT, BRAND], hl: [BRAND, ROYAL], tween: true },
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
}: {
  href?: string;
  label: string;
  variant?: Variant;
  full?: boolean;
  className?: string;
  type?: "submit" | "button";
  onClick?: () => void;
}) {
  const v = variants[variant];
  const inner = (
    <>
      <span className="ab-label min-w-0 text-[13px] leading-[17px] font-bold tracking-[0.3px] uppercase md:whitespace-nowrap">{label}</span>
      <span className="ab-icon relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-[9px] text-white">
        <ArrowRight className="arrow-a" />
        <ArrowRight className="arrow-b" />
      </span>
    </>
  );
  const cls = cx(
    "arrow-btn hairline inline-flex min-h-[50px] max-w-full items-center rounded-[12px] py-[5px] pr-[5px] pl-[20px] shadow-sm",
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
    <div
      className={cx(
        "w-fit text-[12.5px] leading-[16px] font-extrabold tracking-[1.4px] uppercase",
        light ? "text-gold-light" : "text-royal",
        className,
      )}
    >
      {children}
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
