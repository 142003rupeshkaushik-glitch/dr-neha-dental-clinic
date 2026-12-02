import { Eyebrow, Reveal, SplitHeading } from "@/components/ui/Reveal";
import { MapCard } from "@/components/contact/MapCard";
import { HoursTable } from "@/components/contact/HoursTable";
import { Car, Calendar, MapPin, Phone } from "@/components/ui/Icons";
import { clinic } from "@/lib/site";

export function LocationSection() {
  return (
    <section
      className="relative py-24 lg:py-36"
      aria-labelledby="location-title"
      data-companion="Visiting us? Appointments are recommended, and on-site parking is available."
      data-companion-side="left"
    >
      <div className="container-x">
        <Eyebrow index="06">Location & timings</Eyebrow>
        <SplitHeading id="location-title" text="Find Us. We're Here for Your Smile." highlight={["Smile."]} className="display-lg mt-6 max-w-[15ch]" />

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col rounded-[28px] border border-black/10 p-6 sm:p-8">
              <div className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand text-black"><MapPin className="h-5 w-5" /></span>
                <address className="not-italic">
                  <p className="font-display text-[17px] font-bold">{clinic.name}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-black/70">
                    {clinic.address.line1},<br />{clinic.address.line2},<br />{clinic.address.line3},<br />
                    {clinic.address.city} – {clinic.address.pin}
                  </p>
                </address>
              </div>
              <a href={clinic.phoneTel} className="mt-6 flex items-center gap-4 text-[15px] font-semibold">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-black/10"><Phone className="h-5 w-5" /></span>
                {clinic.phoneDisplay}
              </a>
              <div className="mt-8">
                <HoursTable />
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-[13px] font-semibold"><Calendar className="h-4 w-4" /> Appointments recommended</span>
                <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-[13px] font-semibold"><Car className="h-4 w-4" /> On-site parking available</span>
              </div>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.1}>
            <MapCard className="h-[440px] lg:h-full lg:min-h-[600px]" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
