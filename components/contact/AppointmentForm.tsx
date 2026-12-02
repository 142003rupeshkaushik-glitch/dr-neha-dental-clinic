"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { allServices } from "@/lib/services";
import { clinic, timeSlots, waLink } from "@/lib/site";
import { ArrowUpRight, Check, WhatsApp, Phone } from "@/components/ui/Icons";

type Fields = { name: string; phone: string; email: string; service: string; date: string; time: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", phone: "", email: "", service: "", date: "", time: "", message: "" };
const serviceOptions = ["General consultation / check-up", ...allServices.map((s) => s.name), "Not sure — need advice"];

/** Today's date (YYYY-MM-DD) and minutes-since-midnight in India Standard Time. */
function nowIST() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "00";
  return { date: `${get("year")}-${get("month")}-${get("day")}`, minutes: (+get("hour") % 24) * 60 + +get("minute") };
}

function slotMinutes(slot: string) {
  const m = slot.match(/(\d+):(\d+)\s*(AM|PM)/);
  if (!m) return 0;
  let h = +m[1] % 12;
  if (m[3] === "PM") h += 12;
  return h * 60 + +m[2];
}

export function normalisePhone(raw: string) {
  const trimmed = raw.trim();
  const digits = trimmed.replace(/\D/g, "");
  // Indian numbers: allow +91 / 91 / 0 prefixes
  let local = digits;
  if (local.length === 12 && local.startsWith("91")) local = local.slice(2);
  else if (local.length === 11 && local.startsWith("0")) local = local.slice(1);
  if (/^[6-9]\d{9}$/.test(local)) return { ok: true, value: `+91 ${local.slice(0, 5)} ${local.slice(5)}` };
  // International numbers written with a leading +
  if (trimmed.startsWith("+") && !digits.startsWith("91") && digits.length >= 8 && digits.length <= 15) return { ok: true, value: `+${digits}` };
  return { ok: false, value: trimmed };
}

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter the patient's full name.";
  if (!f.phone.trim()) e.phone = "Please enter a phone number so the clinic can confirm.";
  else if (!normalisePhone(f.phone).ok) e.phone = "Please enter a valid 10-digit mobile number (e.g. 98765 43210).";
  if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "This email address doesn't look right.";
  if (!f.service) e.service = "Please choose a service.";
  if (!f.date) e.date = "Please choose a preferred date.";
  else {
    const { date: today, minutes } = nowIST();
    if (f.date < today) e.date = "Please choose today or a future date.";
    else {
      const day = new Date(`${f.date}T12:00:00`).getDay();
      if (day === 3) e.date = "The clinic is closed on Wednesdays. Please choose another day.";
    }
    if (!e.date && f.date === today && f.time && f.time !== "Any time" && slotMinutes(f.time) <= minutes)
      e.time = "That time has already passed today. Please pick a later slot.";
  }
  if (!f.time) e.time = "Please choose a preferred time.";
  return e;
}

function formatDate(iso: string) {
  try {
    return new Date(`${iso}T12:00:00`).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  } catch {
    return iso;
  }
}

export function buildMessage(f: Fields) {
  const lines = [
    "Hello, I would like to REQUEST a dental appointment with Dr. Neha Deswal.",
    "",
    `• Patient name: ${f.name.trim()}`,
    `• Phone: ${normalisePhone(f.phone).value}`,
    f.email.trim() ? `• Email: ${f.email.trim()}` : null,
    `• Service: ${f.service}`,
    `• Preferred date: ${formatDate(f.date)}`,
    `• Preferred time: ${f.time}`,
    f.message.trim() ? `• Message: ${f.message.trim()}` : null,
    "",
    "Please let me know if this slot is available. Thank you.",
  ];
  return lines.filter((l) => l !== null).join("\n");
}

export function AppointmentForm() {
  const params = useSearchParams();
  const [f, setF] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const [popupBlocked, setPopupBlocked] = useState(false);
  const [minDate, setMinDate] = useState("");
  const uid = useId();

  useEffect(() => {
    setMinDate(nowIST().date);
    const s = params.get("service");
    if (s) {
      const match = serviceOptions.find((o) => o.toLowerCase() === s.toLowerCase());
      setF((prev) => ({ ...prev, service: match ?? prev.service }));
    }
  }, [params]);

  const set = (k: keyof Fields) => (v: string) => {
    const next = { ...f, [k]: v };
    setF(next);
    if (touched[k] || errors[k]) setErrors(validate(next));
  };
  const blur = (k: keyof Fields) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validate(f));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(f);
    setErrors(errs);
    setTouched({ name: true, phone: true, email: true, service: true, date: true, time: true });
    const first = Object.keys(errs)[0];
    if (first) {
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    const url = waLink(buildMessage(f));
    const win = window.open(url, "_blank", "noopener,noreferrer");
    setPopupBlocked(!win);
    setSentUrl(url);
  };

  const errCount = useMemo(() => Object.keys(errors).length, [errors]);

  return (
    <div className="relative overflow-hidden rounded-[32px] border border-black/10 bg-white p-6 shadow-[var(--shadow-soft)] sm:p-10">
      <AnimatePresence mode="wait">
        {sentUrl ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="py-6 text-center"
            role="status"
            aria-live="polite"
          >
            <motion.span
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
              className="relative mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-brand"
            >
              <Check className="h-11 w-11" />
              <span className="absolute -right-1 top-1 h-5 w-5 rounded-full bg-sun ring-2 ring-black" />
            </motion.span>
            <h3 className="mt-8 font-display text-3xl font-extrabold tracking-tight">Your request is ready to send</h3>
            <p className="mx-auto mt-4 max-w-md text-[16px] leading-relaxed text-black/70">
              {popupBlocked
                ? "Tap the button below to open WhatsApp with your appointment request pre-filled."
                : "We've opened WhatsApp with your appointment request pre-filled. Press send in WhatsApp to share it with the clinic."}
            </p>
            <p className="mx-auto mt-4 max-w-md rounded-2xl bg-brand-50 px-5 py-4 text-[14px] leading-relaxed">
              <strong>Please note:</strong> this is an appointment <strong>request</strong>, not a confirmed booking. The clinic will reply to confirm availability.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-14 items-center gap-2 rounded-full bg-black px-7 font-display text-[13px] font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-brand hover:text-black">
                <WhatsApp className="h-5 w-5" /> {popupBlocked ? "Open WhatsApp" : "Open WhatsApp again"}
              </a>
              <button type="button" onClick={() => setSentUrl(null)} className="inline-flex h-14 items-center rounded-full border border-black/15 px-7 text-[14px] font-semibold transition-colors hover:border-black">
                Edit request
              </button>
            </div>
            <p className="mt-6 text-[13px] text-black/60">
              Prefer to talk? Call <a className="font-semibold underline" href={clinic.phoneTel}>{clinic.phoneDisplay}</a>
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            aria-describedby={`${uid}-note`}
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">Request an appointment</h3>
                <p id={`${uid}-note`} className="mt-2 max-w-md text-[14px] leading-relaxed text-black/60">
                  Share your preferred slot and the clinic will confirm availability with you on WhatsApp or by phone. Fields marked * are required.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-sun px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em]">
                Request · not a confirmed booking
              </span>
            </div>

            {errCount > 0 && Object.values(touched).some(Boolean) && (
              <p role="alert" className="mt-6 rounded-xl border border-black bg-black px-4 py-3 text-[14px] font-medium text-white">
                Please check {errCount === 1 ? "1 field" : `${errCount} fields`} below.
              </p>
            )}

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <Field id={`${uid}-name`} label="Patient name" required error={touched.name ? errors.name : undefined}>
                <input id={`${uid}-name`} type="text" autoComplete="name" value={f.name} onChange={(e) => set("name")(e.target.value)} onBlur={blur("name")} placeholder="Full name" className={inputCls(!!(touched.name && errors.name))} aria-invalid={!!(touched.name && errors.name)} aria-describedby={errors.name ? `${uid}-name-err` : undefined} />
              </Field>
              <Field id={`${uid}-phone`} label="Phone number" required error={touched.phone ? errors.phone : undefined}>
                <input id={`${uid}-phone`} type="tel" inputMode="tel" autoComplete="tel" value={f.phone} onChange={(e) => set("phone")(e.target.value)} onBlur={blur("phone")} placeholder="+91 98765 43210" className={inputCls(!!(touched.phone && errors.phone))} aria-invalid={!!(touched.phone && errors.phone)} aria-describedby={errors.phone ? `${uid}-phone-err` : undefined} />
              </Field>
              <Field id={`${uid}-email`} label="Email" hint="Optional" error={touched.email ? errors.email : undefined}>
                <input id={`${uid}-email`} type="email" autoComplete="email" value={f.email} onChange={(e) => set("email")(e.target.value)} onBlur={blur("email")} placeholder="you@example.com" className={inputCls(!!(touched.email && errors.email))} aria-invalid={!!(touched.email && errors.email)} aria-describedby={errors.email ? `${uid}-email-err` : undefined} />
              </Field>
              <Field id={`${uid}-service`} label="Dental service" required error={touched.service ? errors.service : undefined}>
                <select id={`${uid}-service`} value={f.service} onChange={(e) => set("service")(e.target.value)} onBlur={blur("service")} className={inputCls(!!(touched.service && errors.service)) + " appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22black%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:18px] bg-[right_16px_center] bg-no-repeat pr-12"} aria-invalid={!!(touched.service && errors.service)} aria-describedby={errors.service ? `${uid}-service-err` : undefined}>
                  <option value="" disabled>Select a service</option>
                  {serviceOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </Field>
              <Field id={`${uid}-date`} label="Preferred date" required hint="Closed Wednesdays" error={touched.date ? errors.date : undefined}>
                <input id={`${uid}-date`} type="date" min={minDate || undefined} value={f.date} onChange={(e) => set("date")(e.target.value)} onBlur={blur("date")} className={inputCls(!!(touched.date && errors.date))} aria-invalid={!!(touched.date && errors.date)} aria-describedby={errors.date ? `${uid}-date-err` : undefined} />
              </Field>
              <Field id={`${uid}-time`} label="Preferred time" required error={touched.time ? errors.time : undefined}>
                <select id={`${uid}-time`} value={f.time} onChange={(e) => set("time")(e.target.value)} onBlur={blur("time")} className={inputCls(!!(touched.time && errors.time)) + " appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22black%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:18px] bg-[right_16px_center] bg-no-repeat pr-12"} aria-invalid={!!(touched.time && errors.time)} aria-describedby={errors.time ? `${uid}-time-err` : undefined}>
                  <option value="" disabled>Select a time</option>
                  <optgroup label="Morning · 9:00 AM – 2:00 PM">
                    {timeSlots.filter((t) => slotMinutes(t) < 14 * 60).map((t) => <option key={t} value={t}>{t}</option>)}
                  </optgroup>
                  <optgroup label="Evening · 4:00 PM – 7:30 PM">
                    {timeSlots.filter((t) => slotMinutes(t) >= 16 * 60).map((t) => <option key={t} value={t}>{t}</option>)}
                  </optgroup>
                  <option value="Any time">Any time that suits the clinic</option>
                </select>
              </Field>
              <Field id={`${uid}-message`} label="Additional message" hint="Optional" className="sm:col-span-2">
                <textarea id={`${uid}-message`} rows={4} value={f.message} onChange={(e) => set("message")(e.target.value)} placeholder="Tell us briefly about your concern, e.g. pain, sensitivity, or what you'd like to improve." className={inputCls(false) + " h-auto resize-none py-4"} maxLength={600} />
              </Field>
            </div>

            <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                data-cursor="cta"
                className="group inline-flex h-16 items-center justify-center gap-3 rounded-full bg-brand px-9 font-display text-[14px] font-bold uppercase tracking-[0.1em] text-black transition-colors duration-300 hover:bg-black hover:text-white"
              >
                Request Appointment
                <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>
              <p className="flex items-center gap-2 text-[13px] text-black/60">
                <WhatsApp className="h-4 w-4" /> Opens WhatsApp with your details pre-filled
              </p>
            </div>
            <p className="mt-6 flex items-center gap-2 border-t border-black/10 pt-5 text-[13px] text-black/60">
              <Phone className="h-4 w-4" /> For urgent dental pain, please call
              <a href={clinic.phoneTel} className="font-semibold text-black underline">{clinic.phoneDisplay}</a>
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

const inputCls = (err: boolean) =>
  `h-14 w-full rounded-2xl border bg-white px-5 text-[16px] text-black outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-black/35 focus:border-brand focus:shadow-[0_0_0_4px_rgba(0,174,239,0.18)] ${err ? "border-black shadow-[0_0_0_3px_rgba(255,240,0,0.9)]" : "border-black/15 hover:border-black/30"}`;

function Field({ id, label, required, hint, error, children, className = "" }: { id: string; label: string; required?: boolean; hint?: string; error?: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 flex items-center justify-between text-[14px] font-semibold">
        <span>{label}{required && <span aria-hidden="true" className="text-brand"> *</span>}</span>
        {hint && <span className="text-[12px] font-normal text-black/60">{hint}</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-err`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-2 flex items-start gap-2 text-[13px] font-medium text-black"
          >
            <span aria-hidden="true" className="mt-1 h-2 w-2 shrink-0 rounded-full bg-black ring-2 ring-sun" />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
