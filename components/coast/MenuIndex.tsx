"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { WhatsAppIcon } from "@/components/icons";
import { DAY_NAME, DISHES, MEAL_NAME, MSG, PLANS, SITE, WEEKLY_MENU, localePath, rupee, tel, wa, type Locale } from "@/lib/content";
import { GUIDE, LONG_FAQ } from "@/lib/guide";
import { NAV_ITEMS, t } from "@/lib/i18n";
import { mealNow, todayInKochi } from "@/lib/today";

type Key = (typeof NAV_ITEMS)[number]["key"];

/* The full-screen index. Pointing at (or tabbing to) a page shows a picture of
   it and a one-line teaser on the right; the other rows step back. A live line
   says what's being served in Kochi right now. Only opacity and transform move —
   no filters — so it stays smooth. On phones the teasers sit under each row. */
export default function MenuIndex({ locale, path, other, reduce }: { locale: Locale; path: string; other: Locale; reduce: boolean }) {
  const d = t(locale);
  const L = d.coast.live;
  const current = NAV_ITEMS.findIndex((n) => (n.href === "/" ? path === "/" : path.startsWith(n.href)));
  const [hover, setHover] = useState<number | null>(null);
  const active = hover ?? Math.max(0, current);

  // Computed once per opening: today in Kochi and the meal that's on now.
  const live = useMemo(() => {
    const { day, isSunday, menu } = todayInKochi();
    const { meal } = mealNow();
    if (isSunday) return { tag: L.closed, text: `${L.mondayTag(DAY_NAME.Monday[locale], MEAL_NAME.Breakfast[locale])}: ${WEEKLY_MENU[0].meals.Breakfast.map((id) => DISHES[id][locale]).join(", ")}`, plate: WEEKLY_MENU[0].plates.Breakfast };
    return { tag: L.today(MEAL_NAME[meal][locale]), text: menu.meals[meal].map((id) => DISHES[id][locale]).join(", "), plate: menu.plates[meal], day };
  }, [L, locale]);

  const minPrice = Math.min(...PLANS.map((p) => p.price));
  const preview: Record<Key, { src: string; plate?: boolean; teaser: string }> = {
    home: { src: "/scenery/leaves.webp", teaser: locale === "ml" ? "ഇന്നത്തെ മേശ, ഒരുക്കി വച്ചിരിക്കുന്നു" : "The table, set for today" },
    menu: { src: live.plate, plate: true, teaser: locale === "ml" ? "ആറു ദിവസം, പതിനെട്ട് നേരം" : "Six days, eighteen meals" },
    plans: { src: "/meals/wednesday-lunch.webp", plate: true, teaser: locale === "ml" ? `മാസം ${rupee(minPrice)} മുതൽ` : `From ${rupee(minPrice)} a month` },
    healthy: { src: "/healthy/plate-bowl.webp", plate: true, teaser: locale === "ml" ? "എല്ലാം നിങ്ങളുടെ ഇഷ്ടത്തിന്" : "Everything customisable" },
    areas: { src: "/scenery/water.webp", teaser: locale === "ml" ? "ആലുവ മുതൽ പാലാരിവട്ടം വരെ" : "Aluva to Palarivattom" },
    dishes: { src: "/meals/tuesday-breakfast.webp", plate: true, teaser: locale === "ml" ? `${GUIDE.length} വിഭവങ്ങൾ, വിശദമായി` : `${GUIDE.length} dishes, explained` },
    faq: { src: "/meals/monday-breakfast.webp", plate: true, teaser: locale === "ml" ? `${LONG_FAQ.length} ചോദ്യങ്ങൾ, ഉത്തരങ്ങളോടെ` : `${LONG_FAQ.length} questions, answered` },
    about: { src: "/scenery/kitchen.webp", teaser: d.taglineLocal },
    contact: { src: "/scenery/sky.webp", teaser: SITE.phoneDisplay },
  };

  return (
    <div className="mx-auto grid max-w-[1600px] gap-12 px-5 pb-16 sm:px-10 lg:grid-cols-[1fr_minmax(300px,380px)] lg:gap-16">
      <ul className="group/list" onMouseLeave={() => setHover(null)}>
        {NAV_ITEMS.map((n, i) => (
          <motion.li key={n.href} initial={reduce ? false : { opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduce ? 0 : 0.25 + i * 0.05, duration: 0.6, ease: [0.22, 0.8, 0.24, 1] }}>
            <Link href={localePath(locale, n.href)} aria-current={i === current ? "page" : undefined}
              onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)}
              className="group relative flex items-center gap-5 border-b border-ivory/10 py-2.5 transition-opacity duration-500 lg:group-hover/list:opacity-40 lg:hover:!opacity-100 lg:focus-visible:!opacity-100">
              <span className="w-8 shrink-0 text-xs tabular-nums text-ivory/40 transition-colors duration-300 group-hover:text-ochre group-aria-[current=page]:text-ochre">0{i + 1}</span>
              <span className="min-w-0">
                <span className="caps block text-[clamp(1.8rem,min(6vw,calc(7.2vh-1.5rem)),4.6rem)] leading-none transition-[transform,color] duration-500 ease-(--ease-alba) group-hover:translate-x-4 group-hover:text-ochre group-aria-[current=page]:text-ochre">{d.nav[n.key]}</span>
                <span className="mt-1.5 block text-[0.8rem] text-ivory/50 lg:hidden">{preview[n.key].teaser}</span>
              </span>
              {/* arrow slides in from the left */}
              <svg viewBox="0 0 24 24" aria-hidden="true" className="ml-auto hidden h-7 w-7 shrink-0 -translate-x-4 text-ochre opacity-0 transition duration-500 ease-(--ease-alba) group-hover:translate-x-0 group-hover:opacity-100 lg:block" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h16M14 6l6 6-6 6" /></svg>
              {/* a gold line sweeps under the row */}
              <span aria-hidden="true" className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-ochre transition-transform duration-700 ease-(--ease-alba) group-hover:scale-x-100" />
            </Link>
          </motion.li>
        ))}
      </ul>

      <motion.div initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduce ? 0 : 0.55, duration: 0.7 }}
        className="flex flex-col gap-8 lg:justify-between">
        {/* preview: every picture is stacked and cross-faded, so swapping is instant */}
        <div className="hidden lg:block" aria-hidden="true">
          <div className="relative aspect-[4/3] w-full">
            {NAV_ITEMS.map((n, i) => {
              const pv = preview[n.key];
              const on = i === active;
              return (
                <div key={n.key} className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-(--ease-alba) will-change-transform ${on ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"}`}>
                  {pv.plate ? (
                    <div className="relative mx-auto h-full">
                      <div className="absolute inset-[8%_14%] rounded-full bg-[radial-gradient(closest-side,rgba(0,0,0,.45),transparent)] translate-y-[4%]" />
                      <Image src={pv.src} alt="" fill sizes="380px" className={`object-contain transition-transform duration-[1200ms] ease-(--ease-alba) ${on ? "rotate-0" : "-rotate-12"}`} />
                    </div>
                  ) : (
                    <Image src={pv.src} alt="" fill sizes="380px" className="rounded-[24px] object-cover" />
                  )}
                </div>
              );
            })}
          </div>
          <div className="mt-5 flex items-baseline justify-between gap-4 border-t border-ivory/15 pt-4">
            <p className="caps text-xl text-ivory">{d.nav[NAV_ITEMS[active].key]}</p>
            <p className="script text-2xl text-ochre">{preview[NAV_ITEMS[active].key].teaser}</p>
          </div>
        </div>

        <div className="space-y-5">
          <Link href={localePath(locale, "/menu")} className="group flex items-center gap-4 rounded-2xl border border-ivory/12 p-3 pr-5 transition hover:border-ochre/60">
            <span className="relative h-14 w-14 shrink-0">
              <Image src={live.plate} alt="" fill sizes="56px" className="object-contain" />
            </span>
            <span className="min-w-0">
              <span className="flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ochre">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  {!reduce && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ochre opacity-60" />}
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-ochre" />
                </span>
                {live.tag}
              </span>
              <span className="mt-1 block truncate text-sm text-ivory/85 group-hover:text-ivory">{live.text}</span>
            </span>
          </Link>
          <a href={wa(MSG.general[locale])} target="_blank" rel="noopener" className="flex min-h-12 items-center justify-center gap-2.5 bg-ivory px-6 text-[0.75rem] font-semibold uppercase tracking-[0.22em] text-canopy transition hover:bg-ochre"><WhatsAppIcon width={18} height={18} /> {d.enquireWa}</a>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <a href={tel} className="inline-flex min-h-11 items-center font-serif text-3xl transition-colors hover:text-ochre">{SITE.phoneDisplay}</a>
            <Link href={localePath(other, path)} lang={other === "ml" ? "ml-IN" : "en-IN"} className="inline-flex min-h-11 items-center border-b border-ivory/30 text-sm transition-colors hover:border-ochre hover:text-ochre">{d.otherLang}</Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
