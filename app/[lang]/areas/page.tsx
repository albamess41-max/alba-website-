import AreaPicker from "@/components/AreaPicker";
import JsonLd from "@/components/JsonLd";
import PageIntro from "@/components/PageIntro";
import { WhatsAppIcon } from "@/components/icons";
import { MSG, wa, type Locale } from "@/lib/content";
import { t } from "@/lib/i18n";
import { areasGraph, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props) {
  return pageMetadata("areas", (await params).lang as Locale);
}

export default async function AreasPage({ params }: Props) {
  const locale = (await params).lang as Locale;
  const d = t(locale).areas;
  return (
    <>
      <JsonLd data={areasGraph(locale)} />
      <PageIntro eyebrow={d.eyebrow} title={d.title}>{d.lead}</PageIntro>

      <section className="py-20 sm:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-[1.2fr_.8fr] lg:gap-20">
          <AreaPicker locale={locale} />
          <aside className="self-start rounded-[28px] bg-canopy p-8 text-ivory sm:p-10">
            <p className="eyebrow on-dark">{d.elseEyebrow}</p>
            <p className="mt-4 font-serif text-3xl leading-tight">{d.elseTitle}</p>
            <p className="mt-4 text-ivory/75">{d.elseLead}</p>
            <a href={wa(MSG.otherArea[locale])} target="_blank" rel="noopener" className="btn btn-warm mt-8">
              <WhatsAppIcon width={18} height={18} /> {d.elseBtn}
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}
