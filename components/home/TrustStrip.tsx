"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ServiceIcon, type IconName } from "@/components/ui/ServiceIcon";
import { Sparkle } from "@/components/ui/Icons";
import { EASE } from "@/components/ui/Reveal";

const features: { icon: IconName; title: string; text: string }[] = [
  { icon: "heart", title: "Patient-First Approach", text: "Your comfort and questions come first, at every visit." },
  { icon: "painless", title: "Painless Dental Care", text: "A gentle approach focused on keeping treatment comfortable." },
  { icon: "hygiene", title: "Clean & Hygienic Clinic", text: "Careful sterilisation and a spotless environment." },
  { icon: "kids", title: "Kid-Friendly Environment", text: "Calm, friendly visits that put little patients at ease." },
];

const marquee = ["Root Canal Treatment", "Dental Implants", "Smile Designing", "Teeth Whitening", "Braces & Aligners", "Kids' Dental Care", "Crowns & Bridges", "Wisdom Tooth Removal", "Emergency Dental Care"];

export function TrustStrip() {
  const reduce = useReducedMotion();
  return (
    <section aria-label="Clinic highlights" className="relative pt-6">
      {/* Blue service marquee */}
      <div className="relative -rotate-1 overflow-hidden bg-brand py-4 text-black">
        <div className="flex w-max animate-[marquee_45s_linear_infinite] items-center gap-8 whitespace-nowrap font-display text-lg font-extrabold uppercase tracking-tight sm:text-2xl" aria-hidden="true">
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i} className="flex items-center gap-8">
              {m}
              <Sparkle className={`h-5 w-5 ${i % 3 === 0 ? "text-sun drop-shadow-[0_0_1px_rgba(0,0,0,0.6)]" : "text-white"}`} />
            </span>
          ))}
        </div>
      </div>

      <div className="container-x py-16 lg:py-20">
        <ul className="grid grid-cols-1 divide-y divide-black/10 border-y border-black/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.li
              key={f.title}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: EASE }}
              className={`group relative flex gap-5 px-2 py-8 sm:px-6 ${i > 0 ? "lg:border-l lg:border-black/10" : ""} ${i % 2 === 1 ? "sm:border-l sm:border-black/10 lg:border-l" : ""} ${i > 1 ? "sm:border-t sm:border-black/10 lg:border-t-0" : ""}`}
            >
              <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-50 text-black transition-all duration-500 ease-[var(--ease-premium)] group-hover:-rotate-6 group-hover:bg-brand">
                <ServiceIcon name={f.icon} className="icon-accent-blue h-8 w-8 transition-transform duration-500 group-hover:scale-110 [&_.accent]:transition-colors group-hover:[&_.accent]:stroke-white" />
              </span>
              <div>
                <h3 className="font-display text-[17px] font-bold tracking-tight">{f.title}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-black/60">{f.text}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
