import Image from "next/image";
import Link from "next/link";
import { MSG, SITE, localePath, tel, wa, type Locale } from "@/lib/content";
import { t } from "@/lib/i18n";

/* "The world of Pier88" → "The world of ALBA": a deep canopy sheet with a
   giant emblem watermark, a script line, and four short columns. */
const HREFS = ["/menu", "/healthy", "/meal-plans", "/areas", "/contact"];

export default function CoastFooter({ locale }: { locale: Locale }) {
  const d = t(locale);
  const c = d.coast;
  return (
    <footer className="on-dark relative overflow-hidden bg-canopy-deep pb-28 pt-20 text-ivory/80 sm:pb-10">
      <Image src="/emblem.png" alt="" width={800} height={800} aria-hidden="true"
        className="pointer-events-none absolute -bottom-[18%] left-[-6%] w-[min(900px,120vw)] max-w-none opacity-[.06]" />
      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-10">
        <div className="flex flex-wrap items-start justify-between gap-10">
          <h2 className="text-[clamp(2rem,4vw,3.4rem)] text-ivory">{c.footerTitle[0]}<em>{c.footerTitle[1]}</em></h2>
          <Image src="/alba-lockup.png" alt="ALBA MESS" width={140} height={140} className="h-auto w-[96px]" />
        </div>
        <p className="mt-6 flex items-center text-sm">
          <a href={tel} className="inline-flex min-h-11 items-center font-semibold text-ivory hover:text-ochre">{SITE.phoneDisplay}</a>
          <span className="mx-3 text-ivory/30">—</span>
          <a href={wa(MSG.general[locale])} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center hover:text-ochre">WhatsApp</a>
        </p>

        <div className="mt-24 grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {c.footerCols.map(([title, body, cta], i) => (
            <div key={title}>
              <h3 className="caps text-xl text-ivory">{title}</h3>
              <p className="mt-3 text-[0.85rem] leading-relaxed">{body}</p>
              <Link href={localePath(locale, HREFS[i])} className="group mt-2 inline-flex min-h-11 items-center text-[0.72rem] uppercase tracking-[0.2em] text-ivory hover:text-ochre"><span className="border-b border-ivory/30 pb-0.5 group-hover:border-ochre">{cta}</span></Link>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-ivory/10 pt-4 text-[0.72rem] uppercase tracking-[0.2em] text-ivory/65">
          <p>© {new Date().getFullYear()} {SITE.name} · <span lang="en">{SITE.tagline}</span></p>
          <p className="flex flex-wrap gap-x-6 [&>a]:inline-flex [&>a]:min-h-11 [&>a]:items-center">
            <Link href={localePath(locale, "/dishes")} className="hover:text-ivory">{d.nav.dishes}</Link>
            <Link href={localePath(locale, "/faq")} className="hover:text-ivory">{d.nav.faq}</Link>
            <Link href={localePath(locale, "/how-it-works")} className="hover:text-ivory">{locale === "ml" ? "എങ്ങനെ" : "How it works"}</Link>
            <Link href={localePath(locale, "/menu/poster")} className="hover:text-ivory">{d.menu.printable}</Link>
            <Link href={localePath(locale, "/privacy")} className="hover:text-ivory">{d.footer.privacy}</Link>
            <Link href={localePath(locale, "/terms")} className="hover:text-ivory">{d.footer.terms}</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
