"use client";

import { motion, useReducedMotion, animate, useMotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Eyebrow, SplitHeading, Reveal } from "@/components/ui/Reveal";
import { ArrowLeftIcon, ArrowRightIcon } from "./arrows";
import { ArrowUpRight, Google, Star } from "@/components/ui/Icons";
import { clinic } from "@/lib/site";

/**
 * DEMO PLACEHOLDERS — these are NOT real reviews.
 * Replace with authentic, patient-approved reviews (or a live Google reviews feed) before launch.
 */
const demoReviews = [
  { topic: "Root canal treatment", text: "Placeholder text: an approved patient review describing their root canal experience will appear here." },
  { topic: "Child's first visit", text: "Placeholder text: an approved review from a parent about their child's dental visit will appear here." },
  { topic: "Teeth cleaning", text: "Placeholder text: an approved review about a cleaning and check-up appointment will appear here." },
  { topic: "Smile designing", text: "Placeholder text: an approved review about a cosmetic or smile-design treatment will appear here." },
  { topic: "Emergency visit", text: "Placeholder text: an approved review about urgent dental care will appear here." },
];

export function Testimonials() {
  const reduce = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [bounds, setBounds] = useState({ left: 0, right: 0 });
  const [step, setStep] = useState(380);

  useEffect(() => {
    const measure = () => {
      if (!track.current || !viewport.current) return;
      const overflow = track.current.scrollWidth - viewport.current.clientWidth;
      setBounds({ left: -Math.max(0, overflow), right: 0 });
      const card = track.current.querySelector("article");
      if (card) setStep(card.getBoundingClientRect().width + 20);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const go = (dir: 1 | -1) => {
    const next = Math.min(bounds.right, Math.max(bounds.left, x.get() - dir * step));
    animate(x, next, { type: "spring", stiffness: 200, damping: 30 });
  };

  return (
    <section className="relative overflow-hidden py-24 lg:py-36" aria-labelledby="reviews-title">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow index="05">Patient stories</Eyebrow>
            <SplitHeading id="reviews-title" text="Real Smiles. Happy Experiences." highlight={["Smiles"]} className="display-lg mt-6" />
          </div>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <div className="flex items-center gap-6 rounded-[28px] border border-black/10 p-6">
              <div>
                <p className="font-display text-6xl font-extrabold leading-none tracking-tighter">{clinic.rating}</p>
                <div className="mt-2 flex gap-0.5" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 text-brand" />)}
                </div>
              </div>
              <div className="h-16 w-px bg-black/10" />
              <div>
                <p className="flex items-center gap-2 text-[14px] font-semibold"><Google className="h-4 w-4" /> 5.0 ★ on Google | {clinic.reviews} Reviews</p>
                <a href={clinic.googleReviews} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-[14px] font-semibold underline decoration-brand decoration-2 underline-offset-4">
                  Read our reviews on Google <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <p className="inline-flex items-center gap-2 rounded-full bg-sun px-3 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-black">
            Demo placeholders · awaiting approved patient reviews
          </p>
          <div className="flex gap-2">
            <button type="button" onClick={() => go(-1)} aria-label="Previous reviews" className="flex h-12 w-12 items-center justify-center rounded-full border border-black/15 transition-colors hover:bg-black hover:text-white">
              <ArrowLeftIcon />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next reviews" className="flex h-12 w-12 items-center justify-center rounded-full bg-brand transition-colors hover:bg-black hover:text-white">
              <ArrowRightIcon />
            </button>
          </div>
        </div>
      </div>

      <div ref={viewport} className="mt-10 overflow-hidden pl-[max(1.25rem,calc((100vw-1360px)/2+3rem))]">
        <motion.div
          ref={track}
          className="flex w-max cursor-grab gap-5 pr-10 active:cursor-grabbing"
          drag="x"
          dragConstraints={bounds}
          dragElastic={0.08}
          style={{ x }}
        >
          {demoReviews.map((r, i) => (
            <motion.article
              key={r.topic}
              initial={reduce ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex w-[82vw] max-w-[380px] shrink-0 select-none flex-col rounded-[28px] border border-black/10 bg-white p-7 shadow-[var(--shadow-soft)] sm:w-[380px]"
            >
              <span className="absolute right-6 top-6 rounded-full border border-black/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-black/60">Demo</span>
              <div className="flex gap-0.5 text-brand" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-5 w-5" />)}
              </div>
              <svg viewBox="0 0 32 24" className="mt-6 h-6 w-8 text-brand" aria-hidden="true"><path fill="currentColor" d="M0 24V14C0 6 4 1 12 0l1 4c-4 1-6 4-6 8h5v12H0Zm19 0V14c0-8 4-13 12-14l1 4c-4 1-6 4-6 8h5v12H19Z" /></svg>
              <p className="mt-4 flex-1 text-[17px] leading-relaxed text-black/75">{r.text}</p>
              <div className="mt-8 flex items-center gap-3 border-t border-black/10 pt-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-50 font-display text-sm font-bold">P{i + 1}</span>
                <div>
                  <p className="font-display text-[15px] font-bold">Patient name</p>
                  <p className="text-[13px] text-black/60">{r.topic}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
