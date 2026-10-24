import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import PageIntro from "@/components/PageIntro";
import { WhatsAppIcon } from "@/components/icons";
import { DAY_NAME, DISHES, MEAL_NAME, MSG, WEEKLY_MENU, localePath, wa, type Locale, plateAlt } from "@/lib/content";
import { GROUPS, GUIDE, GUIDE_TEXT, dayPath, servedAt } from "@/lib/guide";
import { t } from "@/lib/i18n";
import { dishesGraph, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props) {
  return pageMetadata("dishes", (await params).lang as Locale);
}

/* A guide to every dish on the menu — what it is in Kerala cooking, and exactly
   which day and meal ALBA MESS serves it (computed from the weekly menu). */
export default async function DishesPage({ params }: Props) {
  const locale = (await params).lang as Locale;
  const dict = t(locale);
  const g = GUIDE_TEXT[locale].dishes;
  return (
    <>
      <JsonLd data={dishesGraph(locale)} />
      <PageIntro eyebrow={g.eyebrow} title={<>{g.title[0]}<br /><em className="italic text-terracotta-ink">{g.title[1]}</em></>}>{g.lead}</PageIntro>

      <nav aria-label={g.jump} className="sticky top-[72px] z-30 border-b border-canopy/10 bg-ivory/95">
        <div className="wrap no-scrollbar flex gap-2 overflow-x-auto py-3">
          {GROUPS.map((x) => (
            <a key={x.id} href={`#${x.id}`} className="inline-flex min-h-11 shrink-0 items-center rounded-full border border-canopy/20 px-4 text-sm text-canopy transition hover:border-canopy hover:bg-canopy hover:text-ivory">{x.name[locale]}</a>
          ))}
        </div>
      </nav>

      {GROUPS.map((group) => (
        <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="scroll-mt-32 border-b border-canopy/10 py-16 sm:py-24">
          <div className="wrap">
            <h2 id={`${group.id}-title`} className="text-[clamp(2rem,4vw,3.2rem)]">{group.name[locale]}</h2>
            <p className="mt-4 max-w-xl text-ink-soft">{group.lead[locale]}</p>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {GUIDE.filter((e) => e.group === group.id).map((e) => {
                const served = servedAt(e);
                const first = served[0];
                const plate = WEEKLY_MENU.find((w) => w.day === first.day)!.plates[first.meal];
                return (
                  <article key={e.slug} id={e.slug} className="scroll-mt-36 grid grid-cols-[72px_1fr] gap-5 rounded-[24px] border border-canopy/10 bg-white/60 p-6 sm:grid-cols-[96px_1fr] sm:p-7">
                    <Image src={plate} alt={plateAlt(first.day, first.meal, locale)} width={900} height={900} sizes="96px" className="h-auto w-full drop-shadow-[0_8px_10px_rgba(16,41,31,.18)]" />
                    <div className="min-w-0">
                      <h3 className="font-serif text-2xl text-canopy">{e.name[locale]}</h3>
                      {locale === "ml" && <p className="alt-name" lang="en-IN">{e.name.en}</p>}
                      <p className="mt-3 leading-relaxed text-ink-soft">{e.about[locale]}</p>
                      <p className="mt-5 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-terracotta-ink">{g.served}</p>
                      <ul className="mt-2 space-y-1 text-[0.95rem]">
                        {served.map((s) => {
                          const others = s.dishes.filter((id) => !e.ids.includes(id));
                          return (
                            <li key={s.day + s.meal}>
                              <Link href={localePath(locale, dayPath(s.day))} className="inline-flex min-h-11 items-center gap-1.5 text-canopy underline decoration-canopy/25 underline-offset-4 hover:decoration-terracotta">
                                {DAY_NAME[s.day][locale]} · {MEAL_NAME[s.meal][locale]}
                              </Link>
                              {others.length > 0 && e.ids.length === 1 && <span className="text-ink-soft"> — {g.with} {others.map((id) => DISHES[id][locale]).join(", ")}</span>}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      <section className="py-16 sm:py-24">
        <div className="wrap flex flex-col gap-6 rounded-[28px] bg-paper p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <p className="max-w-xl text-ink-soft">{g.note}</p>
          <div className="flex flex-wrap gap-3">
            <Link href={localePath(locale, "/menu")} className="btn btn-outline">{dict.nav.menu}</Link>
            <a href={wa(MSG.general[locale])} target="_blank" rel="noopener" className="btn btn-primary"><WhatsAppIcon /> {dict.enquireWa}</a>
          </div>
        </div>
      </section>
    </>
  );
}
