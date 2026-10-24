import Link from "next/link";
import { MEAL_NAME, MSG, PLANS, completeSaving, localePath, rupee, separateTotal, wa, type Locale } from "@/lib/content";
import { PLAN_TEXT, planPath } from "@/lib/plan-guide";
import { t } from "@/lib/i18n";
import { WhatsAppIcon } from "./icons";
import Rings from "./Rings";

/* Four plans, one row. The complete plan is set apart by material (canopy
   green, rings) rather than a shouting badge. */
export default function PlanCards({ locale }: { locale: Locale }) {
  const d = t(locale);
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {PLANS.map((p, i) => {
        const dark = !!p.complete;
        return (
          <li key={p.id} id={p.id} data-reveal style={{ ["--d" as string]: i }}
            className={`group relative flex flex-col overflow-hidden rounded-[28px] border p-7 transition duration-300 ease-(--ease-alba) hover:-translate-y-1
              ${dark ? "on-dark border-canopy bg-canopy text-ivory hover:shadow-[0_30px_60px_-30px_rgba(16,41,31,.8)]" : "border-canopy/12 bg-white/60 hover:border-canopy/35 hover:shadow-[0_24px_50px_-32px_rgba(41,44,38,.45)]"}`}>
            {dark && <Rings className="pointer-events-none absolute -right-24 -top-24 w-72 text-ivory/[.07]" />}
            <p className="eyebrow">{p.meals.length === 3 ? d.plans.allThree : MEAL_NAME[p.meals[0]][locale]}</p>
            <h3 className={`mt-4 text-[1.9rem] leading-none ${dark ? "text-ivory" : ""}`}>{p.name[locale]}{p.complete ? d.plans.planSuffix : ""}</h3>
            <p className={`mt-4 text-[0.95rem] leading-relaxed ${dark ? "text-ivory/75" : "text-ink-soft"}`}>{p.summary[locale]}</p>

            <div className="mt-auto pt-8">
              <span className={`block h-px w-full ${dark ? "bg-ivory/15" : "bg-canopy/12"}`} />
              <p className="mt-6 flex items-baseline gap-2">
                <span className={`font-serif text-[2.6rem] leading-none tabular-nums ${dark ? "text-ivory" : "text-canopy"}`}>{rupee(p.price)}</span>
                <span className={`text-sm ${dark ? "text-ivory/65" : "text-ink-soft"}`}>{d.perMonth}</span>
              </p>
              {dark && <p className="mt-2 text-[0.82rem] text-ochre">{d.plans.saving(rupee(completeSaving), rupee(separateTotal))}</p>}
              <a href={wa(MSG.plan(p, locale))} target="_blank" rel="noopener" aria-label={d.plans.enquireAria(p.name[locale])}
                className={`btn mt-6 w-full ${dark ? "btn-warm" : "btn-outline group-hover:border-canopy group-hover:bg-canopy group-hover:text-ivory"}`}>
                <WhatsAppIcon width={18} height={18} /> {d.enquire}
              </a>
              <Link href={localePath(locale, planPath(p.id))} className={`mt-2 flex min-h-11 items-center justify-center text-sm underline underline-offset-4 ${dark ? "text-ivory/80 decoration-ivory/30 hover:text-ivory" : "text-canopy decoration-canopy/25 hover:decoration-terracotta"}`}>
                {PLAN_TEXT[locale].details}<span className="sr-only">: {p.name[locale]}</span>
              </Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
