"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight, Phone, WhatsApp, Star } from "@/components/ui/Icons";
import { clinic, navLinks, waLink, hours } from "@/lib/site";
import { EASE } from "@/components/ui/Reveal";

function isActive(pathname: string, href: string) {
  if (href.includes("#")) return false; // anchor links never claim the active state
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[90] px-3 pt-3 sm:px-5 sm:pt-4">
        <motion.nav
          aria-label="Primary"
          initial={false}
          animate={{
            backgroundColor: scrolled && !open ? "rgba(255,255,255,0.94)" : "rgba(255,255,255,0)",
            boxShadow: scrolled && !open ? "0 1px 1px rgba(0,0,0,0.04), 0 18px 50px -18px rgba(0,0,0,0.18)" : "0 0 0 rgba(0,0,0,0)",
            borderColor: scrolled && !open ? "rgba(0,0,0,0.06)" : "rgba(0,0,0,0)",
          }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mx-auto flex h-[68px] max-w-[1360px] items-center justify-between gap-4 rounded-full border px-3 pl-4 backdrop-blur-xl sm:pl-6"
        >
          <Logo invert={open} />

          <ul className="hidden items-center gap-1 lg:flex" onMouseLeave={() => setHover(null)}>
            {navLinks.map((l) => {
              const active = isActive(pathname, l.href);
              return (
                <li key={l.href} className="relative">
                  <Link
                    href={l.href}
                    onMouseEnter={() => setHover(l.href)}
                    aria-current={active ? "page" : undefined}
                    className="relative z-10 block rounded-full px-4 py-2 text-[14px] font-medium text-black/75 transition-colors hover:text-black aria-[current=page]:text-black"
                  >
                    {l.label}
                  </Link>
                  {hover === l.href && (
                    <motion.span layoutId="nav-hover" className="absolute inset-0 rounded-full bg-black/[0.05]" transition={{ duration: 0.35, ease: EASE }} />
                  )}
                  {active && (
                    <motion.span layoutId="nav-active" className="absolute -bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-brand" />
                  )}
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              data-cursor="link"
              className="hidden h-11 w-11 items-center justify-center rounded-full border border-black/10 text-black transition-colors hover:border-brand hover:bg-brand md:flex"
            >
              <WhatsApp className="h-5 w-5" />
            </a>
            <a
              href={clinic.phoneTel}
              data-cursor="link"
              className="hidden h-11 items-center gap-2 rounded-full border border-black/10 px-4 text-[13px] font-semibold transition-colors hover:border-black hover:bg-black hover:text-white md:flex"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
            <div className="hidden sm:block">
              <Button href="/contact#book" size="sm" icon={<ArrowUpRight className="h-4 w-4" />} cta className="!h-11 !px-5">
                Book Your Visit
              </Button>
            </div>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={`relative flex h-11 w-11 items-center justify-center rounded-full lg:hidden ${open ? "bg-white text-black" : "bg-black text-white"}`}
            >
              <span className="relative block h-3 w-5">
                <motion.span
                  className="absolute left-0 top-0 block h-[2px] w-5 rounded bg-current"
                  animate={open ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                />
                <motion.span
                  className="absolute bottom-0 left-0 block h-[2px] w-5 rounded bg-current"
                  animate={open ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                />
              </span>
            </button>
          </div>
        </motion.nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[80] flex flex-col overflow-y-auto bg-black px-6 pb-8 pt-28 text-white lg:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 46px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 46px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 46px)" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="pointer-events-none absolute inset-0 dot-grid-light opacity-50" />
            <div className="pointer-events-none absolute -right-24 top-1/3 h-72 w-72 rounded-full bg-brand/30 blur-3xl" />
            <ul className="relative space-y-1">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.7, ease: EASE }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline gap-4 py-2 font-display text-[2.6rem] font-extrabold leading-none tracking-tight"
                  >
                    <span className="font-sans text-xs font-medium text-brand">0{i + 1}</span>
                    <span className="transition-colors group-hover:text-brand">{l.label}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
            <motion.div
              className="relative mt-auto space-y-6 pt-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <div className="flex items-center gap-2 text-sm text-white/80">
                <Star className="h-4 w-4 text-sun" /> {clinic.rating} on Google · {clinic.reviews} reviews
              </div>
              <div className="grid grid-cols-2 gap-3">
                <a href={clinic.phoneTel} className="flex h-14 items-center justify-center gap-2 rounded-full border border-white/25 text-sm font-semibold">
                  <Phone className="h-4 w-4" /> Call Now
                </a>
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex h-14 items-center justify-center gap-2 rounded-full bg-brand text-sm font-semibold text-black">
                  <WhatsApp className="h-5 w-5" /> WhatsApp
                </a>
              </div>
              <Link href="/contact#book" onClick={() => setOpen(false)} className="flex h-14 items-center justify-center rounded-full bg-white font-display text-sm font-bold uppercase tracking-[0.1em] text-black">
                Book Your Visit
              </Link>
              <p className="text-xs leading-relaxed text-white/60">
                Open {hours.filter((h) => h.open).length} days a week · Wednesday closed · 9:00 AM – 2:00 PM, 4:00 PM – 7:30 PM
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
