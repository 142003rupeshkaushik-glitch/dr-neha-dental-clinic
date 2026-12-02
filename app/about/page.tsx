import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight, Star, WhatsApp } from "@/components/ui/Icons";
import { Eyebrow, Reveal, SplitHeading, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { PortraitPlaceholder, PhotoSlot } from "@/components/ui/PortraitPlaceholder";
import { ServiceIcon, type IconName } from "@/components/ui/ServiceIcon";
import { AppointmentCTA } from "@/components/home/AppointmentCTA";
import { clinic, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Dr. Neha Deswal",
  description:
    "Meet Dr. Neha Deswal, Dental Surgeon & Aesthetic Consultant at Dental Clinic by Dr. Neha Deswal in Najafgarh, New Delhi. Patient-first, clearly explained, personalised dental care.",
  alternates: { canonical: "/about" },
};

const philosophy: { icon: IconName; t: string; d: string }[] = [
  { icon: "heart", t: "Listen first", d: "Every visit begins with understanding your concerns, your history and what you hope to achieve." },
  { icon: "explain", t: "Explain clearly", d: "We show you what we see and explain your options, the process and the costs in plain language." },
  { icon: "painless", t: "Treat gently", d: "A calm pace and careful technique, with comfort considered at every step of treatment." },
  { icon: "shield", t: "Protect long term", d: "Prevention and good home care advice to help your smile stay healthy after you leave." },
];

const journey = [
  { t: "Welcome & conversation", d: "Tell us what's bothering you, or what you'd like to improve. No rush." },
  { t: "Careful examination", d: "A thorough check of teeth and gums, with digital X-rays when they're needed." },
  { t: "Your options, explained", d: "We talk through suitable treatments, timelines and costs so you can decide comfortably." },
  { t: "Comfortable treatment", d: "Care delivered gently, with regular check-ins on how you're feeling." },
  { t: "Aftercare & follow-up", d: "Clear instructions and follow-up so your results last." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the clinic"
        title="Dentistry with a gentle, personal touch."
        highlight={["gentle,"]}
        intro="Dental Clinic by Dr. Neha Deswal is a modern, welcoming practice in Jharoda Kalan, Najafgarh, built around one idea: every patient deserves to feel heard, informed and comfortable."
        crumbs={[{ href: "/", label: "Home" }, { href: "/about", label: "About" }]}
        aside={
          <Reveal delay={0.2}>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-[24px] bg-black p-6 text-white">
                <p className="flex items-center gap-2 font-display text-5xl font-extrabold tracking-tighter">{clinic.rating}<Star className="h-7 w-7 text-sun" /></p>
                <p className="mt-2 text-[13px] text-white/70">Google rating</p>
              </div>
              <div className="rounded-[24px] bg-brand p-6">
                <p className="font-display text-5xl font-extrabold tracking-tighter">{clinic.reviews}</p>
                <p className="mt-2 text-[13px] text-black/75">Google reviews</p>
              </div>
              <div className="col-span-2 rounded-[24px] border border-black/10 p-6">
                <p className="font-display text-xl font-bold tracking-tight">“{clinic.tagline}”</p>
                <p className="mt-1 text-[13px] text-black/60">The promise behind every appointment</p>
              </div>
            </div>
          </Reveal>
        }
      />

      {/* Doctor profile */}
      <section id="dr-neha" className="relative scroll-mt-24 py-20 lg:py-28" aria-labelledby="dr-title" data-companion="Book a check-up every six months, or as often as your dentist advises." data-companion-side="left">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <PortraitPlaceholder className="aspect-[4/5] w-full rounded-[28px] lg:sticky lg:top-28" />
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <Eyebrow index="01">Our doctor</Eyebrow>
            <SplitHeading id="dr-title" text="Dr. Neha Deswal" className="display-lg mt-6" />
            <Reveal delay={0.1}>
              <p className="mt-4 inline-flex rounded-full bg-brand-50 px-4 py-2 font-display text-[15px] font-bold">{clinic.designation}</p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-10 space-y-5 text-[17px] leading-relaxed text-black/75">
                <p>
                  Dr. Neha Deswal leads the clinic as its Dental Surgeon and Aesthetic Consultant, bringing together everyday
                  dental care and aesthetic treatment under one roof.
                </p>
                <p>
                  Her approach is simple and patient-first: take time to listen, explain every treatment clearly, and plan care
                  that fits each person, whether that&apos;s a child&apos;s first check-up, relief from tooth pain or a
                  carefully planned smile makeover.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10 sm:grid-cols-2">
                {[
                  ["Name", clinic.doctor],
                  ["Role", clinic.designation],
                  ["Google rating", `${clinic.rating} ★ (${clinic.reviews} reviews)`],
                  ["Clinic", "Jharoda Kalan, Najafgarh, New Delhi"],
                ].map(([k, v]) => (
                  <div key={k} className="bg-white p-5">
                    <dt className="text-[11px] font-bold uppercase tracking-[0.18em] text-black/60">{k}</dt>
                    <dd className="mt-1 font-display text-[16px] font-bold">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-[12px] text-black/60">
                Qualifications and professional memberships will be added once verified details are supplied by the clinic.
              </p>
            </Reveal>

            <Reveal delay={0.25} className="mt-10 flex flex-wrap gap-3">
              <Button href="/contact#book" size="lg" cta icon={<ArrowUpRight className="h-5 w-5" />}>Book with Dr. Neha</Button>
              <Button href={waLink()} external size="lg" variant="outline" icon={<WhatsApp className="h-5 w-5" />}>WhatsApp</Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="relative overflow-hidden bg-black py-24 text-white lg:py-32" aria-labelledby="philosophy-title">
        <div className="pointer-events-none absolute inset-0 dot-grid-light opacity-40" />
        <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-brand/25 blur-[120px]" />
        <div className="container-x relative">
          <Eyebrow index="02" light>Clinic philosophy</Eyebrow>
          <SplitHeading id="philosophy-title" text="Patient first. Always." highlight={["Always."]} className="display-lg mt-6" />
          <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {philosophy.map((p) => (
              <StaggerItem key={p.t} className="group rounded-[24px] border border-white/10 bg-white/[0.03] p-7 transition-colors duration-500 hover:bg-white/[0.07]">
                <ServiceIcon name={p.icon} className="icon-accent-blue h-11 w-11 transition-transform duration-500 group-hover:-rotate-6" />
                <h3 className="mt-8 font-display text-[22px] font-bold tracking-tight">{p.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/65">{p.d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Patient journey */}
      <section className="py-24 lg:py-32" aria-labelledby="journey-title">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow index="03">Your visit</Eyebrow>
            <SplitHeading id="journey-title" text="What a visit feels like." className="display-lg mt-6" />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-md text-[17px] leading-relaxed text-black/70">
                From the moment you arrive to your follow-up, every step is designed to keep you informed and at ease.
              </p>
            </Reveal>
          </div>
          <ol className="lg:col-span-7">
            {journey.map((j, i) => (
              <Reveal as="li" key={j.t} delay={i * 0.05} className="group grid grid-cols-[auto_1fr] gap-6 border-t border-black/10 py-7 last:border-b">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-black/15 font-display text-sm font-bold transition-colors duration-500 group-hover:border-brand group-hover:bg-brand">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-[22px] font-bold tracking-tight">{j.t}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-black/65">{j.d}</p>
                  </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Clinic photographs */}
      <section className="pb-24 lg:pb-32" aria-labelledby="gallery-title">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow index="04">Inside the clinic</Eyebrow>
              <SplitHeading id="gallery-title" text="A calm, clean space to care for your smile." className="display-md mt-5 max-w-[22ch]" />
            </div>
            <p className="max-w-sm text-[14px] text-black/60">
              These frames are reserved for the clinic&apos;s own photographs: reception, treatment room, sterilisation area and equipment.
            </p>
          </div>
          <Stagger className="mt-12 grid auto-rows-[220px] gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[260px]">
            <StaggerItem className="sm:col-span-2 lg:row-span-2"><PhotoSlot label="Reception & waiting area" className="h-full rounded-[24px]" /></StaggerItem>
            <StaggerItem><PhotoSlot label="Treatment room" className="h-full rounded-[24px]" tone="dark" /></StaggerItem>
            <StaggerItem><PhotoSlot label="Sterilisation area" className="h-full rounded-[24px]" tone="blue" /></StaggerItem>
            <StaggerItem className="sm:col-span-2"><PhotoSlot label="Dental equipment" className="h-full rounded-[24px]" /></StaggerItem>
          </Stagger>
        </div>
      </section>

      <AppointmentCTA title="Meet Dr. Neha. Start your smile journey." />
      <div className="h-16" />
    </>
  );
}
