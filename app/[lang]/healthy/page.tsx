import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import PageIntro from "@/components/PageIntro";
import HealthyBuilder from "@/components/coast/HealthyBuilder";
import { MEAL_NAME, localePath, type Locale } from "@/lib/content";
import { CUSTOM, HEALTHY, HEALTHY_FAQ, HEALTHY_MEALS, HEALTHY_TEXT } from "@/lib/healthy";
import { t } from "@/lib/i18n";
import { healthyGraph, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props) {
  return pageMetadata("healthy", (await params).lang as Locale);
}

/* ALBA MESS Healthy Meals: the three meals, the five ways to customise, the
   plan builder (a WhatsApp request, priced by the team) and its questions. */
export default async function HealthyPage({ params }: Props) {
  const locale = (await params).lang as Locale;
  const d = t(locale);
  const h = HEALTHY_TEXT[locale];
  return (
    <>
      <JsonLd data={healthyGraph(locale)} />
      <PageIntro eyebrow={h.eyebrow} title={<>{h.title[0]}<br /><em className="italic text-terracotta-ink">{h.title[1]}</em></>}>{h.lead}</PageIntro>

      <section aria-labelledby="healthy-meals" className="py-16 sm:py-24">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="healthy-meals" className="text-[clamp(2rem,4vw,3.2rem)]">{h.mealsTitle}</h2>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-terracotta-ink">{HEALTHY.days[locale]} · {HEALTHY.words[locale].join(" · ")}</p>
          </div>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {HEALTHY_MEALS.map((m, i) => (
              <li key={m.meal} data-reveal style={{ ["--d" as string]: i }} className="group overflow-hidden rounded-[28px] border border-canopy/10 bg-white/70">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={m.img} alt={`${m.name[locale]} — ${h.photos}`} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-[1200ms] ease-(--ease-alba) group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full bg-canopy px-3 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ivory">{d.times[m.meal]}</span>
                </div>
                <div className="p-6">
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-terracotta-ink">{MEAL_NAME[m.meal][locale]}</p>
                  <h3 className="mt-2 font-serif text-2xl text-canopy">{m.name[locale]}</h3>
                  <p className="mt-2 text-ink-soft">{m.line[locale]}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-ink-soft">{h.photos}</p>
        </div>
      </section>

      <section aria-labelledby="custom-title" className="bg-canopy py-16 text-ivory sm:py-24">
        <div className="wrap">
          <h2 id="custom-title" className="text-[clamp(2rem,4vw,3.2rem)] text-ivory">{h.customTitle}</h2>
          <p className="mt-4 max-w-xl text-ivory/75">{h.customLead}</p>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CUSTOM.map((c, i) => (
              <li key={c.key} className="rounded-[22px] border border-ivory/12 p-6">
                <span className="font-serif text-4xl text-ochre">{i + 1}</span>
                <h3 className="mt-4 font-serif text-xl text-ivory">{c.name[locale]}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/70">{c.hint[locale]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="build" aria-labelledby="build-title" className="scroll-mt-24 py-16 sm:py-24">
        <div className="wrap">
          <h2 id="build-title" className="text-[clamp(2.2rem,4vw,3.4rem)]">{h.builderTitle[0]}<em>{h.builderTitle[1]}</em></h2>
          <p className="mt-6 max-w-xl text-ink-soft">{h.builderLead}</p>
          <div className="mt-12"><HealthyBuilder locale={locale} /></div>
        </div>
      </section>

      <section aria-labelledby="healthy-faq" className="border-t border-canopy/10 bg-paper py-16 sm:py-24">
        <div className="wrap">
          <h2 id="healthy-faq" className="text-[clamp(2rem,4vw,3rem)]">{h.faqTitle}</h2>
          <div className="mt-8 max-w-3xl divide-y divide-canopy/10 border-y border-canopy/10">
            {HEALTHY_FAQ.map((f) => (
              <article key={f.q.en} className="py-7">
                <h3 className="font-serif text-[1.4rem] leading-snug text-canopy">{f.q[locale]}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{f.a[locale]}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-sm text-ink-soft">
            <Link href={localePath(locale, "/menu")} className="link-arrow min-h-11">{h.keralaCta}</Link>
            <span className="mx-3 text-ink-soft/40">·</span>
            <Link href={localePath(locale, "/faq")} className="link-arrow min-h-11">{d.nav.faq}</Link>
          </p>
        </div>
      </section>
    </>
  );
}
