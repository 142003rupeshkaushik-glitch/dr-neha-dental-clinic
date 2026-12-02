import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { clinic, SITE_URL, hours } from "@/lib/site";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { Loader } from "@/components/layout/Loader";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { DentalCursor } from "@/components/layout/DentalCursor";
import { ToothCompanion } from "@/components/layout/ToothCompanion";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap", weight: ["500", "600", "700", "800"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Dental Clinic by Dr. Neha Deswal | Dentist in Najafgarh, New Delhi",
    template: "%s | Dental Clinic by Dr. Neha Deswal",
  },
  description:
    "Crafting Confident Smiles. Comfortable, personalised dental care in Najafgarh, New Delhi with Dr. Neha Deswal, Dental Surgeon & Aesthetic Consultant. Rated 5.0 on Google.",
  keywords: [
    "dentist in Najafgarh", "dental clinic Najafgarh", "dentist Jharoda Kalan", "Dr. Neha Deswal", "root canal Najafgarh",
    "dental implants New Delhi", "teeth whitening Najafgarh", "braces aligners Najafgarh", "kids dentist Najafgarh",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: clinic.name,
    title: "Dental Clinic by Dr. Neha Deswal — Crafting Confident Smiles",
    description: "Comfortable, personalised dental care in Najafgarh, New Delhi. Book your visit with Dr. Neha Deswal.",
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

const schema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: clinic.name,
  slogan: clinic.tagline,
  url: SITE_URL,
  telephone: "+91-92209-65829",
  image: `${SITE_URL}/opengraph-image`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Sainik Enclave, Part-1, Near CRPF Camp, Najafgarh–Bahadurgarh Road, Jharoda Kalan",
    addressLocality: "Najafgarh, New Delhi",
    addressRegion: "Delhi",
    postalCode: "110072",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: clinic.geo.lat, longitude: clinic.geo.lng },
  hasMap: clinic.mapsOpen,
  openingHoursSpecification: hours
    .filter((h) => h.open)
    .flatMap((h) => [
      { "@type": "OpeningHoursSpecification", dayOfWeek: h.day, opens: "09:00", closes: "14:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: h.day, opens: "16:00", closes: "19:30" },
    ]),
  amenityFeature: [{ "@type": "LocationFeatureSpecification", name: "On-site parking", value: true }],
  employee: { "@type": "Person", name: clinic.doctor, jobTitle: clinic.designation },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${manrope.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        {/* Skip the intro loader if it has already played this session (runs before paint). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem('intro-seen'))document.documentElement.classList.add('intro-seen')}catch(e){}`,
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </head>
      <body className="min-h-dvh bg-white font-sans text-black">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[200] -translate-y-24 rounded-full bg-black px-5 py-3 text-sm font-semibold text-white transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <Loader />
        <SmoothScroll />
        <DentalCursor />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <ToothCompanion />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
