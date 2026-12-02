"use client";

import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Sparkle } from "@/components/ui/Icons";

const MiniTooth = dynamic(() => import("@/components/three/MiniTooth"), { ssr: false });

type Spot = { tip: string; side: "left" | "right" };

/**
 * A small floating tooth that appears beside selected sections (those marked
 * with `data-companion`), glides to the side the section asks for and shares a
 * short, general oral-care tip. Only one companion ever exists; desktop only.
 */
export function ToothCompanion() {
  const pathname = usePathname();
  const [spot, setSpot] = useState<Spot | null>(null);
  const [desktop, setDesktop] = useState(false);
  const [showTip, setShowTip] = useState(false);
  const tipKey = spot?.tip;

  // Show each tip briefly, then collapse to just the tooth so it never covers content for long.
  useEffect(() => {
    if (!tipKey) return;
    setShowTip(true);
    const t = setTimeout(() => setShowTip(false), 5500);
    return () => clearTimeout(t);
  }, [tipKey]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const u = () => setDesktop(mq.matches);
    u();
    mq.addEventListener("change", u);
    return () => mq.removeEventListener("change", u);
  }, []);

  useEffect(() => {
    setSpot(null);
    if (!desktop) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-companion]"));
    if (!els.length) return;
    const ratios = new Map<HTMLElement, number>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => ratios.set(e.target as HTMLElement, e.isIntersecting ? e.intersectionRatio : 0));
        let best: HTMLElement | null = null;
        let bestR = 0.3;
        ratios.forEach((r, el) => {
          if (r > bestR) { bestR = r; best = el; }
        });
        if (best) {
          const b = best as HTMLElement;
          setSpot({ tip: b.dataset.companion || "", side: (b.dataset.companionSide as "left" | "right") || "right" });
        } else setSpot(null);
      },
      { threshold: [0, 0.3, 0.5, 0.7, 1] }
    );
    // small delay so the new page has rendered its sections
    const t = setTimeout(() => els.forEach((el) => io.observe(el)), 400);
    return () => { clearTimeout(t); io.disconnect(); };
  }, [pathname, desktop]);

  if (!desktop) return null;

  return (
    <AnimatePresence>
      {spot && (
        <motion.aside
          aria-label="Oral care tip"
          className="pointer-events-none fixed bottom-6 z-[60] flex items-end gap-2"
          initial={{ opacity: 0, y: 40, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1, left: spot.side === "left" ? 24 : "auto", right: spot.side === "right" ? 112 : "auto" }}
          exit={{ opacity: 0, y: 40, scale: 0.8 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <MiniTooth className="h-[96px] w-[86px]" scale={1.05} cameraZ={6.2} spin={0.9} follow={0.5} sparkle={false} />
          <AnimatePresence mode="wait">
            {showTip && (
            <motion.div
              key={spot.tip}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
              transition={{ duration: 0.4 }}
              className="mb-6 max-w-[220px] rounded-2xl rounded-bl-sm border border-black/5 bg-white/90 px-4 py-3 text-[13px] leading-snug shadow-[var(--shadow-soft)] backdrop-blur"
            >
              <span className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-black/60">
                <Sparkle className="h-3 w-3 text-brand" /> Smile tip
              </span>
              {spot.tip}
            </motion.div>
            )}
          </AnimatePresence>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
