import Link from "next/link";
import type { ReactNode } from "react";
import { DAY_NAME, DAY_SHORT, WEEKLY_MENU, dishNames, leadArt, localePath, type Day, type Locale, type Meal } from "@/lib/content";
import { t } from "@/lib/i18n";
import DishArt from "./DishArt";
import DriftWord from "./motion/DriftWord";
import ScrollPlate from "./motion/ScrollPlate";

const THEME: Record<Meal, { id: string; bg: string; dark: boolean }> = {
  Breakfast: { id: "morning", bg: "bg-[#F8EFDD]", dark: false },
  Lunch: { id: "midday", bg: "on-dark bg-canopy text-ivory", dark: true },
  Dinner: { id: "evening", bg: "bg-paper", dark: false },
};
const COPY = { Breakfast: ["morningTitle", "morningLead"], Lunch: ["middayTitle", "middayLead"], Dinner: ["eveningTitle", "eveningLead"] } as const;

/* One chapter of the day: a meal, its six days (each with its illustration), and a plate. */
export default function Chapter({ locale, meal, index, icon, photoDay, flip = false }: {
  locale: Locale; meal: Meal; index: string; icon: ReactNode; photoDay: Day; flip?: boolean;
}) {
  const d = t(locale);
  const { id, bg, dark } = THEME[meal];
  const [titleKey, leadKey] = COPY[meal];
  const [t1, t2] = d.home[titleKey];
  const time = d.times[meal];
  const plate = WEEKLY_MENU.find((w) => w.day === photoDay)!;
  const muted = dark ? "text-ivory/70" : "text-ink-soft";

  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`grain relative scroll-mt-20 overflow-hidden py-24 sm:py-32 ${bg}`}>
      <DriftWord word={time} dark={dark} direction={flip ? -1 : 1} />
      <div className="wrap relative grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-20">
        <div className={flip ? "lg:order-2" : ""}>
          <div data-reveal className="flex items-center gap-4">
            <span className={dark ? "text-ochre" : "text-terracotta"}>{icon}</span>
            <p className="eyebrow">{index} · {time}</p>
          </div>
          <h2 id={`${id}-title`} data-reveal style={{ ["--d" as string]: 1 }} className={`mt-6 text-[2.6rem] leading-[1.05] sm:text-6xl ${dark ? "text-ivory" : ""}`}>
            {t1}<br />{dark ? <em className="italic text-ochre">{t2}</em> : t2}
          </h2>
          <p data-reveal style={{ ["--d" as string]: 2 }} className={`mt-6 max-w-lg text-lg leading-relaxed ${muted}`}>{d.home[leadKey]}</p>

          <span data-reveal="line" className={`mt-10 block h-px w-full ${dark ? "bg-ivory/20" : "bg-canopy/20"}`} />
          <ul className={`divide-y ${dark ? "divide-ivory/12 border-ivory/12" : "divide-canopy/12 border-canopy/12"} border-b`}>
            {WEEKLY_MENU.map((w, i) => (
              <li key={w.day} data-reveal style={{ ["--d" as string]: i }} className="grid grid-cols-[72px_36px_1fr] items-center gap-3 py-3 sm:grid-cols-[96px_40px_1fr]">
                <abbr title={DAY_NAME[w.day][locale]} className={`text-[0.8rem] font-semibold uppercase tracking-[0.18em] no-underline ${dark ? "text-ochre/90" : "text-terracotta-ink"}`}>{DAY_SHORT[w.day][locale]}</abbr>
                <DishArt art={leadArt(w.meals[meal])} accent={dark ? "#D9AD55" : "#C87552"} className={`h-9 w-9 ${dark ? "text-ivory/80" : "text-canopy"}`} />
                <span className={`font-serif text-lg leading-snug ${dark ? "text-ivory" : "text-ink"}`}>{dishNames(w.meals[meal], locale).join(", ")}</span>
              </li>
            ))}
          </ul>
          <Link href={localePath(locale, "/menu")} className="link-arrow mt-8">{d.seeFullMenu}</Link>
        </div>

        <div className={flip ? "lg:order-1" : ""}>
          <ScrollPlate src={plate.photo} alt={d.home.plateAlt(DAY_NAME[plate.day][locale])} dark={dark} caption={d.home.plate(DAY_NAME[plate.day][locale])} />
        </div>
      </div>
    </section>
  );
}
