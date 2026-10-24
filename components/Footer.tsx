import Image from "next/image";
import Link from "next/link";
import { AREAS, MSG, SITE, localePath, tel, wa, type Locale } from "@/lib/content";
import { NAV_ITEMS, t } from "@/lib/i18n";
import Rings from "./Rings";

export default function Footer({ locale }: { locale: Locale }) {
  const d = t(locale);
  return (
    <footer className="on-dark relative overflow-hidden bg-canopy-deep pb-28 pt-20 text-ivory/80 sm:pb-12">
      <Rings variant="sun" className="pointer-events-none absolute -bottom-2 left-1/2 w-[900px] max-w-none -translate-x-1/2 text-ivory/[.05]" />
      <div className="wrap relative grid gap-12 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Image src="/alba-lockup.png" alt="ALBA MESS" width={140} height={140} className="h-auto w-[112px]" />
          <p className="mt-6 max-w-xs text-[0.95rem] leading-relaxed">{d.footer.blurb(AREAS.map((a) => a[locale]).join(", "))}</p>
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow">{d.footer.explore}</p>
          <ul className="mt-5 space-y-3">
            {NAV_ITEMS.map((n) => <li key={n.href}><Link href={localePath(locale, n.href)} className="transition hover:text-ochre">{d.nav[n.key]}</Link></li>)}
          </ul>
        </nav>
        <div>
          <p className="eyebrow">{d.footer.enquiries}</p>
          <ul className="mt-5 space-y-3">
            <li><a href={tel} className="font-serif text-2xl text-ivory transition hover:text-ochre">{SITE.phoneDisplay}</a></li>
            <li><a href={wa(MSG.general[locale])} target="_blank" rel="noopener" className="transition hover:text-ochre">{d.footer.messageWa}</a></li>
            <li className="text-sm text-ivory/60">{SITE.city[locale]}, {SITE.region[locale]}</li>
          </ul>
        </div>
      </div>
      <div className="wrap relative mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-ivory/10 pt-6 text-[0.8rem] text-ivory/55">
        <p lang="en" className="uppercase tracking-[0.28em]">{SITE.tagline}</p>
        <p className="flex gap-6">
          <Link href={localePath(locale, "/privacy")} className="hover:text-ivory">{d.footer.privacy}</Link>
          <Link href={localePath(locale, "/terms")} className="hover:text-ivory">{d.footer.terms}</Link>
          <span>© {new Date().getFullYear()} {SITE.name}</span>
        </p>
      </div>
    </footer>
  );
}
