import type { SVGProps } from "react";

export type IconName =
  | "cleaning" | "filling" | "extraction" | "xray" | "rootcanal" | "crown" | "denture" | "rehab"
  | "implant" | "smile" | "whitening" | "veneer" | "cosmetic" | "braces" | "surgery" | "wisdom"
  | "gum" | "kids" | "emergency" | "shield" | "painless" | "hygiene" | "explain" | "women" | "heart";

/** Anatomical tooth outline in a 48×48 box (shared by many icons) */
export const TOOTH =
  "M24 10.5C21 9 19 8 16 8 11 8 8 11.5 8 16.5c0 4 1.5 7 3 10.5 1.3 3 1.6 7 2.3 10.5.6 3 1.7 4.5 3.2 4.5 1.7 0 2.5-2 3.1-5l1-5c.3-1.4 1.4-2.4 3.4-2.4s3.1 1 3.4 2.4l1 5c.6 3 1.4 5 3.1 5 1.5 0 2.6-1.5 3.2-4.5.7-3.5 1-7.5 2.3-10.5 1.5-3.5 3-6.5 3-10.5C40 11.5 37 8 32 8c-3 0-5 1-8 2.5Z";

const Tooth = (p: SVGProps<SVGPathElement>) => <path d={TOOTH} {...p} />;

/** Accent elements use the "accent" class so they can be tinted blue or yellow by the parent. */
export function ServiceIcon({ name, className = "", strokeWidth = 1.6 }: { name: IconName; className?: string; strokeWidth?: number }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  let body: React.ReactNode;
  switch (name) {
    case "cleaning":
      body = (<><Tooth /><path d="M30 6l8-3M33 9l7-1" className="accent" /><circle cx="18" cy="18" r="1.4" className="accent" /><circle cx="28" cy="15" r="1" /></>);
      break;
    case "filling":
      body = (<><Tooth /><path d="M18 14c2 3 10 3 12 0-1 4-3 6-6 6s-5-2-6-6Z" className="accent" /></>);
      break;
    case "extraction":
      body = (<><g transform="translate(0 -3)"><Tooth /></g><path d="M24 44v-4M20 42l4 3 4-3" className="accent" /></>);
      break;
    case "xray":
      body = (<><rect x="5" y="5" width="38" height="38" rx="4" /><g transform="translate(12 12) scale(.5)"><Tooth className="accent" /></g><path d="M9 11h6M9 37h4" /></>);
      break;
    case "rootcanal":
      body = (<><Tooth /><path d="M20.5 34l1.5-14M27.5 34l-1.5-14" className="accent" /><path d="M20 19h8" className="accent" /></>);
      break;
    case "crown":
      body = (<><path d="M10 22l3-10 6 5 5-8 5 8 6-5 3 10" className="accent" /><path d="M10 22c0 6 3 9 4 15 .5 3 1.5 5 3 5 2 0 2.5-6 4-8 1-1 4-1 6 0 1.5 2 2 8 4 8 1.5 0 2.5-2 3-5 1-6 4-9 4-15" /></>);
      break;
    case "denture":
      body = (<><path d="M6 20c0-8 8-12 18-12s18 4 18 12" /><path d="M6 20h36M12 20v4a3 3 0 0 0 6 0v-4M18 20v4a3 3 0 0 0 6 0v-4M24 20v4a3 3 0 0 0 6 0v-4M30 20v4a3 3 0 0 0 6 0v-4" className="accent" /><path d="M6 32c0 5 8 8 18 8s18-3 18-8H6Z" /></>);
      break;
    case "rehab":
      body = (<><circle cx="24" cy="24" r="17" /><path d="M24 7v6M24 35v6M7 24h6M35 24h6" /><g transform="translate(14 14) scale(.42)"><Tooth className="accent" /></g></>);
      break;
    case "implant":
      body = (<><path d="M14 14c0-4 4-7 10-7s10 3 10 7c0 4-2 6-10 6s-10-2-10-6Z" /><path d="M20 20h8" /><path d="M21 22h6l-.6 4h-4.8zM21.6 27h4.8l-.6 4h-3.6zM22.2 32h3.6l-.6 4h-2.4zM23 37h2l-1 4z" className="accent" /></>);
      break;
    case "smile":
      body = (<><path d="M8 20c4 10 28 10 32 0" /><path d="M10 21c3 4 7 5 7 5M38 21c-3 4-7 5-7 5" /><path d="M14 23.5v3M20 25v3M24 25.3v3M28 25v3M34 23.5v3" className="accent" /><path d="M36 8l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" className="accent" /></>);
      break;
    case "whitening":
      body = (<><Tooth /><path d="M40 4l1 3 3 1-3 1-1 3-1-3-3-1 3-1zM7 30l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" className="accent" /><path d="M17 15c1-2 3-3 5-3" /></>);
      break;
    case "veneer":
      body = (<><Tooth /><path d="M12.5 13c3-2.5 7-1.5 11.5.5 4.5-2 8.5-3 11.5-.5" className="accent" /></>);
      break;
    case "cosmetic":
      body = (<><Tooth /><path d="M30 25l10-10M38 13l3 3" className="accent" /><circle cx="17" cy="16" r="1.5" /></>);
      break;
    case "braces":
      body = (<><path d="M4 22c6-6 34-6 40 0" /><rect x="9" y="17" width="5" height="5" rx="1" className="accent" /><rect x="17" y="15.5" width="5" height="5" rx="1" className="accent" /><rect x="26" y="15.5" width="5" height="5" rx="1" className="accent" /><rect x="34" y="17" width="5" height="5" rx="1" className="accent" /><path d="M8 26c5 6 27 6 32 0" /><path d="M12 22v5M19.5 20.5v6.5M28.5 20.5v6.5M36 22v5" /></>);
      break;
    case "surgery":
      body = (<><path d="M10 38l18-18 4 4-18 18H10z" /><path d="M28 20l8-12 4 4-12 8" className="accent" /></>);
      break;
    case "wisdom":
      body = (<><g transform="rotate(-18 24 24)"><Tooth /></g><path d="M37 34l5 5M42 34l-5 5" className="accent" /></>);
      break;
    case "gum":
      body = (<><Tooth /><path d="M6 26c6-3 9 2 18 0s12-3 18 0" className="accent" /></>);
      break;
    case "kids":
      body = (<><Tooth /><circle cx="19" cy="18" r="1.3" fill="currentColor" stroke="none" /><circle cx="29" cy="18" r="1.3" fill="currentColor" stroke="none" /><path d="M20 23c2 2 6 2 8 0" className="accent" /></>);
      break;
    case "emergency":
      body = (<><Tooth /><path d="M24 14v10M19 19h10" className="accent" /></>);
      break;
    case "shield":
      body = (<><path d="M24 5l16 6v11c0 10-7 17-16 21-9-4-16-11-16-21V11z" /><path d="M17 24l5 5 9-10" className="accent" /></>);
      break;
    case "painless":
      body = (<><path d="M24 41s-15-9-15-20a8 8 0 0 1 15-4 8 8 0 0 1 15 4c0 11-15 20-15 20Z" /><path d="M17 23h4l2-4 3 8 2-4h3" className="accent" /></>);
      break;
    case "hygiene":
      body = (<><path d="M24 6s12 13 12 22a12 12 0 0 1-24 0c0-9 12-22 12-22Z" /><path d="M18 29a6 6 0 0 0 6 6" className="accent" /><path d="M38 8l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z" className="accent" /></>);
      break;
    case "explain":
      body = (<><path d="M8 10h32v20H22l-8 7v-7H8z" /><path d="M15 18h18M15 23h11" className="accent" /></>);
      break;
    case "women":
      body = (<><circle cx="24" cy="18" r="10" /><path d="M24 28v14M18 36h12" className="accent" /></>);
      break;
    case "heart":
      body = (<><circle cx="18" cy="16" r="6" /><path d="M8 40c0-7 4-12 10-12s10 5 10 12" /><path d="M34 22s-6-3.5-6-7.5a3 3 0 0 1 6-1.5 3 3 0 0 1 6 1.5c0 4-6 7.5-6 7.5Z" className="accent" /></>);
      break;
  }
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" {...common}>
      {body}
    </svg>
  );
}
