"use client";

import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

type Mode = "default" | "link" | "cta" | "hidden";

/**
 * Signature cursor inspired by a dentist's examination mirror:
 * a small reflective lens (that subtly enhances the content beneath it)
 * on a slim angled handle. Desktop / fine pointers only; never used on touch
 * devices or with reduced motion, and the native cursor returns over form
 * fields, iframes and whenever the pointer leaves the window.
 */
export function DentalCursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<Mode>("default");
  const [visible, setVisible] = useState(false);
  const [down, setDown] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const lx = useSpring(x, { stiffness: 520, damping: 38, mass: 0.5 });
  const ly = useSpring(y, { stiffness: 520, damping: 38, mass: 0.5 });
  const tx = useSpring(x, { stiffness: 120, damping: 20, mass: 0.8 });
  const ty = useSpring(y, { stiffness: 120, damping: 20, mass: 0.8 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !reduce.matches);
    update();
    fine.addEventListener("change", update);
    reduce.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      reduce.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (!enabled) {
      root.classList.remove("has-mirror-cursor");
      return;
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      if (!root.classList.contains("has-mirror-cursor")) root.classList.add("has-mirror-cursor");
      setVisible(true);
      const t = e.target as HTMLElement | null;
      if (!t || !t.closest) return;
      if (t.closest("input, textarea, select, iframe, [data-cursor='native']")) setMode("hidden");
      else if (t.closest("[data-cursor='cta']")) setMode("cta");
      else if (t.closest("a, button, [role='button'], label, summary, [data-cursor='link']")) setMode("link");
      else setMode("default");
    };
    const onLeave = () => {
      setVisible(false);
      root.classList.remove("has-mirror-cursor");
    };
    const onDown = () => setDown(true);
    const onUp = () => setDown(false);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      root.classList.remove("has-mirror-cursor");
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const scale = mode === "cta" ? 1.9 : mode === "link" ? 1.4 : 1;
  const show = visible && mode !== "hidden";

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[250]">
      {/* soft trailing halo */}
      <motion.div
        className="absolute left-0 top-0 h-14 w-14 rounded-full bg-brand/10 blur-md"
        style={{ x: tx, y: ty, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: show ? 1 : 0, scale: scale * 0.9 }}
        transition={{ duration: 0.4 }}
      />
      {/* the mirror */}
      <motion.div className="absolute left-0 top-0" style={{ x: lx, y: ly }}>
        <motion.div
          className="relative"
          animate={{ opacity: show ? 1 : 0, scale: down ? scale * 0.85 : scale }}
          transition={{ type: "spring", stiffness: 380, damping: 26 }}
          style={{ translateX: "-50%", translateY: "-50%" }}
        >
          {/* handle, angled down-right like a real mouth mirror */}
          <span className="absolute left-1/2 top-1/2 block h-[3px] w-[30px] origin-left rotate-[52deg] rounded-full bg-gradient-to-r from-black/70 to-black/30" style={{ marginLeft: 11 }} />
          <span className="absolute left-1/2 top-1/2 block h-[5px] w-[10px] origin-left rotate-[52deg] rounded-full bg-black/80" style={{ marginLeft: 30 }} />
          {/* lens */}
          <span
            className="relative block h-[26px] w-[26px] rounded-full border-[2px] border-brand"
            style={{
              backdropFilter: "contrast(1.15) saturate(1.35) brightness(1.06)",
              WebkitBackdropFilter: "contrast(1.15) saturate(1.35) brightness(1.06)",
              background:
                "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.85) 0 12%, rgba(255,255,255,0.12) 30%, rgba(0,174,239,0.08) 70%)",
              boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.7), 0 4px 14px rgba(0,0,0,0.18)",
            }}
          />
          <AnimatePresence>
            {mode === "cta" && (
              <motion.span
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                className="absolute -right-0.5 -top-0.5 block h-2 w-2 rounded-full bg-sun ring-1 ring-black/40"
              />
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
      {/* precise hotspot dot */}
      <motion.div
        className="absolute left-0 top-0 h-[4px] w-[4px] rounded-full bg-black"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: show && mode === "default" ? 1 : 0 }}
      />
    </div>
  );
}
