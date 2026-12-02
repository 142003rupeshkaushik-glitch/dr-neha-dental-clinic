"use client";

import dynamic from "next/dynamic";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Eyebrow } from "@/components/ui/Reveal";
import { Sparkle } from "@/components/ui/Icons";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight } from "@/components/ui/Icons";

const BrushScene = dynamic(() => import("@/components/three/BrushScene"), { ssr: false });

const steps = [
  { at: 0, t: "Plaque builds up quietly", d: "Everyday food and drinks leave plaque and surface stains that brushing alone can miss." },
  { at: 0.22, t: "Gentle, thorough cleaning", d: "Careful brushing, plus professional scaling and polishing, lifts away plaque and tartar." },
  { at: 0.55, t: "Fresh from every angle", d: "Clean surfaces and healthy gums help protect your teeth for years to come." },
  { at: 0.82, t: "A brighter, healthier smile", d: "Smooth, polished enamel that looks good and feels even better." },
];

export function HygieneSection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = !!useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    let i = 0;
    steps.forEach((s, idx) => { if (v >= s.at) i = idx; });
    setActive(i);
  });
  const bar = useTransform(progress, [0, 1], ["0%", "100%"]);
  const sparkle = useTransform(progress, [0.84, 0.92], [0, 1]);

  return (
    <section
      ref={ref}
      className="relative bg-white"
      style={{ height: reduce ? "auto" : "340vh" }}
      aria-labelledby="hygiene-title"
    >
      <div className={`${reduce ? "relative py-24" : "sticky top-0 h-[100svh]"} overflow-hidden`}>
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(0,174,239,0.14),transparent)] lg:left-[68%]" />
        </div>

        <div className="container-x relative grid h-full grid-rows-[auto_1fr] gap-4 pt-24 lg:grid-cols-12 lg:grid-rows-1 lg:items-center lg:pt-0">
          <div className="relative z-10 lg:col-span-5">
            <Eyebrow index="03">Oral hygiene</Eyebrow>
            <h2 id="hygiene-title" className="display-lg mt-5">
              Healthy Teeth.<br />
              <span className="text-brand">Happier</span> You.
            </h2>

            <ol className="mt-8 hidden space-y-1 lg:block">
              {steps.map((s, i) => (
                <li key={s.t} className="relative border-l-2 py-3 pl-6 transition-colors duration-500" style={{ borderColor: i === active ? "#00AEEF" : "rgba(0,0,0,0.08)" }}>
                  <p className={`font-display text-[18px] font-bold tracking-tight transition-colors duration-500 ${i === active ? "text-black" : "text-black/35"}`}>
                    <span className="mr-3 text-[12px] tabular-nums">0{i + 1}</span>{s.t}
                  </p>
                  <motion.p
                    initial={false}
                    animate={{ height: i === active ? "auto" : 0, opacity: i === active ? 1 : 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden text-[15px] leading-relaxed text-black/65"
                  >
                    <span className="block pt-1.5">{s.d}</span>
                  </motion.p>
                </li>
              ))}
            </ol>

            {/* Mobile: single caption */}
            <div className="mt-4 min-h-[88px] lg:hidden" aria-live="polite">
              <p className="font-display text-[17px] font-bold">{steps[active].t}</p>
              <p className="mt-1 text-[14px] leading-relaxed text-black/65">{steps[active].d}</p>
            </div>

            <div className="mt-8 hidden items-center gap-4 lg:flex">
              <Button href="/services/general-dentistry" variant="outline" icon={<ArrowUpRight className="h-4 w-4" />}>Teeth cleaning</Button>
            </div>
          </div>

          <div className="relative min-h-0 lg:col-span-7 lg:h-[86vh]">
            <BrushScene progress={progress} reduce={reduce} className="absolute inset-y-0 left-0 -right-[6vw]" />
            {/* Sparkle finale */}
            <motion.div style={{ opacity: reduce ? 1 : sparkle }} className="pointer-events-none absolute inset-0" aria-hidden="true">
              {[
                { l: "34%", t: "22%", s: 34, c: "text-sun", d: 0 },
                { l: "64%", t: "30%", s: 22, c: "text-brand", d: 0.3 },
                { l: "58%", t: "16%", s: 16, c: "text-sun", d: 0.6 },
                { l: "40%", t: "44%", s: 14, c: "text-brand", d: 0.9 },
                { l: "70%", t: "48%", s: 26, c: "text-sun", d: 0.45 },
              ].map((p, i) => (
                <span key={i} className="absolute" style={{ left: p.l, top: p.t }}>
                  <Sparkle
                    className={`${p.c} drop-shadow-[0_0_6px_rgba(0,174,239,0.35)]`}
                    style={{ width: p.s, height: p.s, animation: `twinkle 1.8s ease-in-out ${p.d}s infinite` }}
                  />
                </span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* progress rail */}
        {!reduce && (
          <div className="absolute bottom-8 left-1/2 w-[min(320px,60vw)] -translate-x-1/2">
            <div className="h-[3px] overflow-hidden rounded-full bg-black/10">
              <motion.div className="h-full rounded-full bg-brand" style={{ width: bar }} />
            </div>
            <p className="mt-2 text-center text-[10px] font-semibold uppercase tracking-[0.3em] text-black/60">Keep scrolling to clean</p>
          </div>
        )}
      </div>
    </section>
  );
}
