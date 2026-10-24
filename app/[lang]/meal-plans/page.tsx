import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import PageIntro from "@/components/PageIntro";
import PlanCards from "@/components/PlanCards";
import PlanBuilder from "@/components/coast/PlanBuilder";
import Link from "next/link";
import { MEALS, MEAL_NAME, PLANS, completeSaving, localePath, rupee, separateTotal, type Locale } from "@/lib/content";
import { planPath } from "@/lib/plan-guide";
import Image from "next/image";
import { HEALTHY, HEALTHY_MEALS, HEALTHY_TEXT } from "@/lib/healthy";
import { t } from "@/lib/i18n";
import { pageMetadata, plansGraph } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props) {
  return pageMetadata("meal-plans", (await params).lang as Locale);
}

export default async function MealPlansPage({ params }: Props) {
  const locale = (await params).lang as Locale;
  const dict = t(locale);
  const d = dict.plans;
  return (
    <>
      <JsonLd data={plansGraph(locale)} />
      <PageIntro eyebrow={d.eyebrow} title={<>{d.title[0]}<br /><em className="italic text-terracotta-ink">{d.title[1]}</em></>}>{d.lead}</PageIntro>
      <PlanBuilder locale={locale} />

      <section className="py-20 sm:py-24">
        <div className="wrap">
          <PlanCards locale={locale} />
          {/* the Healthy line, side by side with the Kerala plans */}
          <Link href={`${localePath(locale, "/healthy")}#build`} className="group mt-5 flex flex-col gap-6 overflow-hidden rounded-[28px] bg-sage-soft p-7 transition hover:-translate-y-1 hover:shadow-[0_24px_50px_-32px_rgba(41,44,38,.45)] sm:p-9 md:flex-row md:items-center">
            <span className="flex -space-x-4">
              {HEALTHY_MEALS.map((m) => <span key={m.plate} className="relative block h-20 w-20"><Image src={m.plate} alt={`${m.name[locale]} — ALBA MESS ${HEALTHY.name[locale]}`} fill sizes="80px" className="object-contain" /></span>)}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#4A6741]">{HEALTHY.days[locale]} · {HEALTHY.words[locale].join(" · ")}</span>
              <span className="caps mt-2 block text-[1.9rem] leading-none text-canopy">{HEALTHY.name[locale]}</span>
              <span className="mt-2 block text-ink-soft">{HEALTHY_TEXT[locale].priced}. {HEALTHY_TEXT[locale].priceNote}</span>
            </span>
            <span className="btn btn-primary shrink-0">{HEALTHY_TEXT[locale].healthyCta} →</span>
          </Link>
          <p className="mt-6 text-sm text-ink-soft">{dict.notBooking}</p>
        </div>
      </section>

      <section aria-labelledby="compare-title" className="bg-paper py-20 sm:py-28">
        <div className="wrap">
          <p className="eyebrow">{d.glanceEyebrow}</p>
          <h2 id="compare-title" className="mt-5 text-4xl sm:text-5xl">{d.glanceTitle}</h2>
          <div className="mt-12 overflow-x-auto rounded-[24px] border border-canopy/12 bg-ivory">
            <table className="w-full min-w-[640px] text-left">
              <caption className="sr-only">{d.tableCaption}</caption>
              <thead>
                <tr className="border-b border-canopy/12">
                  <th scope="col" className="px-6 py-5 text-sm font-semibold text-ink-soft">{d.plan}</th>
                  {MEALS.map((m) => <th key={m} scope="col" className="px-6 py-5 text-sm font-semibold text-ink-soft">{MEAL_NAME[m][locale]}</th>)}
                  <th scope="col" className="px-6 py-5 text-right text-sm font-semibold text-ink-soft">{d.perMonthCol}</th>
                </tr>
              </thead>
              <tbody>
                {PLANS.map((p) => (
                  <tr key={p.id} className={`border-b border-canopy/8 last:border-0 ${p.complete ? "bg-canopy/[.04]" : ""}`}>
                    <th scope="row" className="px-6 py-5 font-serif text-xl font-medium text-canopy"><Link href={localePath(locale, planPath(p.id))} className="underline decoration-canopy/20 underline-offset-[6px] hover:decoration-terracotta">{p.name[locale]}</Link></th>
                    {MEALS.map((m) => (
                      <td key={m} className="px-6 py-5">
                        {p.meals.includes(m)
                          ? <span className="inline-block h-2.5 w-2.5 rounded-full bg-terracotta" aria-label={d.included} role="img" />
                          : <span className="text-ink-soft/50" aria-label={d.notIncluded} role="img">—</span>}
                      </td>
                    ))}
                    <td className="px-6 py-5 text-right font-serif text-xl tabular-nums text-canopy">{rupee(p.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 text-sm text-ink-soft">{d.sepNote(rupee(separateTotal), rupee(separateTotal - completeSaving))}</p>
        </div>
      </section>

      <section aria-labelledby="how-title" className="py-20 sm:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="eyebrow">{d.howEyebrow}</p>
            <h2 id="how-title" className="mt-5 text-4xl sm:text-5xl">{d.howTitle}</h2>
          </div>
          <ol className="grid gap-px overflow-hidden rounded-[24px] border border-canopy/12 bg-canopy/12 sm:grid-cols-3">
            {d.steps.map(([title, body], i) => (
              <li key={title} className="bg-ivory p-7" data-reveal style={{ ["--d" as string]: i }}>
                <span className="font-serif text-4xl text-terracotta">{i + 1}</span>
                <h3 className="mt-4 text-2xl">{title}</h3>
                <p className="mt-2 text-[0.95rem] text-ink-soft">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="grain bg-paper py-20 sm:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="eyebrow">{d.faqEyebrow}</p>
            <h2 id="faq-title" className="mt-5 text-4xl sm:text-5xl">{d.faqTitle}</h2>
          </div>
          <Faq locale={locale} />
        </div>
      </section>
    </>
  );
}
