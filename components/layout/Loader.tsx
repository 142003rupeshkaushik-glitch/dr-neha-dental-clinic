"use client";

import { useEffect, useState } from "react";
import { TOOTH } from "@/components/ui/ServiceIcon";

/**
 * Minimal branded intro (≈1.6 s), shown once per session.
 * Rendered on the server and hidden purely with CSS, so content is never
 * blocked if JavaScript fails. An inline script in <head> adds `.intro-seen`
 * on repeat visits so the loader never flashes.
 */
export function Loader() {
  const [gone, setGone] = useState(false);
  useEffect(() => {
    try { sessionStorage.setItem("intro-seen", "1"); } catch {}
    const t = setTimeout(() => setGone(true), 2400);
    return () => clearTimeout(t);
  }, []);
  if (gone) return null;

  return (
    <div className="intro-loader" aria-hidden="true">
      <div className="intro-panel intro-panel--blue" />
      <div className="intro-panel intro-panel--white">
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 48 48" className="h-20 w-20">
            <path d={TOOTH} fill="none" stroke="#000" strokeWidth="1.4" strokeLinecap="round" className="intro-draw" pathLength={1} />
            <circle cx="36" cy="10" r="2.4" fill="#FFF000" className="intro-dot" />
          </svg>
          <div className="mt-6 overflow-hidden">
            <p className="intro-text font-display text-sm font-extrabold tracking-[0.3em]">DENTAL CLINIC</p>
          </div>
          <div className="overflow-hidden">
            <p className="intro-text intro-text--late mt-1 text-xs tracking-[0.2em] text-black/60">CRAFTING CONFIDENT SMILES</p>
          </div>
          <div className="mt-8 h-px w-40 overflow-hidden bg-black/10">
            <div className="intro-bar h-full bg-brand" />
          </div>
        </div>
      </div>
      <style>{`
        .intro-loader{position:fixed;inset:0;z-index:300;pointer-events:none}
        html.intro-seen .intro-loader{display:none}
        .intro-panel{position:absolute;inset:0}
        .intro-panel--blue{background:#00AEEF;animation:introUp .9s cubic-bezier(.65,0,.35,1) 1.5s forwards}
        .intro-panel--white{background:#fff;display:flex;align-items:center;justify-content:center;animation:introUp .9s cubic-bezier(.65,0,.35,1) 1.32s forwards}
        .intro-draw{stroke-dasharray:1;stroke-dashoffset:1;animation:introDraw 1.1s cubic-bezier(.22,1,.36,1) .1s forwards}
        .intro-dot{transform-origin:36px 10px;transform:scale(0);animation:introPop .5s cubic-bezier(.22,1,.36,1) .8s forwards}
        .intro-text{transform:translateY(110%);animation:introRise .8s cubic-bezier(.22,1,.36,1) .35s forwards}
        .intro-text--late{animation-delay:.5s}
        .intro-bar{transform:scaleX(0);transform-origin:left;animation:introBar 1.2s cubic-bezier(.65,0,.35,1) .1s forwards}
        @keyframes introUp{to{transform:translateY(-100%)}}
        @keyframes introDraw{to{stroke-dashoffset:0}}
        @keyframes introPop{to{transform:scale(1)}}
        @keyframes introRise{to{transform:translateY(0)}}
        @keyframes introBar{to{transform:scaleX(1)}}
        @media (prefers-reduced-motion: reduce){.intro-loader{display:none}}
      `}</style>
    </div>
  );
}

/** Delay (seconds) hero animations should wait so they play as the loader lifts. */
export function introDelay() {
  if (typeof document === "undefined") return 0;
  return document.documentElement.classList.contains("intro-seen") ? 0.1 : 1.45;
}
