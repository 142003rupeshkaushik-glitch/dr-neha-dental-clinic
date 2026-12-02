import { Button } from "@/components/ui/Button";
import { TOOTH } from "@/components/ui/ServiceIcon";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center pt-32">
      <div className="container-x text-center">
        <svg viewBox="0 0 48 48" className="mx-auto h-24 w-24 animate-[float_6s_ease-in-out_infinite] text-brand" aria-hidden="true">
          <path d={TOOTH} fill="none" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="36" cy="10" r="2.4" fill="#FFF000" stroke="#000" strokeWidth=".6" />
        </svg>
        <p className="mt-8 font-display text-sm font-bold uppercase tracking-[0.3em] text-black/60">Error 404</p>
        <h1 className="display-lg mt-4">This page seems to be missing a tooth.</h1>
        <p className="mx-auto mt-6 max-w-md text-[17px] text-black/65">The page you’re looking for doesn’t exist. Let’s get you back to a healthy smile.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/contact#book" variant="outline">Book a visit</Button>
        </div>
      </div>
    </section>
  );
}
