"use client";

import { motion, useReducedMotion } from "framer-motion";

/** Soft rise-and-fade between routes, with a thin brand-blue wipe. */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <>
      {!reduce && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-[95] h-[3px] origin-left bg-brand"
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1, opacity: 0 }}
          transition={{ scaleX: { duration: 0.6, ease: [0.65, 0, 0.35, 1] }, opacity: { delay: 0.55, duration: 0.3 } }}
        />
      )}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
