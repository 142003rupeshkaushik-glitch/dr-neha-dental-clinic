import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { clinic, fullAddress, hours, navLinks, waLink } from "@/lib/site";
import { treatmentList } from "@/lib/services";
import { ArrowUpRight, MapPin, Phone, WhatsApp, Clock } from "@/components/ui/Icons";
import { TOOTH } from "@/components/ui/ServiceIcon";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-black text-white">
      <div className="pointer-events-none absolute inset-0 dot-grid-light opacity-40" />
      <div className="container-x relative pb-28 pt-20 sm:pb-12 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo invert />
            <p className="mt-6 max-w-xs font-display text-2xl font-bold leading-tight tracking-tight">
              Crafting <span className="text-brand">Confident</span> Smiles.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full bg-brand px-5 text-sm font-semibold text-black transition-colors hover:bg-white">
                <WhatsApp className="h-5 w-5" /> Chat on WhatsApp
              </a>
              <a href={clinic.phoneTel} className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 px-5 text-sm font-semibold transition-colors hover:bg-white hover:text-black">
                <Phone className="h-4 w-4" /> {clinic.phoneDisplay}
              </a>
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-4">
            <div>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60">Explore</h2>
              <ul className="mt-5 space-y-3 text-[15px]">
                {navLinks.map((l) => (
                  <li key={l.href}><Link href={l.href} className="text-white/85 transition-colors hover:text-brand">{l.label}</Link></li>
                ))}
                <li><Link href="/contact#book" className="text-white/85 transition-colors hover:text-brand">Book Appointment</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60">Treatments</h2>
              <ul className="mt-5 space-y-3 text-[15px]">
                {treatmentList.map((t) => (
                  <li key={t.slug}><Link href={`/services/${t.slug}`} className="text-white/85 transition-colors hover:text-brand">{t.title}</Link></li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1 lg:col-span-2">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60">Visit</h2>
              <address className="mt-5 flex gap-3 not-italic text-[15px] leading-relaxed text-white/85">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-brand" />
                <span>{clinic.name}<br />{fullAddress}</span>
              </address>
              <a href={clinic.directions} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-white">
                Get directions <ArrowUpRight className="h-4 w-4" />
              </a>
              <div className="mt-7 flex gap-3 text-[14px] text-white/85">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <div className="space-y-1">
                  <p>Mon, Tue, Thu – Sun</p>
                  <p className="text-white/60">{hours[0].slots.join("  ·  ")}</p>
                  <p>Wednesday <span className="ml-1 rounded-full bg-sun px-2 py-0.5 text-[11px] font-bold text-black">CLOSED</span></p>
                </div>
              </div>
            </div>
          </nav>
        </div>

        {/* Oversized wordmark */}
        <div aria-hidden="true" className="mt-20 flex items-end justify-between gap-6 border-t border-white/10 pt-10">
          <p className="font-display text-[15vw] font-extrabold leading-[0.8] tracking-[-0.06em] text-white/[0.07] lg:text-[11.5rem]">
            Dr. Neha
          </p>
          <svg viewBox="0 0 48 48" className="mb-2 h-14 w-14 shrink-0 text-brand sm:h-20 sm:w-20">
            <path d={TOOTH} fill="none" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="35" cy="12" r="2.2" fill="#FFF000" />
          </svg>
        </div>

        <div className="mt-8 flex flex-col gap-3 text-[13px] text-white/60 sm:flex-row sm:items-center sm:justify-between sm:pr-20">
          <p>© {year} {clinic.name}. All rights reserved.</p>
          <p>Information on this website is general and not a substitute for a clinical examination.</p>
        </div>
      </div>
    </footer>
  );
}
