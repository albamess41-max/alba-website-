import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import PageIntro from "@/components/PageIntro";
import Rings from "@/components/Rings";
import { AREAS, localePath, type Locale } from "@/lib/content";
import { t } from "@/lib/i18n";
import { aboutGraph, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props) {
  return pageMetadata("about", (await params).lang as Locale);
}

export default async function AboutPage({ params }: Props) {
  const locale = (await params).lang as Locale;
  const dict = t(locale);
  const d = dict.about;
  return (
    <>
      <JsonLd data={aboutGraph(locale)} />
      <PageIntro eyebrow={d.eyebrow} title={<>{d.title[0]}<br /><em className="italic text-terracotta-ink">{d.title[1]}</em></>}>{d.lead}</PageIntro>

      <section className="py-20 sm:py-28">
        <div className="wrap grid gap-16 lg:grid-cols-[1.1fr_.9fr] lg:gap-24">
          <div className="max-w-2xl space-y-6 text-lg leading-relaxed text-ink-soft">
            <p className="font-serif text-3xl leading-snug text-canopy">{d.p1}</p>
            <p>{d.p2}</p>
            <p>
              {d.p3a} <Link className="link-arrow" href={localePath(locale, "/menu")}>{d.p3menu}</Link>{d.p3b}{" "}
              <Link className="link-arrow" href={localePath(locale, "/meal-plans")}>{d.p3plan}</Link>{d.p3c(AREAS.map((a) => a[locale]).join(", "))}
            </p>
          </div>
          <div className="relative grid place-items-center">
            <Rings className="absolute w-full max-w-[460px] text-terracotta/25" />
            <Image src="/alba-lockup.png" alt={d.logoAlt} width={300} height={300} className="relative h-auto w-[240px] rounded-full bg-canopy p-8" />
          </div>
        </div>
      </section>

      <section className="bg-canopy py-20 text-center text-ivory sm:py-24">
        <p className="mx-auto max-w-3xl px-5 font-serif text-4xl leading-tight sm:text-5xl">{dict.taglineLocal}</p>
      </section>
    </>
  );
}
