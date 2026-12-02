/**
 * Confirmed clinic information — single source of truth.
 * Do not change these values without written confirmation from the clinic.
 */
export const SITE_URL = "https://www.example-dental-clinic.in"; // PLACEHOLDER — replace with the live domain

export const clinic = {
  name: "Dental Clinic by Dr. Neha Deswal",
  shortName: "DENTAL CLINIC",
  shortBy: "By Dr. Neha",
  tagline: "Crafting Confident Smiles",
  doctor: "Dr. Neha Deswal",
  designation: "Dental Surgeon & Aesthetic Consultant",
  rating: "5.0",
  reviews: 142,
  phoneDisplay: "+91 92209 65829",
  phoneTel: "tel:+919220965829",
  whatsappNumber: "919220965829",
  address: {
    line1: "Sainik Enclave, Part-1",
    line2: "Near CRPF Camp, Najafgarh–Bahadurgarh Road",
    line3: "Jharoda Kalan, Najafgarh",
    city: "New Delhi",
    pin: "110072",
    region: "Delhi",
    country: "IN",
  },
  geo: { lat: 28.6373387, lng: 76.9616321 },
  mapEmbed: "https://maps.google.com/maps?q=28.6373387,76.9616321&z=17&output=embed",
  directions: "https://www.google.com/maps/dir/?api=1&destination=28.6373387,76.9616321",
  mapsOpen: "https://www.google.com/maps/search/?api=1&query=28.6373387,76.9616321",
  /** PLACEHOLDER — replace with the clinic's verified Google Business Profile review link */
  googleReviews: "https://www.google.com/maps/search/?api=1&query=Dental+Clinic+by+Dr.+Neha+Deswal+Najafgarh",
  notes: ["Appointments recommended", "On-site parking available"],
} as const;

export const fullAddress = `${clinic.address.line1}, ${clinic.address.line2}, ${clinic.address.line3}, ${clinic.address.city} – ${clinic.address.pin}`;

export type DayHours = { day: string; short: string; open: boolean; slots: string[] };

const regular = ["9:00 AM – 2:00 PM", "4:00 PM – 7:30 PM"];
export const hours: DayHours[] = [
  { day: "Monday", short: "Mon", open: true, slots: regular },
  { day: "Tuesday", short: "Tue", open: true, slots: regular },
  { day: "Wednesday", short: "Wed", open: false, slots: [] },
  { day: "Thursday", short: "Thu", open: true, slots: regular },
  { day: "Friday", short: "Fri", open: true, slots: regular },
  { day: "Saturday", short: "Sat", open: true, slots: regular },
  { day: "Sunday", short: "Sun", open: true, slots: regular },
];

export const DEFAULT_WA_MESSAGE =
  "Hello, I would like to book a dental appointment with Dr. Neha Deswal. Please share the available appointment slots.";

export function waLink(message: string = DEFAULT_WA_MESSAGE) {
  return `https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/about#dr-neha", label: "Our Doctor" },
  { href: "/contact", label: "Contact" },
] as const;

/** Appointment time options that fall inside the confirmed opening hours */
export const timeSlots = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM",
  "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM",
];
