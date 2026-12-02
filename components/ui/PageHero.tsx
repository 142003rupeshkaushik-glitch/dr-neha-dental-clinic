import Link from "next/link";
import type { ReactNode } from "react";
import { Eyebrow, Reveal, SplitHeading } from "@/components/ui/Reveal";
import { SITE_URL } from "@/lib/site";

export function PageHero({
  eyebrow, title, highlight = [], intro, crumbs, aside, children,
}: {
  eyebrow: string;
  title: string;
  highlight?: string[];
  intro?: string;
  crumbs: { href: string; label: string }[];
  aside?: ReactNode;
  children?: ReactNode;
}) {
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: `${SITE_URL}${c.href}` })),
  };
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-36 lg:pb-24 lg:pt-44">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-[15%] -top-[30%] h-[70vh] w-[60vw] rounded-full bg-[radial-gradient(closest-side,rgba(0,174,239,0.16),transparent)]" />
        <div className="absolute inset-0 dot-grid [mask-image:radial-gradient(ellipse_at_80%_20%,black,transparent_65%)]" />
      </div>
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-end">
        <div className={aside ? "lg:col-span-7" : "lg:col-span-10"}>
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-[13px] text-black/60">
              {crumbs.map((c, i) => (
                <li key={c.href} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-black/30" />}
                  {i === crumbs.length - 1 ? (
                    <span aria-current="page" className="font-semibold text-black">{c.label}</span>
                  ) : (
                    <Link href={c.href} className="hover:text-black">{c.label}</Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <Eyebrow>{eyebrow}</Eyebrow>
          <SplitHeading as="h1" text={title} highlight={highlight} className="display-xl mt-6 max-w-[16ch]" />
          {intro && (
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-2xl text-[18px] leading-relaxed text-black/70">{intro}</p>
            </Reveal>
          )}
          {children && <Reveal delay={0.3} className="mt-9">{children}</Reveal>}
        </div>
        {aside && <div className="lg:col-span-5">{aside}</div>}
      </div>
    </section>
  );
}
