# Dental Clinic by Dr. Neha Deswal — Website Concept

*Crafting Confident Smiles.* A premium, interactive, multi-page website concept built with
Next.js 16, React 19, TypeScript, Tailwind CSS v4, Framer Motion, React Three Fiber and Lenis.

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
```

Production preview:

```bash
npm run build
npm start
```

Requires Node 20+.

## Pages

| Route | Purpose |
|---|---|
| `/` | Storytelling homepage: 3D hero, trust strip, doctor intro, services bento, scroll-driven brushing animation, why choose us, testimonials (demo), CTA, location & timings |
| `/about` | Dr. Neha Deswal (verified details only), philosophy, patient journey, clinic photo slots. `/about#dr-neha` is the "Our Doctor" link |
| `/services` | All 19 services in 7 categories, sticky category index, Book / Learn more on every row |
| `/services/[slug]` | Reusable treatment template (intro, suitability, benefits, what to expect, FAQ + FAQ schema, related, CTA) for: dental-implants, root-canal-treatment, teeth-whitening, braces-and-aligners, smile-designing, wisdom-tooth-removal, general-dentistry |
| `/contact` | Quick call / WhatsApp / directions, appointment request form, hours, address, parking, interactive map |

## Signature features

- **Procedural 3D molar** (`lib/three/toothGeometry.ts`): a signed-distance-field tooth (four cusps, fissures, cervical neck, two roots) meshed at runtime with surface nets, so no model file is downloaded. It uses a clearcoat enamel material and offline studio lighting (no HDR download).
- **Scroll-scrubbed cleaning animation** (`components/three/BrushScene.tsx`): stains (shader-injected) are wiped away exactly where the brush passes. Foam builds up, then the tooth is polished and sparkles.
- **Dental-mirror cursor** (`components/layout/DentalCursor.tsx`): a reflective lens that subtly enhances what is beneath it, on an angled handle. It expands on links and CTAs. Fine pointers only. Disabled on touch devices and with reduced motion; the native cursor returns over form fields and the map.
- **Tooth companion** (`components/layout/ToothCompanion.tsx`): a single small 3D tooth that appears beside sections marked `data-companion`, shows a short oral-care tip, then collapses.
- **Performance**: 3D canvases mount only near the viewport and pause when off-screen. Three.js is code-split out of the initial bundle, and every page is statically prerendered.
- **Appointment form**: validation (Indian mobile numbers, past dates, Wednesdays closed, past time slots today in IST), then opens WhatsApp with a pre-filled **request**. It never claims an appointment is booked.

## Where to edit content

- `lib/site.ts` holds all confirmed clinic data: phone, WhatsApp, address, coordinates, hours and map URLs. Edit it here only.
- `lib/services.ts` holds service categories, homepage featured services and treatment page content.
- `app/globals.css` holds the design tokens (brand colours `#00AEEF / #FFF000 / #000 / #FFF`, fonts, easing).

## ⚠️ Placeholders and missing information (needed before launch)

1. **Live domain**: `SITE_URL` in `lib/site.ts` (used for canonical URLs, sitemap and schema).
2. **Verified Google review link**: `clinic.googleReviews` in `lib/site.ts` currently points to a Google Maps search.
3. **Real patient testimonials**: `components/home/Testimonials.tsx` shows clearly labelled DEMO cards. Replace them with approved reviews.
4. **Photograph of Dr. Neha Deswal**: `PortraitPlaceholder` is used on Home and About.
5. **Clinic photographs** (reception, treatment room, sterilisation area, equipment): `PhotoSlot` on About.
6. **Official logo file**: the current mark is a recreation of "tooth + stethoscope". Swap in the vector from the visiting card.
7. **Doctor qualifications / registration**: intentionally omitted on the About page until verified.
8. **Email address and social media handles**: not provided, so not shown.

Treatment-page medical copy is general, avoids guarantees and states that suitability is decided after a clinical
examination. It should still be reviewed and approved by Dr. Neha before launch.
