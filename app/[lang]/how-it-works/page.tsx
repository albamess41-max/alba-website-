import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import PageIntro from "@/components/PageIntro";
import { WhatsAppIcon } from "@/components/icons";
import { MSG, localePath, wa, type Locale } from "@/lib/content";
import { HOW } from "@/lib/plan-guide";
import { t } from "@/lib/i18n";
import { howGraph, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props) {
  return pageMetadata("how", (await params).lang as Locale);
}

/* What a mess plan is and how to start one — only the steps the business
   actually works by: menu → choose → enquire → the team confirms. */
export default async function HowPage({ params }: Props) {
  const locale = (await params).lang as Locale;
  const dict = t(locale);
  const h = HOW[locale];
  return (
    <>
      <JsonLd data={howGraph(locale)} />
      <PageIntro eyebrow={h.eyebrow} title={<>{h.title[0]}<br /><em className="italic text-terracotta-ink">{h.title[1]}</em></>}>{h.lead}</PageIntro>

      <section aria-labelledby="what-title" className="py-16 sm:py-24">
        <div className="wrap grid gap-8 lg:grid-cols-[340px_1fr] lg:gap-20">
          <h2 id="what-title" className="text-[clamp(2rem,4vw,3rem)]">{h.whatTitle}</h2>
          <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-ink-soft">
            {h.what.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      </section>

      <section aria-labelledby="steps-title" className="bg-canopy py-16 text-ivory sm:py-24">
        <div className="wrap">
          <h2 id="steps-title" className="text-[clamp(2rem,4vw,3rem)] text-ivory">{h.stepsTitle}</h2>
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {h.steps.map((s, i) => (
              <li key={s.name} id={`step-${i + 1}`} className="rounded-[24px] border border-ivory/12 p-7">
                <span className="font-serif text-5xl text-ochre">{i + 1}</span>
                <h3 className="mt-5 font-serif text-2xl text-ivory">{s.name}</h3>
                <p className="mt-3 leading-relaxed text-ivory/75">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="wrap grid gap-6 md:grid-cols-3">
          {[[h.msgTitle, h.msg], [h.fixedTitle, h.fixed], [h.askTitle, h.ask]].map(([title, items]) => (
            <div key={title as string} className="rounded-[24px] border border-canopy/10 bg-white/60 p-7">
              <h2 className="font-serif text-2xl text-canopy">{title as string}</h2>
              <ul className="mt-5 space-y-3">
                {(items as string[]).map((it) => (
                  <li key={it} className="flex gap-3 leading-relaxed text-ink-soft"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" aria-hidden="true" />{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="wrap mt-12 flex flex-wrap items-center gap-4">
          <a href={wa(MSG.general[locale])} target="_blank" rel="noopener" className="btn btn-primary"><WhatsAppIcon /> {h.cta}</a>
          <Link href={localePath(locale, "/menu")} className="btn btn-outline">{dict.nav.menu}</Link>
          <Link href={localePath(locale, "/meal-plans")} className="btn btn-outline">{dict.nav.plans}</Link>
        </div>
      </section>
    </>
  );
}
