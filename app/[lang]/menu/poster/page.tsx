import Image from "next/image";
import DishArt from "@/components/DishArt";
import PrintButton from "@/components/PrintButton";
import Rings from "@/components/Rings";
import { DAY_NAME, DISHES, MEALS, MEAL_NAME, PLANS, SITE, WEEKLY_MENU, leadArt, rupee, type Locale } from "@/lib/content";
import { t } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props) {
  return pageMetadata("poster", (await params).lang as Locale);
}

/* An A4 poster of the week — for office, hostel and kitchen walls. Both
   languages sit on the poster itself (the page's language leads), so one
   printout serves everyone. */
export default async function PosterPage({ params }: Props) {
  const locale = (await params).lang as Locale;
  const bilingual = locale === "ml"; // the English poster is English-only; the Malayalam one adds English underneath
  const d = t(locale);

  return (
    <>
      <section className="py-12 print:hidden">
        <div className="wrap flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl sm:text-5xl">{d.poster.title}</h1>
            <p className="mt-3 max-w-lg text-ink-soft">{d.poster.lead}</p>
          </div>
          <PrintButton label={d.poster.print} />
        </div>
      </section>

      <div className="pb-24 print:p-0">
        <p className="wrap mb-4 text-[0.8rem] text-ink-soft sm:hidden print:hidden">{d.poster.swipe}</p>
        {/* The sheet: A4 proportions on screen, exactly one A4 page in print. On a phone it keeps a
            readable 720px width and scrolls sideways, rather than shrinking the type to ~5px. */}
        <div className="max-sm:overflow-x-auto max-sm:overscroll-x-contain max-sm:px-5 max-sm:pb-4 print:overflow-visible print:p-0" tabIndex={0} role="region" aria-label={d.poster.title}>
        <article className="poster relative mx-auto aspect-[210/297] w-[min(100%-2.5rem,820px)] max-sm:w-[720px] max-sm:max-w-none overflow-hidden bg-ivory text-ink shadow-[0_40px_80px_-40px_rgba(16,41,31,.5)] ring-1 ring-canopy/10 print:w-full print:shadow-none print:ring-0"
          style={{ containerType: "inline-size" }}>
          <div className="flex h-full flex-col p-[5cqw]">
            <header className="relative -m-[5cqw] mb-[3cqw] overflow-hidden bg-canopy px-[5cqw] pb-[3.2cqw] pt-[3.6cqw] text-ivory print-exact">
              <Rings variant="sun" className="absolute -bottom-1 right-[-6cqw] w-[48cqw] text-ivory/10" />
              <div className="relative flex items-center gap-[3cqw]">
                <Image src="/alba-lockup.png" alt="ALBA MESS" width={160} height={160} className="h-auto w-[13cqw]" />
                <div>
                  <p className="font-serif text-[5.4cqw] leading-tight">{locale === "ml" ? "ആഴ്ചയിലെ മെനു" : "Weekly Menu"}</p>
                  <p className="text-[1.9cqw] text-ivory/70">{bilingual ? <><span lang="en-IN">Weekly Menu</span> · തിങ്കൾ മുതൽ ശനി വരെ</> : "Monday to Saturday"}</p>
                </div>
              </div>
            </header>

            {/* column heads */}
            <div className="grid grid-cols-[15cqw_1fr_1fr_1fr] gap-[1.6cqw] border-b border-canopy/20 pb-[1.2cqw] text-[1.55cqw] font-semibold text-terracotta-ink">
              <span />
              {MEALS.map((m) => <span key={m}>{MEAL_NAME[m][locale]}{bilingual && <span className="font-normal text-ink-soft"> · {MEAL_NAME[m].en}</span>}</span>)}
            </div>

            <ol className="flex flex-1 flex-col divide-y divide-canopy/12">
              {WEEKLY_MENU.map((w) => (
                <li key={w.day} className="grid flex-1 grid-cols-[15cqw_1fr_1fr_1fr] items-center gap-[1.6cqw] py-[0.9cqw]">
                  <div>
                    <p className="font-serif text-[2.6cqw] leading-tight text-canopy">{DAY_NAME[w.day][locale]}</p>
                    {bilingual && <p className="text-[1.45cqw] text-ink-soft">{DAY_NAME[w.day].en}</p>}
                  </div>
                  {MEALS.map((m) => (
                    <div key={m} className="flex items-start gap-[1cqw]">
                      <DishArt art={leadArt(w.meals[m])} accent="#C87552" className="h-[5cqw] w-[5cqw] shrink-0 text-canopy" />
                      <div className="min-w-0">
                        <p className="text-[1.62cqw] leading-snug text-ink">{w.meals[m].map((id) => DISHES[id][locale]).join(", ")}</p>
                        {bilingual && <p className="mt-[0.2cqw] text-[1.3cqw] leading-snug text-ink-soft">{w.meals[m].map((id) => DISHES[id].en).join(", ")}</p>}
                      </div>
                    </div>
                  ))}
                </li>
              ))}
            </ol>

            <footer className="-mx-[5cqw] -mb-[5cqw] mt-[2cqw] grid grid-cols-[1.3fr_1fr] items-center gap-[3cqw] bg-paper px-[5cqw] py-[3cqw] print-exact">
              <div>
                <p className="text-[1.5cqw] font-semibold text-terracotta-ink">{d.poster.plansLine}</p>
                <p className="mt-[0.6cqw] grid grid-cols-2 gap-x-[2cqw] gap-y-[0.3cqw] text-[1.75cqw] text-ink">
                  {PLANS.map((p) => <span key={p.id}>{p.name[locale]} <b className="font-serif font-semibold text-canopy">{rupee(p.price)}</b></span>)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[1.5cqw] font-semibold text-terracotta-ink">{d.poster.enquiries}</p>
                <p className="font-serif text-[3.6cqw] leading-tight text-canopy">{SITE.phoneDisplay}</p>
                <p lang="en" className="text-[1.2cqw] uppercase tracking-[0.25em] text-ink-soft">{SITE.tagline}</p>
              </div>
            </footer>
          </div>
        </article>
        </div>
      </div>
    </>
  );
}
