"use client";
import { useReduce } from "@/lib/useReduce";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { DAY_NAME, DISHES, MEALS, MEAL_NAME, WEEKLY_MENU, leadArt, localePath, type DayMenu, type Locale, type Meal } from "@/lib/content";
import { t } from "@/lib/i18n";
import { todayInKochi } from "@/lib/today";
import DishArt from "./DishArt";
import { ArrowIcon, EveningIcon, MiddayIcon, MorningIcon } from "./icons";
import Rings from "./Rings";

const TIME_ICON: Record<Meal, typeof MorningIcon> = { Breakfast: MorningIcon, Lunch: MiddayIcon, Dinner: EveningIcon };
const ANCHOR: Record<Meal, string> = { Breakfast: "#morning", Lunch: "#midday", Dinner: "#evening" };

type State = { menu: DayMenu; mode: "week" | "today" | "sunday"; date?: string };

/* Today's breakfast, lunch and dinner — "today" in Kochi time. The server
   renders Monday without claiming it's today; the browser then swaps in the
   real day, so the HTML is always truthful and the visitor sees today. */
export default function TodayAtAlba({ locale }: { locale: Locale }) {
  const d = t(locale);
  const reduce = useReduce();
  const [s, setS] = useState<State>({ menu: WEEKLY_MENU[0], mode: "week" });

  useEffect(() => {
    const { menu, isSunday, date } = todayInKochi();
    const fmt = new Intl.DateTimeFormat(locale === "ml" ? "ml-IN" : "en-IN", { day: "numeric", month: "long" });
    setS({ menu, mode: isSunday ? "sunday" : "today", date: fmt.format(date) });
  }, [locale]);

  const eyebrow = s.mode === "sunday" ? d.today.sundayEyebrow : s.mode === "today" ? d.today.eyebrow : d.today.title;
  const dayLabel = DAY_NAME[s.menu.day][locale];

  return (
    <section aria-labelledby="today-title" className="relative overflow-hidden border-y border-canopy/10 bg-paper py-16 sm:py-20">
      <Rings className="pointer-events-none absolute -left-40 top-1/2 w-[520px] max-w-none -translate-y-1/2 text-terracotta/20" />
      <div className="wrap relative grid gap-10 lg:grid-cols-[300px_1fr] lg:items-center lg:gap-16">
        <div data-reveal>
          <p className="eyebrow flex items-center gap-2.5">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              {s.mode === "today" && !reduce && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-terracotta opacity-60" />}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-terracotta" />
            </span>
            {eyebrow}
          </p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={s.menu.day + s.mode} initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -6 }} transition={{ duration: 0.4 }}>
              <h2 id="today-title" className="mt-4 text-5xl sm:text-6xl">{dayLabel}</h2>
              {s.mode === "sunday" && <p className="mt-3 text-ink-soft">{d.today.sundayNote}</p>}
              {s.date && s.mode === "today" && <p className="mt-2 text-lg text-ink-soft">{s.date}</p>}
            </motion.div>
          </AnimatePresence>
          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
            <Link href={localePath(locale, "/menu")} className="link-arrow">{d.today.fullWeek}</Link>
            <Link href={localePath(locale, "/menu") + "#share"} className="link-arrow">{d.today.share}</Link>
          </div>
        </div>

        <ol className="grid gap-px overflow-hidden rounded-[28px] border border-canopy/12 bg-canopy/12 sm:grid-cols-3">
          {MEALS.map((m, i) => {
            const Icon = TIME_ICON[m];
            const ids = s.menu.meals[m];
            return (
              <li key={m} data-reveal style={{ ["--d" as string]: i }} className="group relative bg-ivory">
                <a href={ANCHOR[m]} className="flex h-full flex-col p-6 transition-colors hover:bg-white/70 sm:p-7">
                  <span className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-terracotta"><Icon width={22} height={22} /><span className="eyebrow">{d.times[m]}</span></span>
                    <ArrowIcon className="rotate-90 text-canopy/30 transition group-hover:translate-y-0.5 group-hover:text-terracotta" />
                  </span>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span key={s.menu.day} className="mt-5 flex flex-1 flex-col"
                      initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.45, delay: reduce ? 0 : 0.08 * i, ease: [0.22, 0.8, 0.24, 1] }}>
                      <DishArt art={leadArt(ids)} accent="#C87552" className="h-16 w-16 text-canopy transition-transform duration-500 ease-(--ease-alba) group-hover:-rotate-6 group-hover:scale-105" />
                      <span className="mt-4 text-sm font-semibold text-ink-soft">{MEAL_NAME[m][locale]}</span>
                      <span className="mt-1 font-serif text-xl leading-snug text-canopy">{ids.map((id) => DISHES[id][locale]).join(", ")}</span>
                      {locale === "ml" && <span className="alt-name" lang="en-IN">{ids.map((id) => DISHES[id].en).join(" · ")}</span>}
                    </motion.span>
                  </AnimatePresence>
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
