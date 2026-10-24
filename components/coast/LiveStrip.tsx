"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { DAY_NAME, DISHES, MEAL_NAME, MEAL_TIMES, WEEKLY_MENU, localePath, stripLocale, type Day, type Locale, type Meal } from "@/lib/content";
import { t } from "@/lib/i18n";
import { mealNow, todayInKochi } from "@/lib/today";
import { useReduce } from "@/lib/useReduce";

/* A small "what's cooking" note docked beside the WhatsApp button — the reason
   to message, right next to the way to do it. Built only from facts the site
   knows: today's menu and the time in Kochi. It alternates between what's on
   now and what's next. On the home page it waits until the hero (which already
   shows the current meal) has scrolled away; it steps aside over the footer and
   can be closed for the rest of the visit. A countdown appears only once real meal times are set
   in lib/content.ts (MEAL_TIMES) — we never invent them. Renders nothing on the
   server, so the HTML never claims a time of day. */
const NEXT_DAY: Record<Day, Day> = { Monday: "Tuesday", Tuesday: "Wednesday", Wednesday: "Thursday", Thursday: "Friday", Friday: "Saturday", Saturday: "Monday" };

type Line = { tag: string; text: string };

function minutesIST() {
  const ist = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  return ist.getHours() * 60 + ist.getMinutes();
}
const toMin = (hhmm: string) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };

export default function LiveStrip({ locale }: { locale: Locale }) {
  const d = t(locale);
  const L = d.coast.live;
  const reduce = useReduce();
  const [lines, setLines] = useState<Line[] | null>(null);
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(false);
  const [closed, setClosed] = useState(false);
  const [tucked, setTucked] = useState(false); // phones: shown briefly, then out of the way of the text
  const home = stripLocale(usePathname()) === "/";

  useEffect(() => {
    try { setClosed(sessionStorage.getItem("alba-live-closed") === "1"); } catch {}
  }, []);

  // Visibility changes only when crossing a threshold — no per-frame state.
  useEffect(() => {
    const footer = document.querySelector("footer");
    const check = () => {
      const past = window.scrollY > (home ? window.innerHeight * 0.9 : 240);
      const nearFooter = !!footer && footer.getBoundingClientRect().top < window.innerHeight - 40;
      setShown(past && !nearFooter);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => { window.removeEventListener("scroll", check); window.removeEventListener("resize", check); };
  }, [home]);

  // On a phone the note covers part of the reading column, so it says its piece for
  // 8 seconds and then steps aside until the next page.
  useEffect(() => {
    if (!shown || tucked || !window.matchMedia("(max-width: 639px)").matches) return;
    const id = setTimeout(() => setTucked(true), 8000);
    return () => clearTimeout(id);
  }, [shown, tucked]);
  useEffect(() => setTucked(false), [home]);

  const close = () => {
    setClosed(true);
    try { sessionStorage.setItem("alba-live-closed", "1"); } catch {}
  };

  useEffect(() => {
    const dishes = (day: Day, m: Meal) => WEEKLY_MENU.find((w) => w.day === day)!.meals[m].map((id) => DISHES[id][locale]).join(", ");
    const build = () => {
      const { day, isSunday } = todayInKochi();
      if (isSunday) {
        setLines([{ tag: L.closed, text: L.sunday }, { tag: L.mondayTag(DAY_NAME.Monday[locale], MEAL_NAME.Breakfast[locale]), text: dishes("Monday", "Breakfast") }]);
        return;
      }
      const { meal } = mealNow();
      const order: Meal[] = ["Breakfast", "Lunch", "Dinner"];
      const nextIdx = order.indexOf(meal) + 1;
      const nextDay = nextIdx < 3 ? day : NEXT_DAY[day];
      const nextMeal = order[nextIdx % 3];
      // Optional countdown — only when the owner has set real times.
      const start = MEAL_TIMES[nextMeal];
      const left = start && nextDay === day ? toMin(start) - minutesIST() : null;
      const countdown = left && left > 0 ? L.inTime(Math.floor(left / 60), left % 60) : "";
      const nextTag = nextDay === day
        ? L.upNext(MEAL_NAME[nextMeal][locale]) + countdown
        : nextDay === "Monday" && day === "Saturday"
          ? L.mondayTag(DAY_NAME.Monday[locale], MEAL_NAME[nextMeal][locale])
          : L.tomorrow(MEAL_NAME[nextMeal][locale]);
      setLines([
        { tag: L.today(MEAL_NAME[meal][locale]), text: dishes(day, meal) },
        { tag: nextTag, text: dishes(nextDay, nextMeal) },
      ]);
    };
    build();
    const id = setInterval(build, 60_000);
    return () => clearInterval(id);
  }, [locale, L]);

  useEffect(() => {
    if (!lines || reduce) return;
    const id = setInterval(() => setI((n) => (n + 1) % lines.length), 5200);
    return () => clearInterval(id);
  }, [lines, reduce]);

  const line = lines?.[i % lines.length];

  return (
    <AnimatePresence>
      {lines && line && shown && !closed && !tucked && (
        <motion.div key="live" data-floating
          className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[84px] z-40 flex h-13 max-w-[calc(100vw-104px)] items-center rounded-full bg-ivory text-ink shadow-[0_14px_34px_-14px_rgba(16,41,31,.55)] ring-1 ring-canopy/10 will-change-transform sm:max-w-[420px]"
          initial={reduce ? { opacity: 0 } : { opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={reduce ? { opacity: 0 } : { opacity: 0, x: 24 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
          <Link href={localePath(locale, "/menu")} aria-label={`${lines.map((l) => `${l.tag}: ${l.text}`).join(". ")}. ${L.openMenu}`}
            className="group flex h-full min-w-0 items-center gap-3 pl-4 pr-1">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              {!reduce && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ochre opacity-70" />}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ochre" />
            </span>
            <span className="relative min-w-0 overflow-hidden" aria-hidden="true">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={i} className="block min-w-0 leading-tight"
                  initial={reduce ? false : { y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={reduce ? undefined : { y: -10, opacity: 0 }} transition={{ duration: 0.3 }}>
                  <span className="block truncate text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-terracotta-ink">{line.tag}</span>
                  <span className="block truncate text-[0.86rem] text-ink transition-colors group-hover:text-canopy">{line.text}</span>
                </motion.span>
              </AnimatePresence>
            </span>
          </Link>
          <button type="button" onClick={close} aria-label={L.close}
            className="mr-1 grid h-11 w-11 shrink-0 place-items-center rounded-full text-ink-soft transition-colors hover:bg-canopy/8 hover:text-canopy">
            <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 1l8 8M9 1L1 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
