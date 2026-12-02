import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { ArrowRight, ArrowUpRight, Check, WhatsApp } from "@/components/ui/Icons";
import { Eyebrow, Reveal, SplitHeading, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { AppointmentCTA } from "@/components/home/AppointmentCTA";
import { Faq } from "@/components/services/Faq";
import { TreatmentVisual } from "@/components/services/TreatmentVisual";
import { treatments, type TreatmentSlug } from "@/lib/services";
import { waLink } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams() {
  return Object.keys(treatments).map((slug) => ({ slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const t = treatments[slug as TreatmentSlug];
  if (!t) return {};
  return {
    title: `${t.title} in Najafgarh, New Delhi`,
    description: t.metaDescription,
    alternates: { canonical: `/services/${t.slug}` },
    openGraph: { title: `${t.title} | Dental Clinic by Dr. Neha Deswal`, description: t.metaDescription },
  };
}

export default async function TreatmentPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const t = treatments[slug as TreatmentSlug];
  if (!t) notFound();

  const waMsg = `Hello, I would like to book a consultation for ${t.title} with Dr. Neha Deswal. Please share the available appointment slots.`;
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <PageHero
        eyebrow={t.category}
        title={t.title}
        intro={t.headline}
        crumbs={[{ href: "/", label: "Home" }, { href: "/services", label: "Services" }, { href: `/services/${t.slug}`, label: t.title }]}
        aside={<TreatmentVisual icon={t.icon} title={t.title} />}
      >
        <div className="flex flex-wrap gap-3">
          <Button href={`/contact?service=${encodeURIComponent(t.title)}#book`} size="lg" cta icon={<ArrowUpRight className="h-5 w-5" />}>
            Book a consultation
          </Button>
          <Button href={waLink(waMsg)} external size="lg" variant="outline" icon={<WhatsApp className="h-5 w-5" />}>
            Ask on WhatsApp
          </Button>
        </div>
      </PageHero>

      {/* Introduction */}
      <section className="py-16 lg:py-24" aria-labelledby="intro-title">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow index="01">Overview</Eyebrow>
            <h2 id="intro-title" className="display-md mt-5">What is {t.title.toLowerCase()}?</h2>
          </div>
          <Reveal className="lg:col-span-7 lg:col-start-6">
            <p className="text-[20px] leading-relaxed text-black/80 lg:text-[22px]">{t.intro}</p>
          </Reveal>
        </div>
      </section>

      {/* Suitability + benefits */}
      <section className="bg-[#f7fbfd] py-20 lg:py-28" aria-labelledby="suit-title">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow index="02">Suitability</Eyebrow>
            <SplitHeading id="suit-title" text="Who it may be suitable for" className="display-md mt-5" />
            <ul className="mt-8 space-y-3">
              {t.suitability.map((s) => (
                <Reveal as="li" key={s} className="flex gap-4 rounded-2xl border border-black/10 bg-white p-5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-black"><Check className="h-4 w-4" /></span>
                  <span className="text-[16px] leading-relaxed">{s}</span>
                </Reveal>
              ))}
            </ul>
            <p className="mt-5 text-[13px] text-black/60">Suitability can only be confirmed after a clinical examination.</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Eyebrow index="03">Benefits</Eyebrow>
            <SplitHeading text="Why patients consider it" className="display-md mt-5" />
            <Stagger className="mt-8 grid gap-4 sm:grid-cols-2">
              {t.benefits.map((b, i) => (
                <StaggerItem key={b.title} className={`rounded-[24px] p-6 ${i === 0 ? "bg-black text-white" : "border border-black/10 bg-white"}`}>
                  <span className={`font-display text-sm font-bold ${i === 0 ? "text-brand" : "text-black/40"}`}>0{i + 1}</span>
                  <h3 className="mt-3 font-display text-[19px] font-bold tracking-tight">{b.title}</h3>
                  <p className={`mt-2 text-[15px] leading-relaxed ${i === 0 ? "text-white/70" : "text-black/65"}`}>{b.text}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* What to expect */}
      <section className="py-20 lg:py-28" aria-labelledby="expect-title" data-companion="Ask us anything. We're happy to explain each step before we begin." data-companion-side="left">
        <div className="container-x">
          <Eyebrow index="04">What to expect</Eyebrow>
          <SplitHeading id="expect-title" text="Your treatment, step by step." className="display-lg mt-6 max-w-[14ch]" />
          <ol className="relative mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <span aria-hidden="true" className="absolute left-0 right-0 top-[27px] hidden h-px bg-black/10 lg:block" />
            {t.steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.08} className="relative">
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-brand font-display text-[15px] font-extrabold text-black shadow-[var(--shadow-soft)]">
                  0{i + 1}
                </span>
                <h3 className="mt-6 font-display text-[20px] font-bold tracking-tight">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-black/65">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="pb-20 lg:pb-28" aria-labelledby="faq-title">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow index="05">FAQ</Eyebrow>
            <h2 id="faq-title" className="display-md mt-5">Frequently asked questions</h2>
            <p className="mt-4 text-[15px] text-black/65">Have another question? Message us on WhatsApp and we&apos;ll be happy to help.</p>
            <a href={waLink(waMsg)} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold underline decoration-brand decoration-2 underline-offset-4">
              <WhatsApp className="h-5 w-5" /> Ask a question
            </a>
          </div>
          <div className="lg:col-span-8">
            <Faq items={t.faqs} />
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="pb-20" aria-labelledby="related-title">
        <div className="container-x">
          <h2 id="related-title" className="text-[12px] font-bold uppercase tracking-[0.2em] text-black/60">Related treatments</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {t.related.map((r) => {
              const rt = treatments[r];
              return (
                <Link key={r} href={`/services/${r}`} className="group flex items-center justify-between gap-4 rounded-[24px] border border-black/10 p-5 transition-colors hover:border-black hover:bg-black hover:text-white">
                  <span className="flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-black">
                      <ServiceIcon name={rt.icon} className="icon-accent-blue h-7 w-7" />
                    </span>
                    <span className="font-display text-[17px] font-bold">{rt.title}</span>
                  </span>
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              );
            })}
          </div>
          <p className="mt-10 max-w-3xl text-[13px] leading-relaxed text-black/60">
            This page provides general information only. It is not a diagnosis and does not guarantee any particular outcome.
            Treatment recommendations are made only after an in-person clinical examination.
          </p>
        </div>
      </section>

      <AppointmentCTA title={`Considering ${t.title.toLowerCase()}?`} message={waMsg} />
      <div className="h-16" />
    </>
  );
}
