"use client";

import { motion, useInView, useReducedMotion, type Variants } from "framer-motion";
import { useRef, type ReactNode, type ElementType } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const motionCache = new Map<ElementType, any>();
function getMotion(as: ElementType) {
  if (!motionCache.has(as)) motionCache.set(as, motion.create(as as "div"));
  return motionCache.get(as) as typeof motion.div;
}

export function Reveal({
  children, delay = 0, y = 28, className, as = "div", once = true, amount = 0.25,
}: { children: ReactNode; delay?: number; y?: number; className?: string; as?: ElementType; once?: boolean; amount?: number }) {
  const reduce = useReducedMotion();
  const MotionTag = getMotion(as);
  return (
    <MotionTag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </MotionTag>
  );
}

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
export const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
};

export function Stagger({ children, className, amount = 0.15 }: { children: ReactNode; className?: string; amount?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} variants={container} initial={reduce ? "show" : "hidden"} whileInView="show" viewport={{ once: true, amount }}>
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={item}>
      {children}
    </motion.div>
  );
}

/** Headline reveal: each word slides up from a mask. Keeps the real text in the DOM for SEO / screen readers. */
export function SplitHeading({
  text, as: Tag = "h2", className = "", delay = 0, highlight = [], play = true, id,
}: { text: string; as?: "h1" | "h2" | "h3"; className?: string; delay?: number; highlight?: string[]; play?: boolean; id?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const show = play && inView;
  const words = text.split(" ");
  return (
    <Tag ref={ref} className={className} aria-label={text} id={id}>
      {words.map((w, i) => {
        const clean = w.replace(/[.,]/g, "");
        const hl = highlight.includes(clean);
        return (
          <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <motion.span
              className={`inline-block ${hl ? "text-brand" : ""}`}
              initial={reduce ? false : { y: "110%" }}
              animate={show || reduce ? { y: "0%" } : { y: "110%" }}
              transition={{ duration: 1, delay: delay + i * 0.06, ease: EASE }}
            >
              {w}
              {i < words.length - 1 ? " " : ""}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}

export function Eyebrow({ children, index, light = false }: { children: ReactNode; index?: string; light?: boolean }) {
  return (
    <div className={`flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.22em] ${light ? "text-white/80" : "text-black/70"}`}>
      {index && <span className={`font-display tabular-nums ${light ? "text-white" : "text-black"}`}>({index})</span>}
      <span className="relative flex h-2 w-2">
        <span className="absolute inset-0 rounded-full bg-brand" />
        <span className="absolute -right-1 -top-1 h-1.5 w-1.5 rounded-full bg-sun" />
      </span>
      <span>{children}</span>
    </div>
  );
}
