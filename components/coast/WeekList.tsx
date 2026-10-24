"use client";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { DAY_NAME, DISHES, MEALS, WEEKLY_MENU, type Day, type Locale } from "@/lib/content";
import { t } from "@/lib/i18n";
import { todayInKochi } from "@/lib/today";
import { useReduce } from "@/lib/useReduce";

/* Pier88's event calendar → the week at a glance: day names as a quiet list;
   hover, focus or tap a day and its polaroid and menu appear alongside. */
export default function WeekList({ locale }: { locale: Locale }) {
  const d = t(locale);
  const c = d.coast;
  const reduce = useReduce();
  const [active, setActive] = useState<Day>("Monday");
  useEffect(() => { const { day, isSunday } = todayInKochi(); if (!isSunday) setActive(day); }, []);
  const w = WEEKLY_MENU.find((x) => x.day === active)!;

  return (
    <section aria-labelledby="list-title" className="py-24 sm:py-32">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_auto_minmax(280px,360px)] lg:gap-16">
        <div>
          <p className="text-[0.7rem] uppercase tracking-[0.3em] text-ink-soft">{c.listEyebrow}</p>
          <h2 id="list-title" className="mt-5 text-[clamp(2.4rem,4.6vw,4rem)]">{c.listTitle[0]}<em>{c.listTitle[1]}</em></h2>
          <p className="mt-8 max-w-sm text-[0.95rem] leading-relaxed text-ink-soft">{c.listLead}</p>
        </div>

        <ul className="lg:text-right">
          {WEEKLY_MENU.map((x) => {
            const on = x.day === active;
            return (
              <li key={x.day}>
                <button type="button" onMouseEnter={() => setActive(x.day)} onFocus={() => setActive(x.day)} onClick={() => setActive(x.day)} aria-pressed={on}
                  className={`caps py-1.5 text-[1.5rem] transition-colors duration-300 sm:text-[1.9rem] ${on ? "text-canopy" : "text-canopy/60 hover:text-canopy/90"}`}>
                  {DAY_NAME[x.day][locale]}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.figure key={active} className="polaroid relative"
              initial={reduce ? false : { opacity: 0, rotate: -6, y: 20 }} animate={{ opacity: 1, rotate: 2, y: 0 }} exit={reduce ? undefined : { opacity: 0, rotate: 6, y: -10 }}
              transition={{ duration: 0.45, ease: [0.22, 0.8, 0.24, 1] }}>
              <div className="relative aspect-square overflow-hidden bg-paper">
                <Image src={w.photo} alt={d.home.plateAlt(DAY_NAME[w.day][locale])} fill sizes="360px" className="scale-[.92] object-contain" />
              </div>
              <figcaption className="mt-4 space-y-1.5 text-[0.8rem] leading-snug text-ink">
                {MEALS.map((m) => (
                  <p key={m}><span className="mr-2 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-terracotta-ink">{d.times[m]}</span>{w.meals[m].map((id) => DISHES[id][locale]).join(", ")}</p>
                ))}
              </figcaption>
              <p className="script absolute bottom-3 right-4 text-2xl text-terracotta-ink">{DAY_NAME[w.day][locale]}</p>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
