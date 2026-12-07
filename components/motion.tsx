"use client";

/**
 * Animation primitives that reproduce the original Framer effects exactly.
 * Values were extracted from the Framer site's compiled page modules:
 *   - Scroll "appear": from {opacity:0, y:50} → spring {damping:70, stiffness:400, mass:1}
 *     with staggered delays 0 / .2 / .4 / .6 / .8, animate once, threshold 0.
 *   - Hero text: tween 1s, ease [.44,0,.56,1] (re-plays, animateOnce:false).
 *   - Left/right panels enter from x:-50 / x:50.
 *   - Ticker enters from y:30.
 *   - Rotating badge: rotate -360 in 15s linear, looped.
 */
import { AnimatePresence, motion, useInView, type Transition } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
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

/** Number that counts up once visible. */
export function Counter({ value, suffix, className, suffixClassName }: { value: number; suffix?: string; className?: string; suffixClassName?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const dur = 2000;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);
  return (
    <span ref={ref} className={cx("inline-flex items-center", className)}>
      <span>{n}</span>
      {suffix ? <span className={suffixClassName}>{suffix}</span> : null}
    </span>
  );
}

/** Word that cycles through a list (about hero): Framer "flip" effect, 0.6s, every 2.5s. */
export function RotatingWord({ words, className }: { words: string[]; className?: string }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % words.length), 2500);
    return () => clearInterval(t);
  }, [words.length]);
  return (
    <span className={cx("relative inline-grid align-bottom [perspective:600px]", className)}>
      {/* reserve the widest word so the line does not jump */}
      <span className="invisible col-start-1 row-start-1">{words.reduce((a, w) => (w.length > a.length ? w : a), "")}</span>
      <AnimatePresence initial={false}>
        <motion.span
          key={i}
          className="col-start-1 row-start-1 inline-block origin-center text-center [backface-visibility:hidden]"
          initial={{ rotateX: -90, opacity: 1 }}
          animate={{ rotateX: 0, opacity: 1 }}
          exit={{ rotateX: 90, opacity: 1 }}
          transition={{ type: "tween", duration: 0.6, ease: [0.44, 0, 0.56, 1] }}
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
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
