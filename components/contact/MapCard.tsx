import { clinic } from "@/lib/site";
import { ArrowUpRight, MapPin } from "@/components/ui/Icons";

/**
 * Embedded Google Map.
 * - `interactive=false`: the whole map acts as a link that opens the clinic in Google Maps.
 * - `interactive=true`: the map can be panned/zoomed; dedicated buttons open Google Maps.
 */
export function MapCard({ interactive = false, className = "" }: { interactive?: boolean; className?: string }) {
  return (
    <div className={`group relative overflow-hidden rounded-[28px] border border-black/10 bg-brand-50 ${className}`}>
      <iframe
        title="Map showing Dental Clinic by Dr. Neha Deswal, Najafgarh, New Delhi"
        src={clinic.mapEmbed}
        className="absolute inset-0 h-full w-full grayscale-[35%] transition-[filter] duration-700 group-hover:grayscale-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        tabIndex={interactive ? 0 : -1}
      />
      {!interactive && (
        <a
          href={clinic.mapsOpen}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open the clinic location in Google Maps"
          data-cursor="cta"
          className="absolute inset-0 z-10"
        />
      )}
      {/* pin label */}
      <div className="pointer-events-none absolute left-4 top-4 z-20 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-[var(--shadow-soft)] backdrop-blur">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-black">
          <MapPin className="h-4 w-4" />
        </span>
        <span className="leading-tight">
          <span className="block font-display text-[14px] font-bold">Dental Clinic by Dr. Neha</span>
          <span className="block text-[12px] text-black/60">Jharoda Kalan, Najafgarh</span>
        </span>
      </div>
      <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-wrap gap-2">
        <a
          href={clinic.directions}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="cta"
          className="inline-flex h-12 items-center gap-2 rounded-full bg-black px-6 font-display text-[13px] font-bold uppercase tracking-[0.1em] text-white shadow-lg transition-colors hover:bg-brand hover:text-black"
        >
          Get Directions <ArrowUpRight className="h-4 w-4" />
        </a>
        <a
          href={clinic.mapsOpen}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-5 text-[13px] font-semibold shadow-lg transition-colors hover:bg-brand"
        >
          Open in Google Maps
        </a>
      </div>
    </div>
  );
}
