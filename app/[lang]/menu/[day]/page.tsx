import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import PageIntro from "@/components/PageIntro";
import { WhatsAppIcon } from "@/components/icons";
import { DAY_NAME, DISHES, MEALS, MEAL_NAME, PLANS, WEEKLY_MENU, MSG, localePath, rupee, wa, type Locale } from "@/lib/content";
import { DAY_SLUG, GUIDE_TEXT, dayFromSlug, dayPath, daySummary, guideFor, leadDish } from "@/lib/guide";
import { t } from "@/lib/i18n";
import { planPath } from "@/lib/plan-guide";
import { dayGraph, dayMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string; day: string }> };

export function generateStaticParams() {
  return Object.values(DAY_SLUG).map((day) => ({ day }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { lang, day } = await params;
  const d = dayFromSlug(day);
  return d ? dayMetadata(d, lang as Locale) : {};
}

/* One day of the weekly menu: its three meals, what each dish is, and links to
   the neighbouring days. Everything comes from WEEKLY_MENU and the dish guide. */
export default async function DayPage({ params }: Props) {
  const { lang, day: slug } = await params;
  const locale = lang as Locale;
  const day = dayFromSlug(slug);
  if (!day) notFound();
  const dict = t(locale);
  const g = GUIDE_TEXT[locale].day;
  const w = WEEKLY_MENU.find((x) => x.day === day)!;
  const i = WEEKLY_MENU.indexOf(w);
  const prev = WEEKLY_MENU[i - 1]?.day, next = WEEKLY_MENU[i + 1]?.day;
  const name = DAY_NAME[day][locale];
  const [t1, t2] = g.title(name);

  return (
    <>
      <JsonLd data={dayGraph(day, locale)} />
      <PageIntro eyebrow={g.eyebrow(name)} title={<>{t1}<br /><em className="italic text-terracotta-ink">{t2}</em></>}>{daySummary(day, locale)}</PageIntro>

      <section className="py-16 sm:py-24" aria-label={g.whatIs}>
        <div className="wrap space-y-6">
          {MEALS.map((m) => {
            const plan = PLANS.find((p) => !p.complete && p.meals[0] === m)!;
            return (
              <article key={m} id={m.toLowerCase()} className="grid gap-8 rounded-[28px] border border-canopy/10 bg-white/60 p-6 sm:p-10 md:grid-cols-[220px_1fr] md:gap-12">
                <Image src={w.plates[m]} alt={`${name} ${MEAL_NAME[m][locale]} — ${w.meals[m].map((id) => DISHES[id][locale]).join(", ")}`}
                  width={900} height={900} sizes="(min-width: 768px) 220px, 60vw" className="mx-auto h-auto w-[60vw] max-w-[220px] drop-shadow-[0_14px_18px_rgba(16,41,31,.2)]" />
                <div>
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-terracotta-ink">{dict.times[m]}</p>
                  <h2 className="mt-2 text-[clamp(2rem,4vw,3rem)]">{MEAL_NAME[m][locale]}</h2>
                  <p className="mt-3 font-serif text-xl text-canopy">{w.meals[m].map((id) => DISHES[id][locale]).join(" · ")}</p>
                  <dl className="mt-6 space-y-4">
                    {/* one explanation per guide entry (the rice meal's parts share one) */}
                    {w.meals[m].map((id) => guideFor(id)).filter((e, k, a) => e && a.indexOf(e) === k).map((e) => (
                      <div key={e!.slug}>
                        <dt className="font-semibold text-ink">{e!.name[locale]}</dt>
                        <dd className="mt-1 leading-relaxed text-ink-soft">
                          {e!.about[locale]}{" "}
                          <Link href={`${localePath(locale, "/dishes")}#${e!.slug}`} className="whitespace-nowrap text-canopy underline decoration-canopy/25 underline-offset-4 hover:decoration-terracotta">{g.guideLink} →</Link>
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-6 text-sm text-ink-soft">
                    <Link href={localePath(locale, planPath(plan.id))} className="link-arrow min-h-11">{g.planFor(MEAL_NAME[m][locale])} · {rupee(plan.price)} {dict.perMonth}</Link>
                  </p>
                </div>
              </article>
            );
          })}
          <p className="text-sm text-ink-soft">{g.note}</p>
        </div>
      </section>

      <section aria-labelledby="week-title" className="border-t border-canopy/10 bg-paper py-16 sm:py-20">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="week-title" className="text-[clamp(1.8rem,3.4vw,2.6rem)]">{g.week}</h2>
            <div className="flex gap-3">
              {prev && <Link href={localePath(locale, dayPath(prev))} rel="prev" className="btn btn-outline">← {DAY_NAME[prev][locale]}</Link>}
              {next && <Link href={localePath(locale, dayPath(next))} rel="next" className="btn btn-outline">{DAY_NAME[next][locale]} →</Link>}
            </div>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {WEEKLY_MENU.filter((x) => x.day !== day).map((x) => (
              <li key={x.day}>
                <Link href={localePath(locale, dayPath(x.day))} className="block rounded-2xl border border-canopy/10 bg-ivory p-5 transition hover:border-canopy/40">
                  <span className="font-serif text-xl text-canopy">{DAY_NAME[x.day][locale]}</span>
                  <span className="mt-1 block text-sm text-ink-soft">{MEALS.map((m) => DISHES[leadDish(x.meals[m])][locale]).join(" · ")}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href={localePath(locale, "/menu")} className="btn btn-outline">{dict.nav.menu}</Link>
            <a href={wa(MSG.general[locale])} target="_blank" rel="noopener" className="btn btn-primary"><WhatsAppIcon /> {dict.enquireWa}</a>
          </div>
        </div>
      </section>
    </>
  );
}
