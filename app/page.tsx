import { Hero } from "@/components/home/Hero";
import { TrustStrip } from "@/components/home/TrustStrip";
import { AboutDoctor } from "@/components/home/AboutDoctor";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { HygieneSection } from "@/components/home/HygieneSection";
import { WhyChoose } from "@/components/home/WhyChoose";
import { Testimonials } from "@/components/home/Testimonials";
import { AppointmentCTA } from "@/components/home/AppointmentCTA";
import { LocationSection } from "@/components/home/LocationSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <AboutDoctor />
      <ServicesPreview />
      <HygieneSection />
      <WhyChoose />
      <Testimonials />
      <AppointmentCTA />
      <LocationSection />
    </>
  );
}
