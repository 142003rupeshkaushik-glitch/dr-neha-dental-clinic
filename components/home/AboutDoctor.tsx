"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight, Star } from "@/components/ui/Icons";
import { Eyebrow, Reveal, SplitHeading, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { PortraitPlaceholder } from "@/components/ui/PortraitPlaceholder";
import { clinic } from "@/lib/site";

const pillars = [
  { t: "Comfort first", d: "A calm, unhurried approach so every visit feels as comfortable as possible." },
  { t: "Treatments clearly explained", d: "You'll understand your options, the process and the costs before we begin." },
  { t: "Personalised care", d: "Treatment plans shaped around your needs, your goals and your smile." },
  { t: "A gentle experience", d: "Careful technique and attention to detail from consultation to aftercare." },
];

export function AboutDoctor() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["30%", "-30%"]);

  return (
    <section
      ref={ref}
      id="about"
      className="relative pb-24 pt-10 lg:pb-36 lg:pt-16"
      aria-labelledby="doctor-title"
      data-companion="Brush twice a day for two minutes, and don't forget to clean between your teeth."
      data-companion-side="left"
    >
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="relative lg:col-span-5">
          <motion.div style={{ y: reduce ? 0 : y }} className="relative">
            <PortraitPlaceholder className="aspect-[4/5] w-full rounded-[28px]" />
          </motion.div>
          <motion.div
            style={{ y: reduce ? 0 : y2 }}
            className="absolute -right-2 top-10 rounded-2xl bg-black px-5 py-4 text-white shadow-2xl sm:-right-8"
          >
            <p className="flex items-center gap-1.5 font-display text-3xl font-extrabold">
              {clinic.rating}
              <Star className="h-6 w-6 text-sun" />
            </p>
            <p className="text-[12px] text-white/70">{clinic.reviews} Google reviews</p>
          </motion.div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 lg:pt-6">
          <Eyebrow index="01">Meet your dentist</Eyebrow>
          <SplitHeading
            id="doctor-title"
            text="Meet the Dentist Behind Your Confident Smile."
            highlight={["Confident"]}
            className="display-lg mt-6"
          />
          <Reveal delay={0.1} className="mt-8 flex flex-wrap items-center gap-3">
            <span className="font-display text-2xl font-extrabold tracking-tight">{clinic.doctor}</span>
            <span className="rounded-full border border-black/15 px-3 py-1 text-[13px] font-medium">{clinic.designation}</span>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-black/70">
              At Dental Clinic by Dr. Neha Deswal, every smile is treated as unique. Dr. Neha takes the time to listen,
              explains each treatment in clear, simple terms and plans care around what matters to you, so you can
              feel informed, relaxed and confident in the chair.
            </p>
          </Reveal>

          <Stagger className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10 sm:grid-cols-2">
            {pillars.map((p, i) => (
              <StaggerItem key={p.t} className="group bg-white p-6 transition-colors duration-500 hover:bg-brand-50">
                <span className="font-display text-[13px] font-bold text-black/40">0{i + 1}</span>
                <h3 className="mt-2 font-display text-[17px] font-bold tracking-tight">{p.t}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-black/60">{p.d}</p>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.1} className="mt-10">
            <Button href="/about" variant="dark" size="lg" icon={<ArrowUpRight className="h-5 w-5" />}>
              Get to Know Dr. Neha
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
