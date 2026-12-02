"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import { Eyebrow, Reveal, SplitHeading, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { TiltCard } from "@/components/ui/TiltCard";
import { categories, featured, allServices } from "@/lib/services";

const toneCls = {
  black: { card: "bg-black text-white", lens: "bg-white/10 text-white", sub: "text-white/65", icon: "icon-accent-blue", link: "text-white" },
  blue: { card: "bg-brand text-black", lens: "bg-white text-black", sub: "text-black/70", icon: "icon-accent-blue", link: "text-black" },
  white: { card: "bg-white text-black border border-black/10", lens: "bg-brand-50 text-black", sub: "text-black/60", icon: "icon-accent-blue", link: "text-black" },
  yellow: { card: "bg-white text-black border border-black/10", lens: "bg-sun text-black", sub: "text-black/60", icon: "", link: "text-black" },
} as const;

export function ServicesPreview() {
  const [hero, ...rest] = featured;
  return (
    <section id="services" className="relative bg-[#f7fbfd] py-24 lg:py-36" aria-labelledby="services-title">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow index="02">Our services</Eyebrow>
            <SplitHeading id="services-title" text="Complete Dental Care. One Trusted Destination." highlight={["Trusted"]} className="display-lg mt-6 max-w-[16ch]" />
          </div>
          <Reveal className="lg:col-span-4" delay={0.1}>
            <p className="text-[17px] leading-relaxed text-black/70">
              From routine check-ups to implants and smile makeovers, {allServices.length} treatments under one roof, each planned around you.
            </p>
            <div className="mt-6">
              <Button href="/services" variant="outline" icon={<ArrowRight className="h-4 w-4" />}>View all services</Button>
            </div>
          </Reveal>
        </div>

        <Stagger className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[repeat(3,minmax(250px,auto))]">
          {/* Feature card */}
          <StaggerItem className="sm:col-span-2 lg:row-span-2">
            <ServiceCard s={hero} big />
          </StaggerItem>
          {rest.map((s, i) => (
            <StaggerItem key={s.name} className={i === 4 ? "sm:col-span-2" : ""}>
              <ServiceCard s={s} wide={i === 4} />
            </StaggerItem>
          ))}
          <StaggerItem className="sm:col-span-2 lg:col-span-2">
            <Link href="/services" className="group relative flex h-full min-h-[250px] flex-col justify-between overflow-hidden rounded-[28px] border border-dashed border-black/25 p-7 transition-colors duration-500 hover:border-solid hover:border-black hover:bg-black hover:text-white">
              <div className="flex flex-wrap gap-2">
                {categories.map((c) => (
                  <span key={c.id} className="rounded-full border border-current/20 px-3 py-1 text-[12px] font-medium opacity-70">{c.title}</span>
                ))}
              </div>
              <div className="flex items-end justify-between gap-4">
                <p className="font-display text-3xl font-extrabold leading-none tracking-tight sm:text-4xl">
                  Explore all<br />{allServices.length} treatments
                </p>
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-brand text-black transition-transform duration-500 ease-[var(--ease-premium)] group-hover:rotate-45">
                  <ArrowUpRight className="h-7 w-7" />
                </span>
              </div>
            </Link>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}

function ServiceCard({ s, big = false, wide = false }: { s: (typeof featured)[number]; big?: boolean; wide?: boolean }) {
  const t = toneCls[s.tone];
  return (
    <TiltCard className={`group overflow-hidden rounded-[28px] ${t.card}`} max={big ? 4 : 7}>
      <Link href={s.href} className={`relative flex h-full flex-col p-7 ${big ? "min-h-[420px] lg:min-h-full lg:p-10" : "min-h-[250px]"} ${wide ? "sm:flex-row sm:items-center sm:gap-8" : ""}`}>
        {big && (
          <>
            <div className="pointer-events-none absolute inset-0 dot-grid-light opacity-40" />
            <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand/25 blur-3xl transition-transform duration-700 group-hover:scale-125" />
          </>
        )}
        <span
          className={`relative flex shrink-0 items-center justify-center rounded-full transition-all duration-700 ease-[var(--ease-premium)] group-hover:scale-110 ${t.lens} ${big ? "h-36 w-36 lg:h-48 lg:w-48" : "h-20 w-20"}`}
          style={{ transform: "translateZ(40px)" }}
        >
          <span className={`absolute inset-0 rounded-full border border-current opacity-10 transition-transform duration-700 group-hover:scale-125`} />
          <ServiceIcon name={s.icon} strokeWidth={big ? 1.1 : 1.5} className={`${t.icon} transition-transform duration-700 ease-[var(--ease-premium)] group-hover:rotate-[-8deg] ${big ? "h-20 w-20 lg:h-28 lg:w-28" : "h-11 w-11"}`} />
          {s.tone === "yellow" && <span className="absolute -right-1 top-1 h-3 w-3 rounded-full bg-black" />}
        </span>
        <div className={`relative mt-auto ${big ? "pt-12" : "pt-8"} ${wide ? "sm:pt-0" : ""}`}>
          <h3 className={`font-display font-extrabold tracking-tight ${big ? "text-4xl lg:text-5xl" : "text-[22px]"}`}>{s.name}</h3>
          <p className={`mt-2 text-[15px] leading-relaxed ${t.sub} ${big ? "max-w-sm text-[17px]" : ""}`}>{s.blurb}</p>
          <span className={`mt-5 inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.1em] ${t.link}`}>
            <span className="relative">
              Learn more
              <span className="absolute -bottom-1 left-0 h-[2px] w-full origin-left scale-x-0 bg-current transition-transform duration-500 group-hover:scale-x-100" />
            </span>
            <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </TiltCard>
  );
}
