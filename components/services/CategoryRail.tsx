"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

/** Sticky category index that tracks the section currently in view. */
export function CategoryRail({ items }: { items: { id: string; title: string; count: number }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    items.forEach((i) => { const el = document.getElementById(i.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label="Service categories" className="sticky top-28">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-black/60">Categories</p>
      <ul className="mt-5 space-y-1">
        {items.map((i) => (
          <li key={i.id} className="relative">
            {active === i.id && (
              <motion.span layoutId="rail" className="absolute inset-0 rounded-xl bg-black" transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} />
            )}
            <a
              href={`#${i.id}`}
              aria-current={active === i.id ? "true" : undefined}
              className={`relative flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-semibold transition-colors ${active === i.id ? "text-white" : "text-black/70 hover:text-black"}`}
            >
              {i.title}
              <span className={`text-[12px] tabular-nums ${active === i.id ? "text-brand" : "text-black/40"}`}>{String(i.count).padStart(2, "0")}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
