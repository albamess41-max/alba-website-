"use client";
import Image from "next/image";
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "motion/react";
import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/icons";
import { MEALS, MEAL_NAME, PLANS, completePlan, rupee, separateTotal, wa, type Locale, type Meal } from "@/lib/content";
import { t } from "@/lib/i18n";
import { useReduce } from "@/lib/useReduce";

/* Build your plan: tap the meals you want, watch them set down on the table,
   and see the monthly price add up. Choosing all three switches to the
   complete plan and shows the saving. One button sends exactly that plan to
   WhatsApp. Prices come straight from lib/content — nothing here is invented. */
const PLATE: Record<Meal, string> = {
  Breakfast: "/meals/tuesday-breakfast.webp",
  Lunch: "/meals/fishfry-lunch.webp",
  Dinner: "/meals/thursday-dinner.webp",
};
const SLOT: Record<Meal, string> = { Breakfast: "left-[2%] top-[14%]", Lunch: "left-1/2 top-[2%] -translate-x-1/2", Dinner: "right-[2%] top-[14%]" };
const single = (m: Meal) => PLANS.find((p) => p.meals.length === 1 && p.meals[0] === m)!;

function Price({ value }: { value: number }) {
  const reduce = useReduce();
  const mv = useMotionValue(value);
  const text = useTransform(mv, (v) => rupee(Math.round(v)));
  useEffect(() => {
    if (reduce) { mv.set(value); return; }
    const c = animate(mv, value, { duration: 0.7, ease: [0.22, 0.8, 0.24, 1] });
    return () => c.stop();
  }, [value, mv, reduce]);
  return <motion.span className="tabular-nums">{text}</motion.span>;
}

export default function PlanBuilder({ locale }: { locale: Locale }) {
  const d = t(locale);
  const b = d.coast.builder;
  const reduce = useReduce();
  const [picked, setPicked] = useState<Meal[]>(["Lunch"]);
  const toggle = (m: Meal) => setPicked((p) => (p.includes(m) ? p.filter((x) => x !== m) : MEALS.filter((x) => x === m || p.includes(x))));

  const all = picked.length === 3;
  const total = all ? completePlan.price : picked.reduce((n, m) => n + single(m).price, 0);
  const plan = all ? completePlan : picked.length === 1 ? single(picked[0]) : null;
  const names = picked.map((m) => MEAL_NAME[m][locale]);
  const message = b.message(names, rupee(total), all ? completePlan.name[locale] : null);

  return (
    <section aria-labelledby="builder-title" className="grain relative overflow-hidden bg-paper py-24 sm:py-32">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        {/* left: the choice */}
        <div>
          <p className="text-[0.7rem] uppercase tracking-[0.3em] text-ink-soft">{d.plans.eyebrow}</p>
          <h2 id="builder-title" className="mt-5 text-[clamp(2.4rem,4.6vw,4rem)]">{b.title[0]}<em>{b.title[1]}</em></h2>
          <p className="mt-8 max-w-md text-[0.95rem] leading-relaxed text-ink-soft">{b.lead}</p>

          <div role="group" aria-label={b.title[0]} className="mt-10 grid gap-3">
            {MEALS.map((m) => {
              const on = picked.includes(m);
              return (
                <button key={m} type="button" aria-pressed={on} onClick={() => toggle(m)}
                  className={`group flex items-center gap-4 rounded-2xl border px-4 py-3 text-left transition duration-300 ${on ? "border-canopy bg-canopy text-ivory shadow-[0_18px_40px_-24px_rgba(16,41,31,.8)]" : "border-canopy/15 bg-ivory/70 text-canopy hover:border-canopy/40"}`}>
                  <span className={`relative h-14 w-14 shrink-0 transition duration-500 ${on ? "rotate-0" : "-rotate-12 opacity-60 grayscale-[.4] group-hover:opacity-90"}`}>
                    <Image src={PLATE[m]} alt="" fill sizes="56px" className="object-contain" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-[0.72rem] font-semibold uppercase tracking-[0.22em] opacity-70">{d.times[m]}</span>
                    <span className="mt-0.5 block font-serif text-2xl leading-tight">{MEAL_NAME[m][locale]}</span>
                  </span>
                  <span className={`text-sm tabular-nums ${on ? "text-ivory/80" : "text-ink-soft"}`}>{rupee(single(m).price)}</span>
                  <span aria-hidden="true" className={`grid h-7 w-7 place-items-center rounded-full border text-sm transition ${on ? "border-ochre bg-ochre text-canopy-deep" : "border-canopy/25"}`}>{on ? "✓" : "+"}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* right: the table, the total, the button */}
        <div className="on-dark relative overflow-hidden rounded-[32px] bg-canopy-deep p-6 text-ivory shadow-[0_40px_80px_-40px_rgba(16,41,31,.8)] sm:p-10">
          <Image src="/scenery/leaves.webp" alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover opacity-45" />
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(16,41,31,.1),rgba(16,41,31,.85))]" />

          <div className="relative aspect-[16/9]">
            <AnimatePresence>
              {picked.map((m) => (
                <motion.div key={m} className={`absolute w-[40%] ${SLOT[m]}`}
                  initial={reduce ? false : { y: -60, opacity: 0, rotate: -20, scale: 1.08 }} animate={{ y: 0, opacity: 1, rotate: 0, scale: 1 }}
                  exit={reduce ? undefined : { y: 30, opacity: 0, scale: 0.9 }} transition={{ type: "spring", stiffness: 160, damping: 18 }}>
                  <Image src={PLATE[m]} alt={MEAL_NAME[m][locale]} width={900} height={900} sizes="260px" className="h-auto w-full drop-shadow-[0_24px_24px_rgba(0,0,0,.45)]" />
                </motion.div>
              ))}
            </AnimatePresence>
            {picked.length === 0 && <p className="absolute inset-0 grid place-items-center text-center text-sm text-ivory/70">{b.empty}</p>}
          </div>

          <div className="relative mt-6 border-t border-ivory/15 pt-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[0.72rem] uppercase tracking-[0.24em] text-ivory/60">{b.yourPlan}</p>
                <p className="mt-1 font-serif text-2xl" aria-live="polite">{picked.length ? (plan ? `${plan.name[locale]}${all ? d.plans.planSuffix : ""}` : names.join(" + ")) : "—"}</p>
              </div>
              <div className="text-right">
                <p className="flex items-baseline justify-end gap-2">
                  {all && <span className="text-lg text-ivory/50 line-through tabular-nums">{rupee(separateTotal)}</span>}
                  <span className="font-serif text-5xl text-ivory"><Price value={total} /></span>
                </p>
                <p className="text-sm text-ivory/60">{d.perMonth}</p>
              </div>
            </div>

            <AnimatePresence>
              {all && (
                <motion.p initial={reduce ? false : { opacity: 0, y: 8, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }}
                  className="mt-4 inline-block rounded-full bg-ochre px-4 py-1.5 text-sm font-semibold text-canopy-deep">
                  {b.saving(rupee(separateTotal - completePlan.price))}
                </motion.p>
              )}
              {picked.length === 2 && (
                <motion.p initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-4 text-sm text-ochre">
                  {b.nudge(rupee(completePlan.price))}
                </motion.p>
              )}
            </AnimatePresence>

            <a href={picked.length ? wa(message) : undefined} target="_blank" rel="noopener" aria-disabled={!picked.length}
              className={`btn mt-6 w-full ${picked.length ? "btn-warm" : "pointer-events-none bg-ivory/15 text-ivory/50"}`}>
              <WhatsAppIcon /> {b.cta}
            </a>
            <p className="mt-3 text-center text-xs text-ivory/55">{b.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
