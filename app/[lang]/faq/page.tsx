import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import PageIntro from "@/components/PageIntro";
import { WhatsAppIcon } from "@/components/icons";
import { MSG, SITE, localePath, tel, wa, type Locale } from "@/lib/content";
import { FAQ_GROUPS, GUIDE_TEXT, LONG_FAQ } from "@/lib/guide";
import { t } from "@/lib/i18n";
import { faqGraph, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props) {
  return pageMetadata("faq", (await params).lang as Locale);
}

/* Every question answered from the site's own data. Questions and answers are
   plain visible text (not hidden in accordions) so readers, search engines and
   answer engines all see the same thing. */
export default async function FaqPage({ params }: Props) {
  const locale = (await params).lang as Locale;
  const dict = t(locale);
  const f = GUIDE_TEXT[locale].faq;
  return (
    <>
      <JsonLd data={faqGraph(locale)} />
      <PageIntro eyebrow={f.eyebrow} title={<>{f.title[0]}<br /><em className="italic text-terracotta-ink">{f.title[1]}</em></>}>{f.lead}</PageIntro>

      <div className="wrap grid gap-12 py-16 sm:py-24 lg:grid-cols-[260px_1fr] lg:gap-20">
        <nav aria-label={f.eyebrow} className="lg:sticky lg:top-28 lg:self-start">
          <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
            {FAQ_GROUPS.map((g) => (
              <li key={g.id}><a href={`#${g.id}`} className="inline-flex min-h-11 items-center rounded-full border border-canopy/20 px-4 text-sm text-canopy transition hover:bg-canopy hover:text-ivory lg:rounded-none lg:border-0 lg:border-l-2 lg:border-canopy/15 lg:px-5 lg:hover:bg-transparent lg:hover:text-terracotta-ink">{g.name[locale]}</a></li>
            ))}
          </ul>
        </nav>

        <div className="space-y-20">
          {FAQ_GROUPS.map((g) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-28">
              <h2 id={`${g.id}-title`} className="text-[clamp(2rem,4vw,3rem)]">{g.name[locale]}</h2>
              <div className="mt-8 divide-y divide-canopy/10 border-y border-canopy/10">
                {LONG_FAQ.filter((q) => q.group === g.id).map((q) => (
                  <article key={q.q.en} className="py-7">
                    <h3 className="font-serif text-[1.45rem] leading-snug text-canopy">{q.q[locale]}</h3>
                    <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">{q.a[locale]}</p>
                  </article>
                ))}
              </div>
            </section>
          ))}

          <section className="flex flex-col gap-6 rounded-[28px] bg-canopy p-8 text-ivory sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <h2 className="text-3xl text-ivory">{f.more}</h2>
              <p className="mt-3 text-ivory/75">{f.moreBody}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={wa(MSG.general[locale])} target="_blank" rel="noopener" className="btn bg-ivory text-canopy hover:bg-ochre"><WhatsAppIcon /> {dict.enquireWa}</a>
              <a href={tel} className="btn border border-ivory/30 text-ivory hover:border-ivory">{SITE.phoneDisplay}</a>
            </div>
          </section>
          <p className="text-sm text-ink-soft">
            <Link href={localePath(locale, "/menu")} className="link-arrow min-h-11">{dict.nav.menu}</Link>
            <span className="mx-3 text-ink-soft/40">·</span>
            <Link href={localePath(locale, "/dishes")} className="link-arrow min-h-11">{dict.nav.dishes}</Link>
            <span className="mx-3 text-ink-soft/40">·</span>
            <Link href={localePath(locale, "/meal-plans")} className="link-arrow min-h-11">{dict.nav.plans}</Link>
          </p>
        </div>
      </div>
    </>
  );
}
