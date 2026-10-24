"use client";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { DAY_NAME, DISHES, MEALS, MEAL_NAME, WEEKLY_MENU, type Day, type Locale, type Meal } from "@/lib/content";
import { HEALTHY, HEALTHY_MEALS, HEALTHY_TEXT } from "@/lib/healthy";
import { t } from "@/lib/i18n";
import { mealNow, todayInKochi, type DayPart } from "@/lib/today";
import { useReduce } from "@/lib/useReduce";

/* The opening scene, shot from directly above: a plate on banana leaves on a
   teak table, the brand line engraved in a ring around it.

   It follows the real time of day in Kochi. In the morning the plate is today's
   breakfast in soft gold light; at midday, today's lunch; in the evening,
   today's dinner in warm low light. Tabs let the visitor look at the rest of
   today. The server renders a neutral version (no time claims); the browser
   swaps in the real day and hour after loading. */

// Light over the table for each part of the day.
const LIGHT: Record<DayPart, string> = {
  // low golden sun streaming in from the upper left
  morning: "radial-gradient(ellipse 75% 70% at 12% 8%, rgba(255,205,120,.55), rgba(255,190,100,.18) 45%, transparent 70%), linear-gradient(160deg, rgba(255,215,150,.22), transparent 55%)",
  // high, clean, even daylight
  midday: "radial-gradient(ellipse 80% 70% at 50% 18%, rgba(255,252,240,.30), transparent 65%), linear-gradient(180deg, rgba(255,255,250,.10), transparent 60%)",
  // the sun gone low on the right; the room drops into amber and shade
  evening: "radial-gradient(ellipse 60% 55% at 92% 20%, rgba(232,120,50,.45), rgba(200,90,40,.12) 45%, transparent 70%), linear-gradient(180deg, rgba(30,12,4,.24), rgba(6,14,10,.38))",
};

// The table is re-graded for each part of the day with a flat colour wash
// (a CSS filter on a full-screen moving photo is too costly while scrolling).
const GRADE: Record<DayPart, string> = {
  morning: "rgba(255,196,110,.16)",
  midday: "rgba(255,250,235,.10)",
  evening: "rgba(18,8,2,.26)",
};

type State = { day: Day; meal: Meal; part: DayPart | null; isSunday: boolean };

export default function HeroTable({ locale, ring, scrollLabel, title }: { locale: Locale; ring: string; scrollLabel: string; title: string }) {
  const d = t(locale);
  const c = d.coast;
  const latin = locale === "en";
  const ref = useRef<HTMLElement>(null);
  const reduce = useReduce();
  // neutral first render: Monday lunch, no "now", no greeting
  const [s, setS] = useState<State>({ day: "Monday", meal: "Lunch", part: null, isSunday: false });
  const [nowMeal, setNowMeal] = useState<Meal | null>(null);
  // the two lines, equal weight: the Kerala menu or Healthy Meals on the table
  const [line, setLine] = useState<"kerala" | "healthy">("kerala");

  useEffect(() => {
    const sync = () => {
      const { day, isSunday } = todayInKochi();
      const { part, meal } = mealNow();
      // Sunday: no service — show tomorrow's (Monday's) breakfast.
      const m = isSunday ? "Breakfast" : meal;
      setNowMeal(isSunday ? null : meal);
      setS((prev) => (prev.part === null || prev.day !== day ? { day, meal: m, part, isSunday } : { ...prev, part, isSunday }));
    };
    sync();
    const id = setInterval(sync, 60_000); // keep up if the tab stays open across a meal change
    return () => clearInterval(id);
  }, []);

  const menu = WEEKLY_MENU.find((w) => w.day === s.day)!;
  const healthy = HEALTHY_MEALS.find((h) => h.meal === s.meal)!;
  const dishes = line === "healthy" ? `${healthy.name[locale]} — ${healthy.line[locale]}` : menu.meals[s.meal].map((id) => DISHES[id][locale]).join(", ");
  const plateSrc = line === "healthy" ? healthy.plate : menu.plates[s.meal];
  const part = s.part ?? "midday";

  const { scrollYProgress: raw } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const p = raw;
  const plateTurn = useTransform(p, [0, 1], [0, 70]);
  const ringTurn = useTransform(p, [0, 1], [0, -110]);
  const lift = useTransform(p, [0, 1], [0, -90]);
  const shrink = useTransform(p, [0, 1], [1, 0.86]);
  const tableY = useTransform(p, [0, 1], ["0%", "12%"]);
  const fade = useTransform(p, [0, 0.6], [1, 0]);

  // Latin capitals are spread evenly round the whole circle. Malayalam keeps its natural
  // spacing — stretching letter-spacing would break its conjuncts.
  const ringText = latin ? `${ring} · ${ring} · ` : `${ring} · `;
  const greeting = s.part === null ? null : s.isSunday ? c.sundayGreeting : c.greeting[s.part];

  return (
    <section ref={ref} className="on-dark relative h-[100svh] min-h-[680px] overflow-hidden bg-canopy-deep text-ivory"
      // Phones/tablets: the plate takes whatever height is left after the header (100px), the greeting
      // (~48px) and the meal controls + wave below it, so the ring never touches either on short screens.
      style={{ ["--pw" as string]: "min(78vw, 520px, calc((max(100svh, 700px) - 420px - 12vh) / 1.15))" }}>
      <h1 className="sr-only">{title}</h1>

      {/* the table: banana leaves on teak */}
      <motion.div className="absolute inset-[-6%_0]" style={reduce ? undefined : { y: tableY }}>
        <Image src="/scenery/leaves.webp" alt="" fill priority sizes="100vw" className="object-cover object-[60%_50%]" />
      </motion.div>
      {/* the light of the hour, cross-faded when it changes */}
      <AnimatePresence initial={false}>
        <motion.div key={part + "-grade"} aria-hidden="true" className="absolute inset-0" style={{ background: s.part ? GRADE[part] : "transparent" }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.6 }} />
      </AnimatePresence>
      <AnimatePresence initial={false}>
        <motion.div key={part} aria-hidden="true" className="absolute inset-0"
          style={{ background: LIGHT[part] }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.6 }} />
      </AnimatePresence>
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_62%_58%_at_50%_54%,rgba(12,33,25,0),rgba(12,33,25,.36)_70%,rgba(12,33,25,.62))]" />

      {/* on phones the greeting sits in the open space above the plate */}
      <div className="absolute inset-x-0 top-[104px] flex justify-center px-5 lg:hidden" aria-hidden="true">
        <AnimatePresence mode="wait">
          {greeting && (
            <motion.p key={greeting} className="script text-[2rem] leading-none text-ochre drop-shadow-[0_2px_10px_rgba(0,0,0,.5)]"
              initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
              {greeting}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* plate + ring */}
      <motion.div className="absolute left-1/2 top-[calc(156px+var(--pw)*0.575)] aspect-square w-[var(--pw)] -translate-x-1/2 -translate-y-1/2 lg:top-[53%] lg:w-[min(62vh,80vw)]"
        style={reduce ? undefined : { y: lift, scale: shrink }}>
        <motion.svg viewBox="0 0 1000 1000" className="absolute inset-[-7%] h-[114%] w-[114%] overflow-visible" style={reduce ? undefined : { rotate: ringTurn }} aria-hidden="true">
          <defs><path id="hero-ring" d="M500 500m-468 0a468 468 0 1 1 936 0a468 468 0 1 1 -936 0" /></defs>
          <text className="caps" fill="#F5F0E6" fillOpacity=".92" fontSize={latin ? 38 : 40} letterSpacing={latin ? 4 : 0}>
            <textPath href="#hero-ring" {...(latin ? { textLength: 2930, lengthAdjust: "spacing" } : {})}>{ringText}</textPath>
          </text>
        </motion.svg>

        <motion.div className="absolute inset-[3%] will-change-transform" style={reduce ? undefined : { rotate: plateTurn }}
          initial={reduce ? false : { scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.3, delay: 0.2, ease: [0.22, 0.8, 0.24, 1] }}>
          <div aria-hidden="true" className="absolute inset-[-3%] translate-x-[1.5%] translate-y-[4%] rounded-full bg-[radial-gradient(closest-side,rgba(0,0,0,.5),rgba(0,0,0,.18)_72%,transparent)]" />
          <AnimatePresence initial={false}>
            <motion.div key={line + s.day + s.meal} className="absolute inset-0"
              initial={reduce ? false : { opacity: 0, rotate: -14, scale: 0.98 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} exit={reduce ? undefined : { opacity: 0, rotate: 10, scale: 0.98 }}
              transition={{ duration: 1.1, ease: [0.22, 0.8, 0.24, 1] }}>
              <Image src={plateSrc} alt={`${DAY_NAME[s.day][locale]} — ${dishes}`} fill priority sizes="(min-width: 768px) 62vh, 80vw" className="object-contain" />
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </motion.div>

      {/* today's three meals: tabs + what's on the plate */}
      <motion.div className="absolute inset-x-0 bottom-[calc(12vh+12px)] flex flex-col items-center gap-3 px-5 lg:inset-x-auto lg:bottom-auto lg:left-10 lg:top-[52%] lg:w-[min(320px,calc(50vw-34vh))] lg:-translate-y-1/2 lg:items-start lg:px-0"
        style={reduce ? undefined : { opacity: fade }}>
        <div aria-live="polite" className="hidden min-h-[2.4rem] lg:block">
          <AnimatePresence mode="wait">
            {greeting && (
              <motion.p key={greeting} className="script text-[2rem] leading-none text-ochre drop-shadow-[0_2px_10px_rgba(0,0,0,.5)] lg:text-[2.4rem]"
                initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
                {greeting}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
        {/* Kerala or Healthy — the two lines, side by side, same weight */}
        <div role="radiogroup" aria-label={HEALTHY_TEXT[locale].twoWays.join(" ")} className="flex gap-1 rounded-full border border-ivory/25 p-1">
          {([["kerala", HEALTHY_TEXT[locale].keralaName], ["healthy", HEALTHY.name[locale]]] as const).map(([k, label]) => (
            <button key={k} type="button" role="radio" aria-checked={line === k} onClick={() => setLine(k)}
              className={`min-h-11 rounded-full px-4 text-[0.78rem] font-semibold uppercase tracking-[0.14em] transition ${line === k ? "bg-ochre text-canopy-deep" : "text-ivory/80 hover:text-ivory"}`}>{label}</button>
          ))}
        </div>
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-ivory/75">
          {s.part === null ? c.todayMenu : s.isSunday ? `${c.tomorrowLabel} · ${DAY_NAME[s.day][locale]}` : `${c.todayLabel} · ${DAY_NAME[s.day][locale]}`}
        </p>
        <div role="tablist" aria-label={c.todayMenu} className="flex gap-1 rounded-full bg-canopy-deep/85 p-1 ">
          {MEALS.map((m) => {
            const on = m === s.meal;
            return (
              <button key={m} type="button" role="tab" aria-selected={on} onClick={() => setS((x) => ({ ...x, meal: m }))}
                className={`relative min-h-11 rounded-full px-3.5 py-2 text-[0.82rem] font-semibold transition sm:px-4 ${on ? "bg-ivory text-canopy" : "text-ivory/80 hover:text-ivory"}`}>
                {MEAL_NAME[m][locale]}
                {nowMeal === m && <span className={`ml-1.5 rounded-full px-1.5 py-0.5 text-[0.68rem] uppercase tracking-[0.08em] ${on ? "bg-terracotta-ink text-white" : "bg-ochre/90 text-canopy-deep"}`}>{c.now}</span>}
              </button>
            );
          })}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p key={line + s.day + s.meal} className="max-w-[340px] rounded-2xl bg-canopy-deep/85 px-5 py-3 text-center text-sm leading-snug text-ivory  lg:text-left"
            initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -6 }} transition={{ duration: 0.4 }}>
            {dishes}
          </motion.p>
        </AnimatePresence>
      </motion.div>

      {/* the ivory wave the page rises from */}
      <svg viewBox="0 0 1440 220" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[-1px] h-[12vh] w-full" aria-hidden="true">
        <path d="M0 120C180 60 330 40 520 92S880 210 1080 150 1340 40 1440 70V220H0Z" fill="#F5F0E6" />
      </svg>

      <div className="absolute bottom-[3vh] left-5 z-10 flex items-center gap-3 text-canopy sm:left-10" aria-hidden="true">
        <span className="relative block h-10 w-px overflow-hidden bg-canopy/20">
          {/* CSS keyframes, not JS: runs on the compositor, so it costs the main thread nothing */}
          {!reduce && <span className="scroll-cue absolute inset-x-0 top-0 h-1/2 bg-canopy" />}
        </span>
        <span className="text-[0.7rem] font-semibold uppercase tracking-[0.3em]">{scrollLabel}</span>
      </div>
    </section>
  );
}
