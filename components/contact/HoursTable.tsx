"use client";

import { useEffect, useState } from "react";
import { hours } from "@/lib/site";

/** Opening hours with today's row highlighted (client-side, Asia/Kolkata time). */
export function HoursTable({ dark = false }: { dark?: boolean }) {
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => {
    try {
      setToday(new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone: "Asia/Kolkata" }).format(new Date()));
    } catch {
      setToday(null);
    }
  }, []);

  return (
    <table className="w-full text-[15px]">
      <caption className="sr-only">Clinic opening hours</caption>
      <tbody>
        {hours.map((h) => {
          const isToday = today === h.day;
          return (
            <tr
              key={h.day}
              className={`border-b ${dark ? "border-white/10" : "border-black/10"} ${isToday ? (dark ? "bg-white/5" : "bg-brand-50") : ""}`}
            >
              <th scope="row" className="py-3 pl-3 text-left font-semibold">
                <span className="flex items-center gap-2">
                  {h.day}
                  {isToday && <span className="rounded-full bg-black px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">Today</span>}
                </span>
              </th>
              <td className={`py-3 pr-3 text-right tabular-nums ${dark ? "text-white/80" : "text-black/70"}`}>
                {h.open ? (
                  <span className="flex flex-col items-end gap-0.5 sm:flex-row sm:justify-end sm:gap-3">
                    {h.slots.map((s, i) => (
                      <span key={s} className="whitespace-nowrap">
                        {s}
                        {i === 0 && <span className="ml-3 hidden opacity-40 sm:inline">|</span>}
                      </span>
                    ))}
                  </span>
                ) : (
                  <span className="rounded-full bg-sun px-2.5 py-1 text-[12px] font-bold text-black">CLOSED</span>
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
