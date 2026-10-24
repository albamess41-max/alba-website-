import Image from "next/image";
import Link from "next/link";
import { MEALS, MEAL_NAME, PLANS, WEEKLY_MENU, completePlan, completeSaving, localePath, rupee, type Locale } from "@/lib/content";
import { leadDish, short } from "@/lib/guide";
import { t } from "@/lib/i18n";
import { planPath } from "@/lib/plan-guide";
import { HEALTHY, HEALTHY_MEALS, HEALTHY_TEXT } from "@/lib/healthy";

/* The page's opening statement after the hero: one large serif line, then the
   day in three meals — each with the week's dishes (from the menu) and its
   monthly price, linking to that plan. */
export default function OpeningStatement({ locale }: { locale: Locale }) {
  const d = t(locale);
  const c = d.coast;
  return (
    <section aria-labelledby="opening-title" className="wrap py-20 sm:py-28">
      <div className="grid gap-6 lg:grid-cols-[1fr_2.2fr] lg:gap-16">
        <p className="eyebrow pt-2">{c.introEyebrow}</p>
        <h2 id="opening-title" data-reveal className="!normal-case max-w-4xl text-[clamp(1.75rem,3.2vw,3rem)] !leading-[1.18] text-canopy" style={{ fontFamily: "var(--font-body-serif)", letterSpacing: 0 }}>
          {c.heroLead}
        </h2>
      </div>

      <ol className="mt-16 grid border-t border-canopy/15 sm:mt-20 md:grid-cols-3">
        {MEALS.map((m, i) => {
          const plan = PLANS.find((p) => !p.complete && p.meals[0] === m)!;
          const dishes = WEEKLY_MENU.map((w) => short(leadDish(w.meals[m]), locale)).filter((v, k, a) => a.indexOf(v) === k);
          return (
            <li key={m} data-reveal style={{ ["--d" as string]: i }} className="flex flex-col border-b border-canopy/15 md:border-b-0 md:border-r md:last:border-r-0">
              <Link href={localePath(locale, planPath(plan.id))} className="group flex flex-1 flex-col gap-4 py-8 transition-colors md:px-8 md:hover:bg-paper/60">
                <span className="flex items-baseline justify-between gap-4">
                  <span className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-terracotta-ink">{d.times[m]}</span>
                  <span className="text-xs tabular-nums text-ink-soft">0{i + 1}</span>
                </span>
                <span className="caps text-[2.1rem] leading-none text-canopy">{MEAL_NAME[m][locale]}</span>
                <span className="leading-relaxed text-ink-soft">{dishes.join(" · ")}</span>
                <span className="mt-auto flex items-baseline justify-between gap-4 pt-4">
                  <span><span className="font-serif text-3xl tabular-nums text-canopy">{rupee(plan.price)}</span> <span className="text-sm text-ink-soft">{d.perMonth}</span></span>
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 text-terracotta-ink transition-transform duration-500 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h16M14 6l6 6-6 6" /></svg>
                </span>
              </Link>
              {/* the same meal on the Healthy line */}
              {(() => { const hm = HEALTHY_MEALS.find((x) => x.meal === m)!; return (
                <Link href={localePath(locale, "/healthy")} className="group flex items-center gap-4 border-t border-dashed border-canopy/20 py-5 transition-colors md:px-8 md:hover:bg-sage-soft/50">
                  <span className="relative h-14 w-14 shrink-0"><Image src={hm.plate} alt={`${hm.name[locale]} — ALBA MESS ${HEALTHY.name[locale]}`} fill sizes="56px" className="object-contain" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#4A6741]">{HEALTHY.name[locale]}</span>
                    <span className="block font-serif text-lg text-canopy">{hm.name[locale]}</span>
                    <span className="block text-[0.8rem] text-ink-soft">{HEALTHY_TEXT[locale].priced}</span>
                  </span>
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 shrink-0 text-[#4A6741] transition-transform duration-500 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h16M14 6l6 6-6 6" /></svg>
                </Link>
              ); })()}
            </li>
          );
        })}
      </ol>
      <p className="mt-8 text-ink-soft">
        <Link href={localePath(locale, planPath(completePlan.id))} className="link-arrow min-h-11">{c.allThree(rupee(completePlan.price), rupee(completeSaving))}</Link>
      </p>
    </section>
  );
}
