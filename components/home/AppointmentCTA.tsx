"use client";

import dynamic from "next/dynamic";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight, Phone, WhatsApp } from "@/components/ui/Icons";
import { Reveal, SplitHeading } from "@/components/ui/Reveal";
import { clinic, waLink } from "@/lib/site";

const MiniTooth = dynamic(() => import("@/components/three/MiniTooth"), { ssr: false });

export function AppointmentCTA({ title = "Your Journey to a Healthier Smile Starts Here.", message }: { title?: string; message?: string }) {
  return (
    <section className="px-3 py-6 sm:px-5" aria-labelledby="cta-title">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[32px] bg-brand text-black sm:rounded-[44px]">
        <div className="pointer-events-none absolute inset-0 dot-grid-light opacity-70" />
        <div className="pointer-events-none absolute -bottom-40 -right-40 h-[620px] w-[620px] rounded-full border border-white/40" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-[420px] w-[420px] rounded-full border border-white/30" />

        <div className="container-x relative grid items-center gap-6 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-black px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.18em] text-white">
                <span className="h-2 w-2 rounded-full bg-sun" /> Appointments recommended
              </span>
            </Reveal>
            <SplitHeading id="cta-title" text={title} className="display-lg mt-6 max-w-[14ch]" />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-md text-[18px] leading-relaxed text-black/80">
                Book your dental consultation with Dr. Neha Deswal today.
              </p>
            </Reveal>
            <Reveal delay={0.25} className="mt-9 flex flex-wrap gap-3">
              <Button href="/contact#book" variant="dark" size="lg" cta icon={<ArrowUpRight className="h-5 w-5" />}>
                Schedule Your Visit
              </Button>
              <Button href={waLink(message)} external variant="white" size="lg" icon={<WhatsApp className="h-5 w-5" />}>
                Chat on WhatsApp
              </Button>
            </Reveal>
            <Reveal delay={0.3}>
              <a href={clinic.phoneTel} className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold">
                <Phone className="h-4 w-4" /> or call {clinic.phoneDisplay}
              </a>
            </Reveal>
          </div>
          <div className="relative h-[300px] sm:h-[380px] lg:col-span-5 lg:h-[460px]">
            <div className="absolute inset-[12%] rounded-full bg-white/25 blur-2xl" />
            <MiniTooth className="absolute inset-0" scale={1.35} cameraZ={6} spin={0.45} follow={0.4} />
          </div>
        </div>
      </div>
    </section>
  );
}
