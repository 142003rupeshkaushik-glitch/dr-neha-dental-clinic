"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode, type MouseEvent } from "react";

type Variant = "primary" | "dark" | "outline" | "ghost-light" | "white" | "sun";

const styles: Record<Variant, string> = {
  primary: "bg-brand text-black hover:bg-black hover:text-white",
  dark: "bg-black text-white hover:bg-brand hover:text-black",
  outline: "border border-black/15 text-black hover:border-black hover:bg-black hover:text-white",
  "ghost-light": "border border-white/30 text-white hover:bg-white hover:text-black",
  white: "bg-white text-black hover:bg-black hover:text-white",
  sun: "bg-sun text-black hover:bg-black hover:text-sun",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: "md" | "lg" | "sm";
  icon?: ReactNode;
  external?: boolean;
  className?: string;
  magnetic?: boolean;
  ariaLabel?: string;
  onClick?: () => void;
  /** marks a primary CTA so the cursor lens expands */
  cta?: boolean;
};

export function Button({
  href, children, variant = "primary", size = "md", icon, external, className = "", magnetic = true, ariaLabel, onClick, cta,
}: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

  const onMove = (e: MouseEvent) => {
    if (!magnetic || reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.22);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.3);
  };
  const reset = () => { x.set(0); y.set(0); };

  const sizes = {
    sm: "h-10 px-4 text-[12px] gap-2",
    md: "h-12 px-6 text-[13px] gap-2.5",
    lg: "h-14 sm:h-16 px-7 sm:px-9 text-[13px] sm:text-[14px] gap-3",
  }[size];

  const cls = `group/btn relative inline-flex select-none items-center justify-center overflow-hidden rounded-full font-display font-bold uppercase tracking-[0.08em] transition-colors duration-300 ease-[var(--ease-premium)] ${sizes} ${styles[variant]} ${className}`;

  const inner = (
    <>
      <span className="relative z-10 flex items-center gap-[inherit]">
        <span>{children}</span>
        {icon && (
          <span className="flex h-5 w-5 items-center justify-center transition-transform duration-500 ease-[var(--ease-premium)] group-hover/btn:translate-x-1">
            {icon}
          </span>
        )}
      </span>
    </>
  );

  const extProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  const isPlain = external || href.startsWith("tel:") || href.startsWith("mailto:");

  return (
    <motion.span style={{ x: sx, y: sy, display: "inline-flex" }} onMouseMove={onMove} onMouseLeave={reset}>
      {isPlain ? (
        <a ref={ref} href={href} className={cls} aria-label={ariaLabel} onClick={onClick} data-cursor={cta ? "cta" : "link"} {...extProps}>
          {inner}
        </a>
      ) : (
        <Link ref={ref} href={href} className={cls} aria-label={ariaLabel} onClick={onClick} data-cursor={cta ? "cta" : "link"}>
          {inner}
        </Link>
      )}
    </motion.span>
  );
}
