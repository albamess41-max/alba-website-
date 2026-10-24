"use client";
import { useReduce } from "@/lib/useReduce";
import Image from "next/image";
import { motion } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { DAY_NAME, DISHES, MEALS, MEAL_NAME, WEEKLY_MENU, type Day, type Locale, plateAlt } from "@/lib/content";
import { t } from "@/lib/i18n";
import { todayInKochi } from "@/lib/today";

export default function MenuExplorer({ locale }: { locale: Locale }) {
  const d = t(locale);
  const [active, setActive] = useState<Day>("Monday");
  const [today, setToday] = useState<Day | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduce = useReduce();

  // Open on today's menu (after hydration, so server and client HTML match).
  useEffect(() => {
    const { day, isSunday } = todayInKochi();
    if (!isSunday) { setToday(day); setActive(day); }
  }, []);

  // Keep the selected day visible in the horizontally scrolling mobile row.
  useEffect(() => {
    const i = WEEKLY_MENU.findIndex((w) => w.day === active);
    const tab = tabs.current[i], row = tab?.parentElement;
    if (tab && row && row.scrollWidth > row.clientWidth) {
      row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
    }
  }, [active, reduce]);

  const onKey = (e: KeyboardEvent, i: number) => {
    const n = WEEKLY_MENU.length;
    const to = e.key === "ArrowRight" || e.key === "ArrowDown" ? (i + 1) % n : e.key === "ArrowLeft" || e.key === "ArrowUp" ? (i - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
    if (to < 0) return;
    e.preventDefault();
    setActive(WEEKLY_MENU[to].day);
    tabs.current[to]?.focus();
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[240px_1fr] lg:gap-16">
      <div role="tablist" aria-label={d.menu.dayLabel}
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-l lg:border-canopy/15 lg:p-0">
        {WEEKLY_MENU.map((w, i) => {
          const on = w.day === active;
          return (
            <button key={w.day} ref={(el) => { tabs.current[i] = el; }} id={`tab-${w.day}`} role="tab" type="button"
              aria-selected={on} aria-controls={`panel-${w.day}`} tabIndex={on ? 0 : -1}
              onClick={() => setActive(w.day)} onKeyDown={(e) => onKey(e, i)}
              className={`relative flex min-h-11 shrink-0 items-center gap-3 rounded-full border px-5 py-2.5 text-left transition-colors lg:-ml-px lg:rounded-none lg:border-0 lg:border-l-2 lg:px-6 lg:py-3.5
                ${on ? "border-canopy bg-canopy text-ivory lg:border-terracotta lg:bg-transparent lg:text-canopy" : "border-canopy/20 text-ink-soft hover:text-canopy lg:border-transparent"}`}>
              <span className="font-serif text-lg lg:text-2xl">{DAY_NAME[w.day][locale]}</span>
              {today === w.day && <span className={`text-[0.72rem] font-semibold uppercase tracking-[0.2em] ${on ? "text-ochre lg:text-terracotta-ink" : "text-terracotta-ink"}`}>{d.menu.today}</span>}
            </button>
          );
        })}
      </div>

      <div>
        {WEEKLY_MENU.map((w) => {
          const panel = (
            <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,300px)]">
              <div>
                <h2 className="text-4xl sm:text-5xl">{DAY_NAME[w.day][locale]}</h2>
                <dl className="mt-8 divide-y divide-canopy/12 border-y border-canopy/12">
                  {MEALS.map((m) => (
                    <div key={m} className="relative py-6 pl-[72px] sm:pl-[80px]">
                      {/* the plate sits inside <dt> (a <dl> row may only hold dt/dd), placed in the left gutter */}
                      <dt className="eyebrow">
                        <Image src={w.plates[m]} alt={plateAlt(w.day, m, locale)} width={900} height={900} sizes="80px" className="absolute left-0 top-6 h-14 w-14 drop-shadow-[0_6px_8px_rgba(16,41,31,.2)] sm:h-16 sm:w-16" />
                        {MEAL_NAME[m][locale]}
                      </dt>
                        <dd className="mt-2 font-serif text-[1.3rem] leading-snug text-ink sm:text-[1.45rem]">
                          {w.meals[m].map((id, k) => (
                            <span key={id}>{k > 0 && <span className="mx-2 text-terracotta/70" aria-hidden="true">·</span>}{k > 0 && <span className="sr-only">, </span>}{DISHES[id][locale]}</span>
                          ))}
                          {/* on the Malayalam site, the English names softly underneath; the English site stays English-only */}
                          {locale === "ml" && <span className="alt-name" lang="en-IN">{w.meals[m].map((id) => DISHES[id].en).join(" · ")}</span>}
                        </dd>
                    </div>
                  ))}
                </dl>
              </div>
              <figure className="relative mx-auto w-full max-w-[300px]">
                <div className="absolute -inset-5 rounded-full border border-canopy/10" aria-hidden="true" />
                <Image src={w.photo} alt={d.home.plateAlt(DAY_NAME[w.day][locale])} width={900} height={900}
                  className="relative h-auto w-full drop-shadow-[0_24px_30px_rgba(41,44,38,.22)]" sizes="300px" />
              </figure>
            </div>
          );
          return w.day === active ? (
            <motion.div key={w.day} id={`panel-${w.day}`} role="tabpanel" aria-labelledby={`tab-${w.day}`}
              initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: [0.22, 0.8, 0.24, 1] }}>
              {panel}
            </motion.div>
          ) : (
            // Inactive days stay in the HTML so search and answer engines can read the whole week.
            <div key={w.day} id={`panel-${w.day}`} role="tabpanel" aria-labelledby={`tab-${w.day}`} hidden>{panel}</div>
          );
        })}
      </div>
    </div>
  );
}
