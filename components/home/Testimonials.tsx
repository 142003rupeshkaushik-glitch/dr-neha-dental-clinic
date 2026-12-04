"use client";

import { motion, useReducedMotion, animate, useMotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Eyebrow, SplitHeading, Reveal } from "@/components/ui/Reveal";
import { ArrowLeftIcon, ArrowRightIcon } from "./arrows";
import { ArrowUpRight, Google, Star } from "@/components/ui/Icons";
import { clinic } from "@/lib/site";

/** Real Google reviews from the clinic's patients (shared by the clinic). */
const reviews = [
  { name: "Soham Parsekar", topic: "Dental fillings", text: "Had a great experience with Dr. Neha! I got fillings done for three of my teeth, and I'm very much satisfied with the treatment. She is professional, caring, and makes you feel comfortable throughout. Highly recommended! 😊" },
  { name: "Deepak Sharma", topic: "Root canal treatment", text: "Excellent experience! Got my root canal done by Dr. Neha. Completely painless procedure. She is very humble, polite and explains everything so nicely. Highly recommended." },
  { name: "nkush_aswal", topic: "Teeth cleaning", text: "I visited the clinic for teeth cleaning and I'm extremely satisfied with the treatment. Madam is very knowledgeable and patient. She explained the reason for tartar buildup and guided me properly for oral hygiene. The cleaning procedure was thorough yet comfortable. The staff was cooperative and the clinic environment was hygienic. I truly appreciate the care and professionalism." },
  { name: "Shanta Mohapatra", topic: "Kids' dental care", text: "Dr. Neha was very patient while treating my kid's dental cavities. The treatment was smooth for my 5 year old kid. She was very friendly during the whole procedure." },
  { name: "Google User", topic: "Kids' dental care", text: "Best dental clinic for kids. My child was very comfortable with Dr. Neha. Thank you for such a pain-free treatment of my kid 😄" },
  { name: "Guruvachan", topic: "Dental consultation", text: "Great experience with Dr. Neha Deswal ma'am. She explained my dental issue clearly and guided me properly for treatment. The clinic is clean, staff is polite, and the overall service is professional. Highly recommended 👍" },
  { name: "Born For Maths", topic: "Front tooth build-up", text: "I got my front tooth build-up done by Dr. Neha. Now I can smile again without hesitation 😄😄😄 I love the treatment and her behaviour too. Recommended for all kinds of dental problems." },
  { name: "Shrebalajitravels", topic: "Painless treatment", text: "Best dental clinic in Najafgarh and Bahadurgarh area. Best for dental implants and all dental problems. Must visit. Thank you Dr. Neha ma'am for my painless treatment." },
];

function initials(name: string) {
  const parts = name.replace(/[^A-Za-z ]/g, " ").trim().split(/\s+/);
  return ((parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? "")).toUpperCase();
}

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
          <p className="text-[14px] font-semibold text-black/60">What our happy patients say</p>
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
          {reviews.map((r, i) => (
            <motion.article
              key={r.name}
              initial={reduce ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex w-[82vw] max-w-[380px] shrink-0 select-none flex-col rounded-[28px] border border-black/10 bg-white p-7 shadow-[var(--shadow-soft)] sm:w-[380px]"
            >
              <div className="flex gap-0.5 text-brand" role="img" aria-label="Rated 5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-5 w-5" />)}
              </div>
              <svg viewBox="0 0 32 24" className="mt-6 h-6 w-8 text-brand" aria-hidden="true"><path fill="currentColor" d="M0 24V14C0 6 4 1 12 0l1 4c-4 1-6 4-6 8h5v12H0Zm19 0V14c0-8 4-13 12-14l1 4c-4 1-6 4-6 8h5v12H19Z" /></svg>
              <p className="mt-4 flex-1 text-[17px] leading-relaxed text-black/75">{r.text}</p>
              <div className="mt-8 flex items-center gap-3 border-t border-black/10 pt-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-50 font-display text-sm font-bold">{initials(r.name)}</span>
                <div>
                  <p className="font-display text-[15px] font-bold">{r.name}</p>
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
