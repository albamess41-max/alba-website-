import Image from "next/image";
import Link from "next/link";
import { localePath, type Locale } from "@/lib/content";
import { CUSTOM, HEALTHY, HEALTHY_MEALS, HEALTHY_TEXT } from "@/lib/healthy";
import { t } from "@/lib/i18n";

/* The Healthy Meals line's own full home-page scene — as large as the Kerala
   tiffin: the three meals on a fresh sage ground, the five ways to customise,
   and the plan builder one tap away. */
export default function HealthyShowcase({ locale }: { locale: Locale }) {
  const d = t(locale);
  const h = HEALTHY_TEXT[locale];
  return (
    <section aria-labelledby="healthy-show" className="relative overflow-hidden bg-sage-soft py-24 sm:py-32">
      <div aria-hidden="true" className="absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,.55),transparent)]" />
      <div className="wrap relative">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-[#4A6741]">{HEALTHY.words[locale].join(" · ")}</p>
            <h2 id="healthy-show" className="mt-5 text-[clamp(2.6rem,5vw,4.6rem)]">{HEALTHY.name[locale]}<em>{h.title[1]}</em></h2>
          </div>
          <p className="max-w-md text-[1.05rem] leading-relaxed text-ink-soft lg:justify-self-end">{h.lead}</p>
        </div>

        <ul className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {HEALTHY_MEALS.map((m, i) => (
            <li key={m.meal} data-reveal style={{ ["--d" as string]: i }} className="group text-center">
              <div className="relative mx-auto aspect-square w-[min(72vw,300px)]">
                <div aria-hidden="true" className="absolute inset-[4%] translate-y-[5%] rounded-full bg-[radial-gradient(closest-side,rgba(16,41,31,.32),transparent)]" />
                <Image src={m.plate} alt={`${m.name[locale]} — ${h.photos}`} fill sizes="300px"
                  className="object-contain transition-transform duration-[1200ms] ease-(--ease-alba) group-hover:rotate-6 group-hover:scale-[1.03]" />
              </div>
              <p className="mt-6 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-terracotta-ink">{d.times[m.meal]}</p>
              <h3 className="mt-2 font-serif text-[1.7rem] text-canopy">{m.name[locale]}</h3>
              <p className="mx-auto mt-2 max-w-[26ch] text-ink-soft">{m.line[locale]}</p>
            </li>
          ))}
        </ul>

        <div className="mt-20 flex flex-col gap-8 rounded-[32px] bg-canopy p-8 text-ivory sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="script text-3xl text-ochre">{h.customTitle}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {CUSTOM.map((c) => <li key={c.key} className="rounded-full border border-ivory/20 px-4 py-2 text-sm text-ivory/90">{c.name[locale]}</li>)}
            </ul>
            <p className="mt-4 text-sm text-ivory/65">{HEALTHY.days[locale]} · {h.priced}</p>
          </div>
          <Link href={`${localePath(locale, "/healthy")}#build`} className="btn shrink-0 bg-ivory text-canopy hover:bg-ochre">{h.healthyCta} →</Link>
        </div>
      </div>
    </section>
  );
}
