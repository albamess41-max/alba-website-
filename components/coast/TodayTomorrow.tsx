"use client";
import { useEffect, useState } from "react";
import { DAY_NAME, DISHES, MEALS, WEEKLY_MENU, type DayMenu, type Locale } from "@/lib/content";
import { t } from "@/lib/i18n";
import { todayInKochi } from "@/lib/today";
import Image from "next/image";

/* Pier88's "Day lingers / Night unfolds" split, made useful: today's menu on
   the light half, tomorrow's on the dark half. Hover (or focus) a half and it
   opens up. Before the browser knows the date, the halves are simply labelled
   with day names — nothing claims to be "today" in the server HTML. */
type Half = { menu: DayMenu; label: string; script: string; note?: string };

export default function TodayTomorrow({ locale }: { locale: Locale }) {
  const d = t(locale);
  const c = d.coast;
  const [halves, setHalves] = useState<[Half, Half]>([
    { menu: WEEKLY_MENU[0], label: DAY_NAME.Monday[locale], script: c.todayScript },
    { menu: WEEKLY_MENU[1], label: DAY_NAME.Tuesday[locale], script: c.tomorrowScript },
  ]);
  const [open, setOpen] = useState<0 | 1 | null>(null);

  useEffect(() => {
    const { day, isSunday } = todayInKochi();
    const i = WEEKLY_MENU.findIndex((w) => w.day === day);
    if (isSunday) {
      setHalves([
        { menu: WEEKLY_MENU[0], label: c.today, script: c.noService, note: c.noService },
        { menu: WEEKLY_MENU[0], label: c.tomorrow, script: c.tomorrowScript },
      ]);
    } else {
      const next = i === WEEKLY_MENU.length - 1 ? 0 : i + 1; // Saturday → Monday
      setHalves([
        { menu: WEEKLY_MENU[i], label: c.today, script: c.todayScript },
        { menu: WEEKLY_MENU[next], label: next === 0 ? DAY_NAME.Monday[locale] : c.tomorrow, script: c.tomorrowScript },
      ]);
    }
  }, [locale, c]);

  return (
    <section className="flex min-h-[86svh] flex-col md:flex-row" onMouseLeave={() => setOpen(null)}>
      {halves.map((h, i) => {
        const dark = i === 1;
        const grow = open === null ? "md:flex-[1]" : open === i ? "md:flex-[1.55]" : "md:flex-[0.75]";
        return (
          <div key={i} tabIndex={0} onMouseEnter={() => setOpen(i as 0 | 1)} onFocus={() => setOpen(i as 0 | 1)}
            className={`group relative flex min-h-[70svh] flex-col justify-end overflow-hidden p-6 transition-[flex] duration-700 ease-(--ease-alba) sm:p-12 ${grow} ${dark ? "on-dark bg-canopy text-ivory" : "bg-[#F8EFDD]"}`}>
            <div className="pointer-events-none absolute right-[-12%] top-[-6%] w-[70%] max-w-[460px] opacity-90 transition-transform duration-[1.2s] ease-(--ease-alba) group-hover:rotate-12 group-hover:scale-105">
              <Image src={h.menu.photo} alt={d.home.plateAlt(DAY_NAME[h.menu.day][locale])} width={900} height={900} sizes="460px" className="h-auto w-full" />
            </div>
            <div className="relative">
              <p className={`text-[0.7rem] uppercase tracking-[0.3em] ${dark ? "text-ochre" : "text-terracotta-ink"}`}>{DAY_NAME[h.menu.day][locale]}</p>
              <h2 className={`mt-3 text-[clamp(3rem,7vw,6rem)] ${dark ? "text-ivory" : ""}`}>{h.label}<em>{h.script}</em></h2>
              {h.note && <p className="mt-3 text-sm opacity-75">{h.note}</p>}
              <dl className="mt-8 grid max-w-md gap-3 text-[0.95rem]">
                {MEALS.map((m) => (
                  <div key={m} className={`grid grid-cols-[96px_1fr] gap-3 border-t pt-3 ${dark ? "border-ivory/15" : "border-canopy/12"}`}>
                    <dt className={`text-[0.7rem] font-semibold uppercase tracking-[0.16em] ${dark ? "text-ivory/60" : "text-ink-soft"}`}>{d.times[m]}</dt>
                    <dd>{h.menu.meals[m].map((id) => DISHES[id][locale]).join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        );
      })}
    </section>
  );
}
