import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { AppointmentForm } from "@/components/contact/AppointmentForm";
import { HoursTable } from "@/components/contact/HoursTable";
import { MapCard } from "@/components/contact/MapCard";
import { Eyebrow, Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { ArrowUpRight, Calendar, Car, Clock, MapPin, Phone, WhatsApp } from "@/components/ui/Icons";
import { clinic, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Book Appointment",
  description:
    "Book a dental appointment with Dr. Neha Deswal in Jharoda Kalan, Najafgarh, New Delhi – 110072. Call or WhatsApp +91 92209 65829. Open Mon, Tue, Thu–Sun; closed Wednesdays. On-site parking.",
  alternates: { canonical: "/contact" },
};

const quick = [
  { href: clinic.phoneTel, label: "Call the clinic", value: clinic.phoneDisplay, icon: Phone, external: false, tone: "bg-black text-white" },
  { href: waLink(), label: "Chat on WhatsApp", value: "Quick replies on WhatsApp", icon: WhatsApp, external: true, tone: "bg-brand text-black" },
  { href: clinic.directions, label: "Get directions", value: "Jharoda Kalan, Najafgarh", icon: MapPin, external: true, tone: "bg-white text-black border border-black/10" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact & appointments"
        title="Book your visit."
        highlight={["visit."]}
        intro="Request a convenient appointment, call us, or drop a message on WhatsApp. Appointments are recommended, and the clinic will confirm your slot."
        crumbs={[{ href: "/", label: "Home" }, { href: "/contact", label: "Contact" }]}
      />

      <section aria-label="Quick contact" className="pb-12">
        <Stagger className="container-x grid gap-4 md:grid-cols-3">
          {quick.map((q) => (
            <StaggerItem key={q.label}>
              <a
                href={q.href}
                {...(q.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                data-cursor="cta"
                className={`group flex items-center justify-between gap-4 rounded-[24px] p-6 transition-transform duration-500 ease-[var(--ease-premium)] hover:-translate-y-1 ${q.tone}`}
              >
                <span className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-current/10">
                    <q.icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-display text-[18px] font-bold">{q.label}</span>
                    <span className="block text-[14px] opacity-70">{q.value}</span>
                  </span>
                </span>
                <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:rotate-45" />
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section id="book" className="scroll-mt-24 py-12 lg:py-16" aria-label="Appointment request form">
        <div className="container-x grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <Suspense fallback={<div className="h-[720px] rounded-[32px] border border-black/10" />}>
              <AppointmentForm />
            </Suspense>
          </Reveal>

          <Reveal delay={0.1} className="space-y-4 lg:col-span-5">
            <div className="rounded-[32px] bg-black p-6 text-white sm:p-8">
              <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.2em] text-white/60">
                <Clock className="h-4 w-4 text-brand" /> Opening hours
              </p>
              <div className="mt-5">
                <HoursTable dark />
              </div>
            </div>
            <div className="rounded-[32px] border border-black/10 p-6 sm:p-8">
              <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.2em] text-black/60">
                <MapPin className="h-4 w-4 text-brand" /> Clinic address
              </p>
              <address className="mt-4 not-italic">
                <p className="font-display text-[18px] font-bold">{clinic.name}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-black/70">
                  {clinic.address.line1},<br />{clinic.address.line2},<br />{clinic.address.line3},<br />{clinic.address.city} – {clinic.address.pin}
                </p>
              </address>
              <ul className="mt-6 space-y-3 text-[14px] font-semibold">
                <li className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-50"><Calendar className="h-4 w-4" /></span>Appointments recommended</li>
                <li className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-50"><Car className="h-4 w-4" /></span>On-site parking available</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-24 pt-8 lg:pb-32" aria-labelledby="map-title" data-companion="On-site parking is available when you visit the clinic." data-companion-side="left">
        <div className="container-x">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Find us</Eyebrow>
              <h2 id="map-title" className="display-md mt-4">Near CRPF Camp, Najafgarh–Bahadurgarh Road</h2>
            </div>
          </div>
          <MapCard interactive className="h-[420px] sm:h-[520px] lg:h-[600px]" />
        </div>
      </section>
    </>
  );
}
