import Image from "next/image";
import Link from "next/link";
import { WEEKLY_MENU, localePath, plateAlt, type Locale } from "@/lib/content";
import { HEALTHY, HEALTHY_MEALS, HEALTHY_TEXT } from "@/lib/healthy";

/* The two lines, given equal weight: the Kerala weekly menu (deep canopy,
   banana leaves) and Healthy Meals (fresh sage). Same size, same structure. */
export default function TwoWays({ locale }: { locale: Locale }) {
  const h = HEALTHY_TEXT[locale];
  const kerala = [[WEEKLY_MENU[1], "Breakfast"], [WEEKLY_MENU[0], "Lunch"], [WEEKLY_MENU[3], "Dinner"]] as const;
  return (
    <section aria-labelledby="two-ways" className="wrap pb-6 pt-20 sm:pt-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="two-ways" className="text-[clamp(2.2rem,4vw,3.6rem)]">{h.twoWays[0]}<em>{h.twoWays[1]}</em></h2>
        <p className="max-w-md text-ink-soft">{h.twoWaysLead}</p>
      </div>
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {/* Kerala */}
        <Link href={localePath(locale, "/menu")} className="on-dark group relative flex min-h-[420px] flex-col overflow-hidden rounded-[32px] bg-canopy p-8 text-ivory sm:p-10">
          <Image src="/scenery/leaves.webp" alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover opacity-35 transition-transform duration-[1200ms] ease-(--ease-alba) group-hover:scale-105" />
          <div className="relative">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-ochre">01</p>
            <h3 className="caps mt-3 text-[clamp(2rem,3.2vw,2.8rem)] leading-none text-ivory">{h.keralaName}</h3>
            <p className="mt-4 max-w-sm text-ivory/80">{h.keralaLine}</p>
          </div>
          <div className="relative mt-auto flex flex-col items-start gap-6 pt-10">
            <div className="flex -space-x-6">
              {kerala.map(([w, m], i) => <Image key={m} src={w.plates[m]} alt={plateAlt(w.day, m, locale)} width={900} height={900} sizes="120px" className="h-auto w-[clamp(84px,9vw,120px)] drop-shadow-[0_12px_16px_rgba(0,0,0,.35)] transition-transform duration-700 ease-(--ease-alba) group-hover:-translate-y-1" style={{ transitionDelay: `${i * 60}ms` }} />)}
            </div>
            <span className="inline-flex min-h-11 items-center gap-2 border-b border-ivory/40 text-sm font-semibold uppercase tracking-[0.18em] transition group-hover:border-ochre group-hover:text-ochre">{h.keralaCta} →</span>
          </div>
        </Link>

        {/* Healthy */}
        <Link href={localePath(locale, "/healthy")} className="group relative flex min-h-[420px] flex-col overflow-hidden rounded-[32px] bg-sage-soft p-8 text-canopy sm:p-10">
          <div aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(124,154,110,.35),transparent)]" />
          <div className="relative">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-terracotta-ink">02 · {HEALTHY.words[locale].join(" · ")}</p>
            <h3 className="caps mt-3 text-[clamp(2rem,3.2vw,2.8rem)] leading-none">{HEALTHY.name[locale]}</h3>
            <p className="mt-4 max-w-sm text-ink-soft">{h.customLead}</p>
          </div>
          <div className="relative mt-auto flex flex-col items-start gap-6 pt-10">
            <div className="flex -space-x-6">
              {HEALTHY_MEALS.map((m, i) => (
                <Image key={m.plate} src={m.plate} alt={`${m.name[locale]} — ALBA MESS ${HEALTHY.name[locale]}`} width={900} height={900} sizes="120px" className="h-auto w-[clamp(84px,9vw,120px)] drop-shadow-[0_12px_16px_rgba(16,41,31,.28)] transition-transform duration-700 ease-(--ease-alba) group-hover:-translate-y-1" style={{ transitionDelay: `${i * 60}ms` }} />
              ))}
            </div>
            <span className="inline-flex min-h-11 items-center gap-2 border-b border-canopy/40 text-sm font-semibold uppercase tracking-[0.18em] transition group-hover:border-terracotta-ink group-hover:text-terracotta-ink">{h.healthyCta} →</span>
          </div>
        </Link>
      </div>
      <p className="mt-4 text-sm text-ink-soft">{h.photos}</p>
    </section>
  );
}
