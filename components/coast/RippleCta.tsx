import Image from "next/image";
import { WhatsAppIcon } from "@/components/icons";
import { MSG, SITE, tel, wa, type Locale } from "@/lib/content";
import { t } from "@/lib/i18n";

/* Pier88 closes on moving water. ALBA closes on ripples spreading from the
   centre of a plate — slow, quiet, and still under reduced motion. */
export default function RippleCta({ locale }: { locale: Locale }) {
  const d = t(locale);
  return (
    <section className="on-dark relative grid min-h-[92svh] place-items-center overflow-hidden bg-canopy text-center text-ivory">
      <Image src="/scenery/water.webp" alt="" fill sizes="100vw" className="water-drift object-cover" />
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,41,31,.25),rgba(16,41,31,.7))]" />
      <div aria-hidden="true" className="absolute inset-0 grid place-items-center">
        {[0, 1.5, 3, 4.5, 6, 7.5].map((delay) => (
          <span key={delay} className="ripple absolute aspect-square w-[110vmax] rounded-full border border-ivory/15" style={{ animationDelay: `${delay}s` }} />
        ))}
        <span className="absolute aspect-square w-[34vmin] rounded-full bg-[radial-gradient(circle,rgba(217,173,85,.35),transparent_70%)]" />
      </div>
      <div className="relative px-5">
        <h2 className="text-[clamp(2.6rem,7vw,6.4rem)] text-ivory">{d.coast.ctaTitle[0]}<em className="!ml-[30%]">{d.coast.ctaTitle[1]}</em></h2>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <a href={wa(MSG.general[locale])} target="_blank" rel="noopener" className="inline-flex min-h-12 items-center gap-2.5 bg-ivory px-7 text-[0.75rem] font-semibold uppercase tracking-[0.22em] text-canopy transition hover:bg-white">
            <WhatsAppIcon width={18} height={18} /> {d.enquireWa}
          </a>
          <a href={tel} className="inline-flex min-h-11 items-center font-serif text-2xl text-ivory/90 underline decoration-ivory/30 underline-offset-8 hover:text-ochre">{SITE.phoneDisplay}</a>
        </div>
      </div>
    </section>
  );
}
