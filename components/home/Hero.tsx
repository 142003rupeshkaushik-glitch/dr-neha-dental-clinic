"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { ArrowRight, ArrowUpRight, Star, WhatsApp } from "@/components/ui/Icons";
import { SplitHeading, EASE } from "@/components/ui/Reveal";
import { clinic, waLink } from "@/lib/site";
import { introDelay } from "@/components/layout/Loader";
import { TOOTH } from "@/components/ui/ServiceIcon";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => <HeroPoster />,
});

/** Lightweight poster shown while the 3D scene loads (and for no-WebGL devices). */
function HeroPoster() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <svg viewBox="0 0 48 48" className="h-1/2 w-1/2 animate-[float_6s_ease-in-out_infinite] text-brand/40">
        <path d={TOOTH} fill="none" stroke="currentColor" strokeWidth="0.8" />
      </svg>
    </div>
  );
}

export function Hero() {
  const reduce = !!useReducedMotion();
  const [d] = useState(() => introDelay());
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const sceneY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const up = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay: d + delay, ease: EASE },
  });

  return (
    <section ref={ref} className="relative isolate min-h-[100svh] overflow-hidden pt-28 lg:pt-32" aria-labelledby="hero-title">
      {/* Atmosphere */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-[10%] -top-[20%] h-[80vh] w-[70vw] rounded-full bg-[radial-gradient(closest-side,rgba(0,174,239,0.18),transparent)]" />
        <div className="absolute -bottom-[30%] -left-[10%] h-[60vh] w-[50vw] rounded-full bg-[radial-gradient(closest-side,rgba(0,174,239,0.08),transparent)]" />
        <div className="absolute inset-0 dot-grid [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]" />
      </div>

      <div className="container-x grid items-center gap-6 lg:min-h-[calc(100svh-8rem)] lg:grid-cols-12">
        <motion.div style={{ y: reduce ? 0 : textY, opacity: reduce ? 1 : fade }} className="relative z-10 lg:col-span-7">
          <motion.a
            {...up(0)}
            href={clinic.googleReviews}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full border border-black/10 bg-white/70 py-1.5 pl-1.5 pr-4 text-[13px] backdrop-blur transition-colors hover:border-black/30"
          >
            <span className="flex items-center gap-1 rounded-full bg-black px-2.5 py-1 font-display font-bold text-white">
              {clinic.rating} <Star className="h-3.5 w-3.5 text-sun" />
            </span>
            <span className="flex gap-0.5 text-black" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3.5 w-3.5" />)}
            </span>
            <span className="font-medium text-black/70">{clinic.reviews} Google Reviews</span>
          </motion.a>

          <SplitHeading
            as="h1"
            text="Your Smile Deserves Expert Care."
            highlight={["Smile"]}
            delay={d + 0.1}
            id="hero-title"
            className="display-xl mt-7 max-w-[11ch]"
          />

          <motion.p {...up(0.45)} className="mt-6 font-display text-xl font-bold tracking-tight sm:text-2xl">
            <span className="marker">Crafting Confident Smiles</span>
          </motion.p>
          <motion.p {...up(0.55)} className="mt-4 max-w-[46ch] text-[17px] leading-relaxed text-black/70">
            Experience comfortable, personalised dental care with modern treatments, a gentle approach and attention to every smile.
          </motion.p>

          <motion.div {...up(0.65)} className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="/contact#book" size="lg" cta icon={<ArrowUpRight className="h-5 w-5" />}>
              Book Your Visit Now
            </Button>
            <Button href="/services" size="lg" variant="outline" icon={<ArrowRight className="h-5 w-5" />}>
              Explore Our Services
            </Button>
          </motion.div>

          <motion.div {...up(0.8)} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand font-display text-sm font-extrabold text-black ring-4 ring-brand/15">
                ND
              </span>
              <span className="leading-tight">
                <span className="block font-display text-[15px] font-bold">{clinic.doctor}</span>
                <span className="block text-[13px] text-black/60">{clinic.designation}</span>
              </span>
            </div>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-[14px] font-semibold"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 transition-colors group-hover:border-brand group-hover:bg-brand">
                <WhatsApp className="h-4 w-4" />
              </span>
              <span className="underline decoration-brand decoration-2 underline-offset-4">Or chat on WhatsApp</span>
            </a>
          </motion.div>
        </motion.div>

        {/* 3D stage */}
        <motion.div
          style={{ y: reduce ? 0 : sceneY }}
          className="pointer-events-none relative -mx-5 h-[440px] sm:h-[540px] lg:absolute lg:inset-y-0 lg:right-[-6vw] lg:mx-0 lg:h-auto lg:w-[64vw]"
        >
          <motion.div
            className="h-full w-full [mask-image:radial-gradient(ellipse_50%_50%_at_center,black_60%,transparent_100%)]"
            initial={reduce ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, delay: d, ease: EASE }}
          >
            <HeroScene reduce={reduce} className="h-full w-full" />
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: d + 1, ease: EASE }}
            className="absolute bottom-[8%] right-[8%] sm:right-[14%] lg:bottom-[16%] lg:right-[18%]"
          >
            <div className="animate-[float_6s_ease-in-out_infinite] rounded-2xl border border-white/70 bg-white/70 px-5 py-4 shadow-[var(--shadow-soft)] backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inset-0 rounded-full bg-sun [animation:pulse-ring_2s_ease-out_infinite]" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-sun ring-1 ring-black/20" />
                </span>
                <p className="font-display text-[15px] font-extrabold tracking-tight">
                  Your Smile. <span className="text-black/60">Our Priority.</span>
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: d + 1.15, ease: EASE }}
            className="absolute left-[6%] top-[10%] hidden sm:block lg:left-[12%] lg:top-auto lg:bottom-[30%]"
          >
            <div className="animate-[float_7s_ease-in-out_infinite_1s] rounded-2xl bg-black px-4 py-3 text-white shadow-xl">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60">Google rating</p>
              <p className="mt-0.5 flex items-center gap-1.5 font-display text-2xl font-extrabold">
                {clinic.rating} <Star className="h-5 w-5 text-sun" />
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: d + 1.4 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
        aria-hidden="true"
      >
        <span className="flex h-10 w-6 justify-center rounded-full border-2 border-black/20 pt-2">
          <span className="h-2 w-1 rounded-full bg-brand [animation:scroll-dot_1.8s_ease-in-out_infinite]" />
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-black/60">Scroll</span>
      </motion.div>
    </section>
  );
}
