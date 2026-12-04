import Image from "next/image";
import { TOOTH } from "@/components/ui/ServiceIcon";

/** Real photograph of Dr. Neha Deswal (supplied by the clinic). */
export function DoctorPortrait({ className = "" }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-brand ${className}`}>
      <Image
        src="/images/dr-neha-deswal.jpg"
        alt="Dr. Neha Deswal, Dental Surgeon & Aesthetic Consultant"
        fill
        priority
        sizes="(min-width: 1024px) 40vw, 100vw"
        className="object-cover object-top"
      />
    </div>
  );
}

/** Real clinic photograph (supplied by the clinic). */
export function ClinicPhoto({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-brand-50 ${className}`}>
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
    </div>
  );
}

/**
 * Elegant stand-in until the clinic supplies a real photograph.
 * Deliberately abstract, so it can never be mistaken for a photo of the doctor.
 */
export function PortraitPlaceholder({ label = "Portrait of Dr. Neha Deswal", note = "Photograph to be supplied by the clinic", className = "" }: { label?: string; note?: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-brand ${className}`} role="img" aria-label={`${label} — placeholder`}>
      <div className="absolute inset-0 dot-grid-light opacity-60" />
      <div className="absolute -bottom-1/4 -right-1/4 h-[90%] w-[90%] rounded-full border border-white/30" />
      <div className="absolute -bottom-[10%] -right-[10%] h-[60%] w-[60%] rounded-full border border-white/40" />
      <svg viewBox="0 0 48 48" className="absolute left-1/2 top-[44%] h-[58%] w-[58%] -translate-x-1/2 -translate-y-1/2 text-white" aria-hidden="true">
        <path d={TOOTH} fill="none" stroke="currentColor" strokeWidth="0.55" />
        <path d={TOOTH} fill="none" stroke="currentColor" strokeWidth="0.3" opacity=".4" transform="translate(24 24) scale(.8) translate(-24 -24)" />
      </svg>
      <span className="absolute left-6 top-6 font-display text-[clamp(3rem,8vw,6rem)] font-extrabold leading-none tracking-tighter text-black/90">ND</span>
      <span className="absolute right-6 top-7 h-3 w-3 rounded-full bg-sun ring-2 ring-black/80" />
      <div className="absolute inset-x-5 bottom-5 rounded-xl bg-white/90 px-4 py-3 backdrop-blur">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-black">{label}</p>
        <p className="text-[12px] text-black/60">{note}</p>
      </div>
    </div>
  );
}

/** Generic clinic-photo slot (interiors, equipment, team) — clearly labelled as a placeholder. */
export function PhotoSlot({ label, className = "", tone = "light" }: { label: string; className?: string; tone?: "light" | "dark" | "blue" }) {
  const bg = tone === "dark" ? "bg-black text-white" : tone === "blue" ? "bg-brand text-black" : "bg-brand-50 text-black";
  return (
    <div className={`relative overflow-hidden ${bg} ${className}`} role="img" aria-label={`${label} — photo placeholder`}>
      <div className={`absolute inset-0 ${tone === "dark" ? "dot-grid-light" : "dot-grid"} opacity-70`} />
      <svg viewBox="0 0 48 48" className="absolute right-4 top-4 h-10 w-10 opacity-60" aria-hidden="true">
        <rect x="6" y="10" width="36" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="24" cy="24" r="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="35" cy="16" r="1.5" fill="currentColor" />
      </svg>
      <div className="absolute bottom-4 left-4 right-4">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em]">{label}</p>
        <p className={`text-[12px] ${tone === "dark" ? "text-white/60" : "text-black/60"}`}>Clinic photograph — to be supplied</p>
      </div>
    </div>
  );
}
