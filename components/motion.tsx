"use client";

/**
 * Animation primitives that reproduce the original Framer effects exactly.
 * Values were extracted from the Framer site's compiled page modules:
 *   - Scroll "appear": from {opacity:0, y:50} → spring {damping:70, stiffness:400, mass:1}
 *     with staggered delays 0 / .2 / .4 / .6 / .8, animate once, threshold 0.
 *   - Home hero h1: per-character blur/fade/y text effect (see TextEffect); the hero
 *     "Text & Button" block: tween 1s, ease [.44,0,.56,1] (re-plays, animateOnce:false).
 *   - Left/right panels enter from x:-50 / x:50.
 *   - Ticker enters from y:30.
 *   - Rotating badge: rotate -360 in 15s linear, looped.
 */
import { AnimatePresence, motion, useInView, useScroll, useSpring, useTransform, type MotionValue, type Transition } from "motion/react";
import { Fragment, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Lenis from "lenis";
import { cx } from "./ui";

export const SPRING = (delay = 0): Transition => ({ type: "spring", damping: 70, stiffness: 400, mass: 1, delay });
export const TWEEN_1S: Transition = { type: "tween", duration: 1, ease: [0.44, 0, 0.56, 1] };

type Tag = "div" | "section" | "h1" | "h2" | "h3" | "p" | "span" | "li";

export function Reveal({
  children,
  className,
  as = "div",
  delay = 0,
  x = 0,
  y = 50,
  style,
  once = true,
  threshold = 0,
  transition,
}: {
  children: ReactNode;
  className?: string;
  as?: Tag;
  delay?: number;
  x?: number;
  y?: number;
  style?: CSSProperties;
  once?: boolean;
  threshold?: number;
  transition?: Transition;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once, amount: threshold });
  const M = motion[as] as typeof motion.div;
  return (
    <M
      ref={ref as never}
      className={className}
      style={style}
      initial={{ opacity: 0, x, y }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x, y }}
      transition={transition ?? SPRING(delay)}
    >
      {children}
    </M>
  );
}

/**
 * Framer "Text" appear effect (home hero h1): tokenization "character", each glyph from
 * {opacity:.001, filter:blur(10px), y:10} → rest with spring {bounce:0, duration:.4},
 * staggered .05s per character, trigger onMount. Words stay unbroken (nowrap wrappers).
 */
export function TextEffect({ text, as = "h1", className, style }: { text: string; as?: Tag; className?: string; style?: CSSProperties }) {
  const T = as as "h1";
  let n = 0;
  const words = text.split(" ");
  return (
    <T className={className} style={style} aria-label={text}>
      {words.map((w, wi) => (
        <Fragment key={wi}>
          {wi > 0 ? " " : null}
          <span aria-hidden className="inline-block whitespace-nowrap">
          {[...w].map((ch, ci) => {
            const i = n++;
            return (
              <motion.span
                key={ci}
                className="inline-block"
                initial={{ opacity: 0.001, filter: "blur(10px)", y: 10 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                transition={{ type: "spring", bounce: 0, duration: 0.4, delay: i * 0.05 }}
              >
                {ch}
              </motion.span>
            );
          })}
          </span>
        </Fragment>
      ))}
    </T>
  );
}

/**
 * Framer "Scroll Text" code component (home About + Facts headings): every character starts
 * at `startOpacity` and reaches 1 over its own slice of the scroll progress
 * [i/total, i/total + (1+overlap)/total]. Progress = useScroll(offset ["start {startAt}%",
 * "end {endAt}%"]) smoothed by spring {stiffness: 400 - smooth*3.5, damping: 40, mass: .5}.
 * Words are nowrap inline-blocks joined by a non-breaking space; spaces are not counted.
 */
export function ScrollText({
  text,
  as = "h2",
  className,
  startOpacity = 0.15,
  startAt = 50,
  endAt = 50,
  smooth = 50,
  overlap = 0.4,
}: {
  text: string;
  as?: Tag;
  className?: string;
  startOpacity?: number;
  startAt?: number;
  endAt?: number;
  smooth?: number;
  overlap?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [`start ${startAt}%`, `end ${endAt}%`] as unknown as NonNullable<Parameters<typeof useScroll>[0]>["offset"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 400 - smooth * 3.5, damping: 40, mass: 0.5, restDelta: 0.001 });
  const T = as as "h2";
  const words = text.split(" ");
  const total = text.replace(/ /g, "").length;
  let n = 0;
  return (
    <div ref={ref} className="w-full">
      <T className={className} aria-label={text}>
        {words.map((w, wi) => (
          <span key={wi} aria-hidden className="inline-block whitespace-nowrap">
            {[...w].map((ch, ci) => (
              <ScrollChar key={ci} char={ch} index={n++} total={total} progress={progress} startOpacity={startOpacity} overlap={overlap} />
            ))}
            {wi < words.length - 1 ? " " : null}
          </span>
        ))}
      </T>
    </div>
  );
}

function ScrollChar({
  char,
  index,
  total,
  progress,
  startOpacity,
  overlap,
}: {
  char: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  startOpacity: number;
  overlap: number;
}) {
  const step = 1 / total;
  const from = index * step;
  const to = Math.min(from + step * (1 + overlap), 1);
  const opacity = useTransform(progress, [from, to], [startOpacity, 1]);
  return <motion.span style={{ opacity, willChange: "opacity" }}>{char}</motion.span>;
}

/**
 * Framer "Counter" code component (speed 0, startOnViewport off, restartOnViewport on):
 * counts from 0 at ~4.8 units/ms and restarts every time it re-enters the viewport.
 */
/**
 * Number that counts up from 0 once it is well into view (ease-out, ~2s).
 * The server renders the final value (crawlable); it resets to 0 on mount until it is seen.
 */
export function Counter({
  value,
  suffix,
  decimals = 0,
  delay = 0,
  duration = 2,
  className,
  suffixClassName,
}: {
  value: number;
  suffix?: string;
  decimals?: number;
  delay?: number;
  duration?: number;
  className?: string;
  suffixClassName?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [n, setN] = useState(value);
  const started = useRef(false);

  useEffect(() => {
    if (!started.current) setN(0);
  }, []);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;
    let raf = 0;
    let t0 = 0;
    const tick = (t: number) => {
      if (!t0) t0 = t;
      const p = Math.min(1, Math.max(0, (t - t0) / 1000 - delay) / duration);
      const eased = 1 - Math.pow(1 - p, 4);
      const f = 10 ** decimals;
      setN(Math.round(value * eased * f) / f);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, decimals, delay, duration]);

  return (
    <span ref={ref} className={cx("ffs-normal inline-flex items-center", className)}>
      <span>{n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}</span>
      {suffix ? <span className={suffixClassName}>{suffix}</span> : null}
    </span>
  );
}

export type RotatingWordItem = { text: string; active?: boolean };

/**
 * About hero rotating word (Framer "Text Rotator", effect "flip", duration .6, interval 2.5):
 * the old word flips out to rotateX 90 / opacity 0, then the new one flips in from -90
 * (AnimatePresence "wait"); the box width animates to the next word as soon as it changes.
 */
export function RotatingWord({
  words,
  className,
  activeClassName,
}: {
  words: RotatingWordItem[];
  className?: string;
  activeClassName?: string;
}) {
  const [i, setI] = useState(0);
  const [w, setW] = useState<number | null>(null);
  const measure = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % words.length), 2500);
    return () => clearInterval(t);
  }, [words.length]);
  useLayoutEffect(() => {
    const el = measure.current;
    if (!el) return;
    const update = () => setW(el.getBoundingClientRect().width);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [i]);
  const word = words[i];
  return (
    // auto → px (first measure) applies instantly; px → px (word changes) eases over .6s
    <span
      className="relative inline-block whitespace-nowrap align-bottom [perspective:600px] transition-[width] duration-[600ms] ease-out"
      style={{ width: w ?? undefined }}
    >
      <span className="invisible">{"​"}</span>
      {/* in flow until measured, so the server render already reserves the first word's width */}
      <span ref={measure} className={cx("invisible whitespace-nowrap", w != null && "absolute top-0 left-0")}>
        {word.text}
      </span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={i}
          className={cx("absolute top-0 left-0 origin-center whitespace-nowrap", word.active ? activeClassName : className)}
          initial={{ rotateX: -90, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          exit={{ rotateX: 90, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          {word.text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/**
 * Framer "Ticker": constant px/s leftward scroll. Children must contain the content twice
 * (the CSS keyframes translate by -50%); duration is derived from the measured width.
 */
export function Marquee({ speed, className, children }: { speed: number; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => el.style.setProperty("--dur", `${el.scrollWidth / 2 / speed}s`);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [speed]);
  return (
    <div ref={ref} className={cx("marquee", className)}>
      {children}
    </div>
  );
}

/** Framer "Smooth Scroll" component: Lenis with intensity 15 (duration 1.5s). */
export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      duration: 1.5,
      smoothWheel: true,
      autoRaf: true,
      anchors: true,
      allowNestedScroll: true,
      autoToggle: true,
      stopInertiaOnNavigate: true,
    });
    return () => lenis.destroy();
  }, []);
  return null;
}

/** Pop-in on scroll (Quality section tags): scale 0 → 1 with Framer's spring. */
export function PopTag({
  shown,
  rotate,
  damping,
  duration,
  className,
  style,
  children,
}: {
  shown: boolean;
  rotate: number;
  damping: number;
  duration: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <motion.span
      className={className}
      style={{ ...style, rotate }}
      initial={{ opacity: 0, scale: 0 }}
      animate={shown ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
      transition={{ type: "spring", bounce: 0, damping, stiffness: 500, mass: 1, duration }}
    >
      {children}
    </motion.span>
  );
}

export const MotionSpan = motion.span;

/**
 * Image frame that opens upward (clip-path wipe) when it enters the view, while the picture inside
 * drifts slower than the page (parallax) for as long as the frame is on screen.
 */
export function ParallaxReveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  // Observe the unclipped wrapper: a fully clipped element never counts as in view
  const inView = useInView(ref, { once: true, amount: 0.25 });
  return (
    <div ref={ref} className={cx("relative", className)}>
      <motion.div
        className="absolute inset-0 overflow-hidden rounded-[inherit]"
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
        animate={{ clipPath: inView ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }}
        transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }}
      >
        <motion.div className="absolute inset-[-8%_0]" style={{ y }}>
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}

/** Tell the PhotoSwap of `group` which slide to show. */
export function showPhoto(group: string, index: number) {
  window.dispatchEvent(new CustomEvent("photoswap", { detail: { group, index } }));
}

/**
 * Stack of pictures that shows one at a time (slides[0] first) and switches when `showPhoto(group, n)`
 * is called. Pictures cross-fade with a slight settle-in zoom.
 */
export function PhotoSwap({ group, slides }: { group: string; slides: ReactNode[] }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ group: string; index: number }>).detail;
      if (d.group === group) setActive(d.index);
    };
    window.addEventListener("photoswap", on);
    return () => window.removeEventListener("photoswap", on);
  }, [group]);
  return (
    <>
      {slides.map((slide, i) => (
        <motion.div
          key={i}
          className="absolute inset-0"
          initial={false}
          animate={{ opacity: i === active ? 1 : 0, scale: i === active ? 1 : 1.06 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden={i !== active}
        >
          {slide}
        </motion.div>
      ))}
    </>
  );
}

/** Image wrapper that starts zoomed in and eases back to rest once scrolled into view (like the hero Ken Burns). */
export function ZoomIn({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ scale: 1.18 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
