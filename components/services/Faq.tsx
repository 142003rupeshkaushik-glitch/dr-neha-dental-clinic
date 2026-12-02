"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useId, useState } from "react";
import { Plus } from "@/components/ui/Icons";

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  return (
    <div className="border-t border-black/10">
      {items.map((f, i) => {
        const isOpen = open === i;
        const id = `${base}-${i}`;
        return (
          <div key={f.q} className="border-b border-black/10">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={id}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className="font-display text-[19px] font-bold tracking-tight sm:text-[21px]">{f.q}</span>
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-all duration-500 ease-[var(--ease-premium)] ${isOpen ? "rotate-45 bg-brand" : "border border-black/15 group-hover:bg-black group-hover:text-white"}`}>
                  <Plus className="h-5 w-5" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={id}
                  role="region"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-7 text-[16px] leading-relaxed text-black/70">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
