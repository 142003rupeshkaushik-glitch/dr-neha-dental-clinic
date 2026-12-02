"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ServiceIcon, type IconName } from "@/components/ui/ServiceIcon";
import { Sparkle } from "@/components/ui/Icons";

/** Distinctive "lens" composition for each treatment — echoes the dental-mirror motif. */
export function TreatmentVisual({ icon, title }: { icon: IconName; title: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className="relative mx-auto aspect-square w-full max-w-[440px]"
      aria-hidden="true"
    >
      <div className="absolute inset-0 rounded-full bg-brand" />
      <div className="absolute inset-0 rounded-full dot-grid-light opacity-70" />
      <div className="absolute inset-[9%] animate-[spin_40s_linear_infinite] rounded-full border border-dashed border-white/60" />
      <div className="absolute inset-[20%] rounded-full bg-white shadow-[0_30px_60px_-20px_rgba(0,0,0,0.35)]" />
      <div className="absolute inset-[20%] flex items-center justify-center">
        <ServiceIcon name={icon} strokeWidth={1.1} className="icon-accent-blue h-[55%] w-[55%] animate-[float_6s_ease-in-out_infinite] text-black" />
      </div>
      <span className="absolute right-[6%] top-[14%] h-5 w-5 rounded-full bg-sun ring-2 ring-black" />
      <Sparkle className="absolute bottom-[16%] left-[8%] h-8 w-8 text-white [animation:twinkle_2.4s_ease-in-out_infinite]" />
      <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black px-5 py-2.5 font-display text-[13px] font-bold uppercase tracking-[0.14em] text-white">
        {title}
      </span>
    </motion.div>
  );
}
