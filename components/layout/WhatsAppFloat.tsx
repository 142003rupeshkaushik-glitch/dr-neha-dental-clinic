"use client";

import { motion } from "framer-motion";
import { WhatsApp } from "@/components/ui/Icons";
import { waLink } from "@/lib/site";

export function WhatsAppFloat() {
  return (
    <motion.a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with the clinic on WhatsApp"
      data-cursor="cta"
      className="group fixed bottom-4 right-4 z-[70] flex items-center gap-3 sm:bottom-6 sm:right-6"
      initial={{ opacity: 0, y: 30, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 2.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="pointer-events-none hidden translate-x-2 rounded-full bg-black px-4 py-2 text-[13px] font-semibold text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:block">
        Chat on WhatsApp
      </span>
      <span className="relative flex h-[52px] w-[52px] items-center justify-center rounded-full bg-brand text-black shadow-[0_14px_40px_-10px_rgba(0,174,239,0.8)] transition-transform duration-300 group-hover:scale-105 sm:h-16 sm:w-16">
        <span className="absolute inset-0 rounded-full bg-brand [animation:pulse-ring_2.4s_ease-out_infinite]" />
        <WhatsApp className="relative h-7 w-7" />
        <span className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full border-2 border-white bg-sun" />
      </span>
    </motion.a>
  );
}
