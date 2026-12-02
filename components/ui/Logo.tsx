import Link from "next/link";

/** Brand mark: a tooth embraced by a stethoscope. */
export function LogoMark({ className = "h-10 w-10", invert = false }: { className?: string; invert?: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="18" fill={invert ? "#FFFFFF" : "#00AEEF"} />
      <path
        d="M32 17.5c-3-1.6-5.2-2.5-8-2.5-5.6 0-9 4-9 9.4 0 4.4 1.6 7.6 3.2 11.4 1.4 3.2 1.8 7.4 2.5 11.2.6 3.2 1.8 4.9 3.4 4.9 1.8 0 2.7-2.1 3.3-5.3l1.1-5.4c.3-1.5 1.5-2.6 3.5-2.6s3.2 1.1 3.5 2.6l1.1 5.4c.6 3.2 1.5 5.3 3.3 5.3"
        fill="none"
        stroke={invert ? "#000" : "#FFFFFF"}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* stethoscope: ear tube wraps the right side of the tooth and ends in the chest piece */}
      <path
        d="M32 17.5c3-1.6 5.2-2.5 8-2.5 5.6 0 9 4 9 9.4 0 4.4-1.4 7-2.6 9.6"
        fill="none"
        stroke={invert ? "#000" : "#FFFFFF"}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M46.4 34c-1.2 2.6-2 6-2.4 8.6" fill="none" stroke="#000" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="44" cy="46" r="4.6" fill="#000" />
      <circle cx="44" cy="46" r="2" fill="#FFF000" />
    </svg>
  );
}

export function Logo({ invert = false }: { invert?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="Dental Clinic by Dr. Neha Deswal — home">
      <LogoMark className="h-10 w-10 transition-transform duration-500 ease-[var(--ease-premium)] group-hover:-rotate-6" invert={invert} />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[15px] font-extrabold tracking-[0.14em] ${invert ? "text-white" : "text-black"}`}>DENTAL CLINIC</span>
        <span className={`mt-1 text-[12px] font-medium tracking-wide ${invert ? "text-white/70" : "text-black/60"}`}>By Dr. Neha</span>
      </span>
    </Link>
  );
}
