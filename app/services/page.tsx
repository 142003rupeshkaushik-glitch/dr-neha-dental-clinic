import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { AppointmentCTA } from "@/components/home/AppointmentCTA";
import { CategoryRail } from "@/components/services/CategoryRail";
import { categories, allServices, treatmentList } from "@/lib/services";

export const metadata: Metadata = {
  title: "Dental Services in Najafgarh",
  description:
    "Explore general dentistry, root canal treatment, dental implants, cosmetic dentistry, braces & aligners, oral surgery, kids' dental care and emergency care at Dental Clinic by Dr. Neha Deswal, Najafgarh.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Dental services"
        title="Complete care for every smile."
        highlight={["every"]}
        intro={`${allServices.length} treatments across ${categories.length} specialities, from preventive check-ups to implants and smile makeovers, all planned around your comfort.`}
        crumbs={[{ href: "/", label: "Home" }, { href: "/services", label: "Services" }]}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/contact#book" size="lg" cta icon={<ArrowUpRight className="h-5 w-5" />}>Book a consultation</Button>
        </div>
      </PageHero>

      {/* Featured treatment pages */}
      <section className="pb-8" aria-label="Featured treatments">
        <div className="container-x">
          <div className="no-scrollbar -mx-5 flex gap-3 overflow-x-auto px-5 pb-2">
            {treatmentList.map((t) => (
              <Link
                key={t.slug}
                href={`/services/${t.slug}`}
                className="group flex shrink-0 items-center gap-3 rounded-full border border-black/10 bg-white py-2 pl-2 pr-5 transition-colors hover:border-black hover:bg-black hover:text-white"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-black transition-colors group-hover:bg-brand">
                  <ServiceIcon name={t.icon} className="icon-accent-blue h-6 w-6 group-hover:[&_.accent]:stroke-black" />
                </span>
                <span className="text-[14px] font-semibold">{t.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <CategoryRail items={categories.map((c) => ({ id: c.id, title: c.title, count: c.services.length }))} />
          </aside>

          <div className="space-y-24 lg:col-span-9">
            {categories.map((cat, ci) => (
              <section key={cat.id} id={cat.id} className="scroll-mt-28" aria-labelledby={`cat-${cat.id}`}>
                <Reveal>
                  <div className="flex items-baseline gap-4 border-b-2 border-black pb-5">
                    <span className="font-display text-sm font-bold text-black/40">0{ci + 1}</span>
                    <h2 id={`cat-${cat.id}`} className="display-md">{cat.title}</h2>
                  </div>
                  <p className="mt-4 max-w-xl text-[16px] text-black/65">{cat.intro}</p>
                </Reveal>
                <ul className="mt-6">
                  {cat.services.map((s, i) => (
                    <Reveal as="li" key={s.name} delay={i * 0.04} className="group relative isolate border-b border-black/10">
                      <span className="absolute inset-0 -z-10 origin-left scale-x-0 rounded-2xl bg-brand-50 transition-transform duration-500 ease-[var(--ease-premium)] group-hover:scale-x-100" />
                      <div className="grid items-center gap-5 px-2 py-6 sm:grid-cols-[auto_1fr_auto] sm:px-4">
                        <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-black/10 bg-white transition-all duration-500 group-hover:-rotate-6 group-hover:border-brand group-hover:bg-brand">
                          <ServiceIcon name={s.icon} className="icon-accent-blue h-9 w-9 group-hover:[&_.accent]:stroke-white" />
                        </span>
                        <div>
                          <h3 className="font-display text-[22px] font-bold tracking-tight">{s.name}</h3>
                          <p className="mt-1 max-w-xl text-[15px] leading-relaxed text-black/65">{s.blurb}</p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {s.page && (
                            <Link href={`/services/${s.page}`} className="inline-flex h-11 items-center gap-2 rounded-full border border-black/15 bg-white px-4 text-[13px] font-semibold transition-colors hover:border-black hover:bg-black hover:text-white">
                              Learn more <ArrowRight className="h-4 w-4" />
                            </Link>
                          )}
                          <Link
                            href={`/contact?service=${encodeURIComponent(s.name)}#book`}
                            data-cursor="cta"
                            className="inline-flex h-11 items-center gap-2 rounded-full bg-black px-4 text-[13px] font-semibold text-white transition-colors hover:bg-brand hover:text-black"
                          >
                            Book <ArrowUpRight className="h-4 w-4" />
                          </Link>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </ul>
              </section>
            ))}
            <p className="text-[13px] text-black/60">
              Suitability for any treatment is confirmed only after a clinical examination. Information on this page is general and does not replace professional advice.
            </p>
          </div>
        </div>
      </section>

      <AppointmentCTA title="Not sure which treatment you need?" message="Hello, I'm not sure which dental treatment I need. Could I book a consultation with Dr. Neha Deswal?" />
      <div className="h-16" />
    </>
  );
}
