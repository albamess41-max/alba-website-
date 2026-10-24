import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import MenuExplorer from "@/components/MenuExplorer";
import PageIntro from "@/components/PageIntro";
import ShareCard from "@/components/ShareCard";
import { WhatsAppIcon } from "@/components/icons";
import { DAY_NAME, MSG, WEEKLY_MENU, localePath, wa, type Locale } from "@/lib/content";
import { GUIDE_TEXT, dayPath, dayTitle } from "@/lib/guide";
import { t } from "@/lib/i18n";
import { menuGraph, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props) {
  return pageMetadata("menu", (await params).lang as Locale);
}

export default async function MenuPage({ params }: Props) {
  const locale = (await params).lang as Locale;
  const d = t(locale).menu;
  return (
    <>
      <JsonLd data={menuGraph(locale)} />
      <PageIntro eyebrow={d.eyebrow} title={<>{d.title[0]}<br /><em className="italic text-terracotta-ink">{d.title[1]}</em></>}>
        {d.lead}
      </PageIntro>

      <section className="py-20 sm:py-28">
        <div className="wrap">
          <MenuExplorer locale={locale} />
          <div className="mt-20 flex flex-col gap-6 rounded-[28px] bg-paper p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <p className="max-w-xl text-ink-soft">
              <strong className="font-semibold text-canopy">{d.confirm}</strong> {d.confirmRest} {t(locale).coast.photosNote}
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={wa(MSG.general[locale])} target="_blank" rel="noopener" className="btn btn-primary"><WhatsAppIcon /> {d.askWa}</a>
              <Link href={localePath(locale, "/menu/poster")} className="btn btn-outline">{d.printable}</Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="days-title" className="border-t border-canopy/10 bg-paper py-16 sm:py-20">
        <div className="wrap">
          <h2 id="days-title" className="text-[clamp(1.8rem,3.4vw,2.6rem)]">{GUIDE_TEXT[locale].day.dayPages}</h2>
          <p className="mt-3 max-w-xl text-ink-soft">{GUIDE_TEXT[locale].day.dayPagesLead}</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {WEEKLY_MENU.map((w) => (
              <li key={w.day}>
                <Link href={localePath(locale, dayPath(w.day))} className="block rounded-2xl border border-canopy/10 bg-ivory p-5 transition hover:border-canopy/40">
                  <span className="font-serif text-xl text-canopy">{DAY_NAME[w.day][locale]}</span>
                  <span className="mt-1 block text-sm text-ink-soft">{dayTitle(w.day, locale).split(" — ")[1]}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-ink-soft">
            <Link href={localePath(locale, "/dishes")} className="link-arrow min-h-11">{t(locale).nav.dishes}</Link>
            <span className="mx-3 text-ink-soft/40">·</span>
            <Link href={localePath(locale, "/faq")} className="link-arrow min-h-11">{t(locale).nav.faq}</Link>
          </p>
        </div>
      </section>

      <section id="share" className="on-dark grain scroll-mt-20 bg-canopy py-20 sm:py-28">
        <div className="wrap">
          <ShareCard locale={locale} />
        </div>
      </section>
    </>
  );
}
