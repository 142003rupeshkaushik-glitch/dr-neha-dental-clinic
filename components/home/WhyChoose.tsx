"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Eyebrow, SplitHeading, EASE } from "@/components/ui/Reveal";
import { ServiceIcon, type IconName } from "@/components/ui/ServiceIcon";

const points: { icon: IconName; t: string; d: string }[] = [
  { icon: "painless", t: "Painless Treatment Approach", d: "Gentle technique, local anaesthesia where needed and a focus on keeping you comfortable throughout." },
  { icon: "explain", t: "Every Treatment Clearly Explained", d: "We walk you through findings, options and costs in plain language before anything begins." },
  { icon: "kids", t: "Kid-Friendly Dental Care", d: "Patient, friendly visits that help children build a positive relationship with the dentist." },
  { icon: "hygiene", t: "Clean & Hygienic Clinic", d: "Strict sterilisation routines and a spotless, well-kept environment for your peace of mind." },
  { icon: "women", t: "Women-Led Dental Care", d: "A clinic led by Dr. Neha Deswal, with a warm and attentive approach to every patient." },
  { icon: "heart", t: "Personalised Patient Attention", d: "Unhurried appointments and care plans built around your needs, not a template." },
];

export function WhyChoose() {
  const reduce = useReducedMotion();
  return (
    <section className="relative overflow-hidden bg-black py-24 text-white lg:py-36" aria-labelledby="why-title">
      <div className="pointer-events-none absolute inset-0 dot-grid-light opacity-40" />
      <div className="pointer-events-none absolute -left-40 top-1/4 h-[500px] w-[500px] rounded-full bg-brand/25 blur-[120px]" />
      <div className="container-x relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow index="04" light>Why choose us</Eyebrow>
            <SplitHeading id="why-title" text="Care That Makes You Smile." highlight={["Smile"]} className="display-lg mt-6" />
          </div>
          <p className="text-[17px] leading-relaxed text-white/70 lg:col-span-4 lg:col-start-9">
            Our care approach is simple: listen first, explain everything and make every visit as comfortable as we can.
          </p>
        </div>

        <ul className="mt-16 grid border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {points.map((p, i) => (
            <motion.li
              key={p.t}
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, delay: (i % 3) * 0.1, ease: EASE }}
              className="group relative border-b border-r border-white/10 p-8 lg:p-10"
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-brand transition-transform duration-700 ease-[var(--ease-premium)] group-hover:scale-y-100" />
              <div className="relative">
                <div className="flex items-start justify-between">
                  <motion.span
                    className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/[0.06] transition-colors duration-500 group-hover:bg-black"
                    whileInView={reduce ? undefined : { rotate: [0, -8, 0] }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.4 + i * 0.1 }}
                  >
                    <ServiceIcon name={p.icon} className="icon-accent-blue h-9 w-9 text-white" />
                  </motion.span>
                  <span className="font-display text-sm font-bold text-white/40 transition-colors group-hover:text-black/60">0{i + 1}</span>
                </div>
                <h3 className="mt-8 font-display text-[22px] font-bold tracking-tight transition-colors duration-500 group-hover:text-black">{p.t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/65 transition-colors duration-500 group-hover:text-black/75">{p.d}</p>
              </div>
            </motion.li>
          ))}
        </ul>
        <p className="mt-6 text-[12px] text-white/60">These describe our approach to care. Individual experiences and treatment outcomes vary.</p>
      </div>
    </section>
  );
}
