import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import PageIntro from "@/components/PageIntro";
import { WhatsAppIcon } from "@/components/icons";
import { DAY_NAME, DISHES, MEALS, MEAL_NAME, MSG, PLANS, WEEKLY_MENU, completeSaving, localePath, plateAlt, rupee, separateTotal, wa, type Locale } from "@/lib/content";
import { dayPath } from "@/lib/guide";
import { PLAN_IDS, PLAN_TEXT, planById, planFaq, planName, planPath } from "@/lib/plan-guide";
import { t } from "@/lib/i18n";
import { planGraph, planMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string; plan: string }> };

export function generateStaticParams() {
  return PLAN_IDS.map((plan) => ({ plan }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { lang, plan } = await params;
  const p = planById(plan);
  return p ? planMetadata(p, lang as Locale) : {};
}

/* One plan: its price, exactly what it brings on each of the six days, how it
   compares with the other plans, and its own questions. */
export default async function PlanPage({ params }: Props) {
  const { lang, plan: id } = await params;
  const locale = lang as Locale;
  const p = planById(id);
  if (!p) notFound();
  const dict = t(locale);
  const x = PLAN_TEXT[locale];
  const meals = MEALS.filter((m) => p.meals.includes(m));
  const name = planName(p, locale);

  return (
    <>
      <JsonLd data={planGraph(p, locale)} />
      <PageIntro eyebrow={`${x.eyebrow} · ${p.name[locale]}`} title={<>{name}<br /><em className="italic text-terracotta-ink">{rupee(p.price)} {x.perMonth}</em></>}>
        {p.summary[locale]}
      </PageIntro>

      <section className="py-16 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-16">
          <div>
            <h2 className="text-[clamp(2rem,4vw,3rem)]">{x.week}</h2>
            <ol className="mt-8 divide-y divide-canopy/10 border-y border-canopy/10">
              {WEEKLY_MENU.map((w) => (
                <li key={w.day} className="grid gap-4 py-6 sm:grid-cols-[150px_1fr] sm:gap-8">
                  <Link href={localePath(locale, dayPath(w.day))} className="inline-flex min-h-11 items-center self-start font-serif text-2xl text-canopy underline decoration-canopy/20 underline-offset-[6px] hover:decoration-terracotta">{DAY_NAME[w.day][locale]}</Link>
                  <div className="space-y-4">
                    {meals.map((m) => (
                      <div key={m} className="flex items-center gap-4">
                        <Image src={w.plates[m]} alt={plateAlt(w.day, m, locale)} width={900} height={900} sizes="64px" className="h-14 w-14 shrink-0 drop-shadow-[0_6px_8px_rgba(16,41,31,.18)] sm:h-16 sm:w-16" />
                        <div className="min-w-0">
                          {meals.length > 1 && <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-terracotta-ink">{MEAL_NAME[m][locale]}</p>}
                          <p className="leading-snug text-ink">{w.meals[m].map((d) => DISHES[d][locale]).join(", ")}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-ink-soft">{dict.coast.photosNote}</p>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[28px] bg-canopy p-8 text-ivory">
              <p className="font-serif text-[3rem] leading-none tabular-nums">{rupee(p.price)}</p>
              <p className="mt-2 text-ivory/70">{x.perMonth} · {x.covers}</p>
              {p.complete && <p className="mt-4 text-[0.9rem] text-ochre">{dict.plans.saving(rupee(completeSaving), rupee(separateTotal))}</p>}
              <a href={wa(MSG.plan(p, locale))} target="_blank" rel="noopener" className="btn btn-warm mt-8 w-full"><WhatsAppIcon width={18} height={18} /> {dict.enquireWa}</a>
              <p className="mt-4 text-[0.8rem] leading-relaxed text-ivory/60">{dict.notBooking}</p>
            </div>
            <div className="mt-6 rounded-[28px] border border-canopy/10 p-7">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-terracotta-ink">{x.others}</p>
              <ul className="mt-3">
                {PLANS.filter((o) => o.id !== p.id).map((o) => (
                  <li key={o.id}>
                    <Link href={localePath(locale, planPath(o.id))} className="flex min-h-11 items-center justify-between gap-4 border-b border-canopy/8 text-canopy last:border-0 hover:text-terracotta-ink">
                      <span>{planName(o, locale)}</span><span className="font-serif tabular-nums">{rupee(o.price)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={localePath(locale, "/meal-plans")} className="link-arrow mt-4 min-h-11">{x.allPlans}</Link>
            </div>
          </aside>
        </div>
      </section>

      <section aria-labelledby="plan-faq" className="border-t border-canopy/10 bg-paper py-16 sm:py-24">
        <div className="wrap">
          <h2 id="plan-faq" className="text-[clamp(2rem,4vw,3rem)]">{x.questions}</h2>
          <div className="mt-8 max-w-3xl divide-y divide-canopy/10 border-y border-canopy/10">
            {planFaq(p, locale).map((f) => (
              <article key={f.q} className="py-7">
                <h3 className="font-serif text-[1.4rem] leading-snug text-canopy">{f.q}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{f.a}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-sm text-ink-soft">
            <Link href={localePath(locale, "/how-it-works")} className="link-arrow min-h-11">{x.howLink}</Link>
            <span className="mx-3 text-ink-soft/40">·</span>
            <Link href={localePath(locale, "/faq")} className="link-arrow min-h-11">{dict.nav.faq}</Link>
            <span className="mx-3 text-ink-soft/40">·</span>
            <Link href={localePath(locale, "/menu")} className="link-arrow min-h-11">{dict.nav.menu}</Link>
          </p>
        </div>
      </section>
    </>
  );
}
