import ContactForm from "@/components/ContactForm";
import JsonLd from "@/components/JsonLd";
import PageIntro from "@/components/PageIntro";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { AREAS, MSG, SITE, tel, wa, type Locale } from "@/lib/content";
import { t } from "@/lib/i18n";
import { contactGraph, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props) {
  return pageMetadata("contact", (await params).lang as Locale);
}

export default async function ContactPage({ params }: Props) {
  const locale = (await params).lang as Locale;
  const d = t(locale).contact;
  return (
    <>
      <JsonLd data={contactGraph(locale)} />
      <PageIntro eyebrow={d.eyebrow} title={d.title}>{d.lead}</PageIntro>

      <section className="py-20 sm:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
          <div>
            <a href={tel} className="group block rounded-[28px] bg-canopy p-8 text-ivory transition hover:bg-canopy-deep sm:p-10">
              <span className="eyebrow on-dark flex items-center gap-3"><PhoneIcon /> {d.call}</span>
              <span className="mt-4 block font-serif text-4xl tabular-nums sm:text-5xl">{SITE.phoneDisplay}</span>
            </a>
            <a href={wa(MSG.general[locale])} target="_blank" rel="noopener" className="mt-4 flex items-center justify-between rounded-[28px] border border-canopy/15 p-8 transition hover:border-canopy sm:p-10">
              <span>
                <span className="eyebrow flex items-center gap-3"><WhatsAppIcon /> WhatsApp</span>
                <span className="mt-3 block font-serif text-3xl text-canopy">{d.send}</span>
              </span>
            </a>
            <p className="mt-8 text-ink-soft">{d.welcome(AREAS.map((a) => a[locale]).join(", "))}</p>
          </div>

          <div className="rounded-[28px] bg-paper p-7 sm:p-10">
            <h2 className="text-3xl">{d.formTitle}</h2>
            <p className="mb-8 mt-3 text-ink-soft">{d.formLead}</p>
            <ContactForm locale={locale} />
          </div>
        </div>
      </section>
    </>
  );
}
